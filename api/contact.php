<?php
declare(strict_types=1);
// Contact form handler for markdeleapking.com.
// POST only. Always answers 303 to /contact/sent/ or /contact/error/ (405 for other methods), never echoes input.
// Order of work: validate, rate limit, persist to a JSON lines file under a random number (contact-copies.php), then email with the number in the subject. "Sent" is only said when the mail went or was queued.
// Config comes from the environment, or from /etc/markdeleapking/contact.env (KEY=VALUE lines). No secrets live in the repo.
//   MDK_DATA_DIR   where messages.jsonl and the rate file live (default /var/lib/markdeleapking)
//   MDK_NOTIFY_TO  address that receives the notification
//   MDK_MAIL_FROM  From address of the notification
//   MDK_SMTP_HOST, MDK_SMTP_PORT, MDK_SMTP_USER, MDK_SMTP_PASS  submission server (STARTTLS, verified certificate)
//   MDK_TURNSTILE_SITE_KEY, MDK_TURNSTILE_SECRET_KEY  Cloudflare Turnstile human check on the form. Enforced once both are set;
//                  until then the check stands aside, unless MDK_TURNSTILE_REQUIRED=1 (then a missing key refuses every post).
//   MDK_OUTBOX_DIR an existing mail queue directory on this host (one JSON file per message, sent by that
//                  queue's own retry timer). When set, it is used instead of SMTP, so no mail password lives here.

require_once __DIR__ . '/contact-copies.php';

const MDK_TOPICS = ['role' => 'A role', 'contract' => 'A contract or part-time role', 'advisory' => 'A board or advisory role', 'teardown' => 'A Ten Minute Teardown', 'introduction' => 'An introduction', 'speaking' => 'Speaking or writing', 'other' => 'Something else'];
const MDK_SENT = '/contact/sent/';
const MDK_ERROR = '/contact/error/';
const MDK_ENV_FILE = '/etc/markdeleapking/contact.env';
const MDK_ORIGINS = ['https://markdeleapking.com', 'https://www.markdeleapking.com'];

/** Settings from the environment, falling back to the env file. */
function mdk_config(?string $file = null): array {
    $file ??= MDK_ENV_FILE;
    $fromFile = [];
    if (is_readable($file)) {
        foreach (file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [] as $line) {
            if ($line[0] === '#' || !str_contains($line, '=')) continue;
            [$k, $v] = explode('=', $line, 2);
            $fromFile[trim($k)] = trim($v, " \t\"'");
        }
    }
    $get = function (string $k, string $default = '') use ($fromFile): string {
        $v = getenv($k);
        if ($v !== false && $v !== '') return $v;
        return $fromFile[$k] ?? $default;
    };
    return [
        'data' => rtrim($get('MDK_DATA_DIR', '/var/lib/markdeleapking'), '/'),
        'notify_to' => $get('MDK_NOTIFY_TO'),
        'mail_from' => $get('MDK_MAIL_FROM'),
        'smtp_host' => $get('MDK_SMTP_HOST'),
        'smtp_port' => (int) $get('MDK_SMTP_PORT', '587'),
        'smtp_user' => $get('MDK_SMTP_USER'),
        'smtp_pass' => $get('MDK_SMTP_PASS'),
        'outbox' => rtrim($get('MDK_OUTBOX_DIR'), '/'),
        'ts_site' => $get('MDK_TURNSTILE_SITE_KEY'),
        'ts_secret' => $get('MDK_TURNSTILE_SECRET_KEY'),
        'ts_required' => $get('MDK_TURNSTILE_REQUIRED') === '1',
        'per_hour' => 5,
        'per_day' => 20,
    ];
}

// The server's PHP has no mbstring, so UTF-8 work is done with PCRE's /u mode.
function mdk_utf8(string $v): bool { return preg_match('//u', $v) === 1; }
function mdk_len(string $v): int { $n = preg_match_all('/./su', $v); return $n === false ? PHP_INT_MAX : $n; }
function mdk_cut(string $v, int $max): string {
    if (!mdk_utf8($v)) $v = preg_replace('/[^\x20-\x7E]/', '', $v) ?? '';
    return preg_match('/^.{0,' . $max . '}/su', $v, $m) ? $m[0] : '';
}

/** One posted field as a clean string, or null when it is missing, not text or too long. Newlines allowed only when $multiline. */
function mdk_field(array $post, string $name, int $max, bool $multiline = false): ?string {
    $v = $post[$name] ?? '';
    if (!is_string($v)) return null;
    if (!$multiline && preg_match('/[\r\n]/', $v)) return null; // header injection
    $v = str_replace(["\r\n", "\r"], "\n", $v);
    $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', '', $v) ?? '';
    $v = trim($v);
    if (!mdk_utf8($v) || mdk_len($v) > $max) return null;
    return $v;
}

/** Counts this attempt against the client's hourly and daily limits. Returns false when over a limit or when the store cannot be used. */
function mdk_rate_ok(string $dir, string $ip, int $perHour, int $perDay, int $now): bool {
    $path = $dir . '/ratelimit.json';
    $fp = @fopen($path, 'c+');
    if (!$fp) return false;
    @chmod($path, 0640);
    try {
        if (!flock($fp, LOCK_EX)) return false;
        $raw = stream_get_contents($fp);
        $all = is_string($raw) && $raw !== '' ? json_decode($raw, true) : [];
        if (!is_array($all)) $all = [];
        foreach ($all as $k => $list) { // forget anything older than a day
            $all[$k] = array_values(array_filter(is_array($list) ? $list : [], fn($t) => is_int($t) && $t > $now - 86400));
            if (!$all[$k]) unset($all[$k]);
        }
        $mine = $all[$ip] ?? [];
        $lastHour = count(array_filter($mine, fn($t) => $t > $now - 3600));
        if ($lastHour >= $perHour || count($mine) >= $perDay) return false;
        $mine[] = $now;
        $all[$ip] = $mine;
        ftruncate($fp, 0);
        rewind($fp);
        $ok = fwrite($fp, json_encode($all)) !== false;
        fflush($fp);
        return $ok;
    } finally {
        fclose($fp);
    }
}

/**
 * Cloudflare Turnstile. Returns true when the visitor passed, or when no key pair is set and it is not required.
 * Checks success and that the token was solved on this site. $fetch is a test seam: (secret, token, ip) => decoded answer or null.
 */
function mdk_turnstile_ok(array $cfg, string $token, string $ip, ?callable $fetch = null): bool {
    $site = $cfg['ts_site'] ?? ''; $secret = $cfg['ts_secret'] ?? '';
    if ($site === '' || $secret === '') {
        if (!empty($cfg['ts_required'])) error_log('markdeleapking contact: turnstile refused (not configured)');
        return empty($cfg['ts_required']);
    }
    if ($token === '' || strlen($token) > 2100) { error_log('markdeleapking contact: turnstile refused (no token)'); return false; }
    $fetch ??= function (string $secret, string $token, string $ip): ?array {
        $body = http_build_query(['secret' => $secret, 'response' => $token] + ($ip !== '' ? ['remoteip' => $ip] : []));
        $ctx = stream_context_create(['http' => ['method' => 'POST', 'header' => "Content-Type: application/x-www-form-urlencoded\r\n", 'content' => $body, 'timeout' => 8, 'ignore_errors' => true]]);
        $raw = @file_get_contents('https://challenges.cloudflare.com/turnstile/v0/siteverify', false, $ctx);
        $j = is_string($raw) ? json_decode($raw, true) : null;
        return is_array($j) ? $j : null;
    };
    $res = $fetch($secret, $token, $ip);
    if (!is_array($res) || ($res['success'] ?? false) !== true) { error_log('markdeleapking contact: turnstile refused (' . (is_array($res) ? implode(',', (array) ($res['error-codes'] ?? ['fail'])) : 'unreachable') . ')'); return false; }
    if (preg_match('/^1x0{31}AA$|^[23]x0{31}AA$/', $secret) === 1) return true; // Cloudflare's published test secrets answer with a made-up host
    $host = preg_replace('/^www\./', '', (string) ($res['hostname'] ?? ''));
    if ($host !== 'markdeleapking.com') { error_log('markdeleapking contact: turnstile refused (host ' . $host . ')'); return false; }
    return true;
}

/** Appends one JSON line to messages.jsonl under an exclusive lock. */
function mdk_store(string $dir, array $row): bool {
    $path = $dir . '/messages.jsonl';
    $fp = @fopen($path, 'ab');
    if (!$fp) return false;
    try {
        if (!flock($fp, LOCK_EX)) return false;
        $line = json_encode($row, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
        if ($line === false) return false;
        $line .= "\n";
        $written = fwrite($fp, $line);
        fflush($fp);
        @chmod($path, 0640);
        return $written === strlen($line);
    } finally {
        fclose($fp);
    }
}

/**
 * Data minimisation: drop the network details (ip, user agent) from messages older than 30 days and
 * delete messages older than a year. Runs under the same lock as writes. Returns [kept, scrubbed, deleted].
 */
function mdk_prune(string $dir, int $now, int $scrubDays = 30, int $keepDays = 365): array {
    $path = $dir . '/messages.jsonl';
    if (!is_file($path)) return [0, 0, 0];
    $fp = @fopen($path, 'c+');
    if (!$fp) return [0, 0, 0];
    try {
        if (!flock($fp, LOCK_EX)) return [0, 0, 0];
        $out = []; $scrubbed = 0; $deleted = 0;
        while (($line = fgets($fp)) !== false) {
            $line = trim($line);
            if ($line === '') continue;
            $row = json_decode($line, true);
            if (!is_array($row)) { $out[] = $line; continue; } // never lose a line we cannot read
            $t = strtotime((string) ($row['time'] ?? '')) ?: $now;
            if ($t < $now - $keepDays * 86400) { $deleted++; continue; }
            if ($t < $now - $scrubDays * 86400 && (($row['ip'] ?? '') !== '' || ($row['user_agent'] ?? '') !== '')) { $row['ip'] = ''; $row['user_agent'] = ''; $scrubbed++; }
            $out[] = json_encode($row, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
        }
        if ($scrubbed || $deleted) { ftruncate($fp, 0); rewind($fp); fwrite($fp, $out ? implode("\n", $out) . "\n" : ''); fflush($fp); }
        return [count($out), $scrubbed, $deleted];
    } finally {
        fclose($fp);
    }
}

function mdk_hdr(string $v): string {
    return trim(preg_replace('/[\r\n\x00]+/', ' ', $v) ?? '');
}

/** The page the sender came from: a site path like /writing/first-90-days/ or a role like /roles/#cto, or '' when absent or malformed. */
function mdk_ref($v): string {
    return is_string($v) && preg_match('~^/(?:(writing|guides|work)/[a-z0-9-]{1,80}/|roles/#[a-z]{1,20}|board-(?:readiness|workshop)/|program-review/(finance-system/)?)$~D', $v) ? $v : '';
}

/** One "Came from" line for the notification, or nothing. */
function mdk_ref_line(array $row): string {
    $ref = mdk_ref($row['ref'] ?? '');
    return $ref !== '' ? 'Came from: https://markdeleapking.com' . $ref . "\n" : '';
}

/** The mail's subject. The message's number stands at the end: the support desk finds the message by it. */
function mdk_subject(array $row): string {
    return mdk_hdr('[markdeleapking.com] ' . (MDK_TOPICS[$row['topic']] ?? 'Message') . ': ' . $row['name']) . ' (ref ' . $row['number'] . ')';
}

/** The complete notification message (headers and quoted-printable body), ready for SMTP DATA. */
function mdk_build_message(array $cfg, array $row, int $now): string {
    $subject = mdk_subject($row);
    $end = ' (ref ' . $row['number'] . ')';
    if (preg_match('/[^\x20-\x7E]/', $subject)) $subject = '=?UTF-8?B?' . base64_encode(mdk_cut(substr($subject, 0, -strlen($end)), 60)) . '?=' . $end; // one short encoded word, then the number in plain letters
    $text = "New message from the contact form.\n\n"
        . 'Name: ' . $row['name'] . "\n"
        . 'Email: ' . $row['email'] . "\n"
        . 'Company: ' . ($row['company'] !== '' ? $row['company'] : '-') . "\n"
        . 'About: ' . (MDK_TOPICS[$row['topic']] ?? $row['topic']) . "\n"
        . mdk_ref_line($row) . "\n"
        . $row['message'] . "\n";
    $h = [
        'Date: ' . gmdate('D, d M Y H:i:s', $now) . ' +0000',
        'From: "markdeleapking.com" <' . mdk_hdr($cfg['mail_from']) . '>',
        'To: <' . mdk_hdr($cfg['notify_to']) . '>',
        'Reply-To: <' . mdk_hdr($row['email']) . '>',
        'Subject: ' . $subject,
        'Message-ID: <' . bin2hex(random_bytes(12)) . '@markdeleapking.com>',
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: quoted-printable',
        'Auto-Submitted: auto-generated',
    ];
    $body = quoted_printable_encode(str_replace("\n", "\r\n", $text));
    $body = preg_replace('/^\./m', '..', $body) ?? $body; // dot-stuffing
    return implode("\r\n", $h) . "\r\n\r\n" . $body . "\r\n";
}

/** Sends one plain-text message over SMTP with STARTTLS and a verified certificate. Throws on any failure. */
function mdk_smtp_send(array $cfg, string $message): void {
    $host = $cfg['smtp_host'];
    $ctx = stream_context_create(['ssl' => ['peer_name' => $host, 'verify_peer' => true, 'verify_peer_name' => true, 'SNI_enabled' => true]]);
    $fp = @stream_socket_client('tcp://' . $host . ':' . $cfg['smtp_port'], $errno, $err, 10, STREAM_CLIENT_CONNECT, $ctx);
    if (!$fp) throw new RuntimeException('smtp connect failed: ' . $err);
    stream_set_timeout($fp, 10);
    $deadline = microtime(true) + 10;
    $read = function () use ($fp, $deadline): array {
        $all = '';
        while (($l = fgets($fp, 1024)) !== false) {
            $all .= $l;
            if (strlen($l) < 4 || $l[3] === ' ') break;
            if (microtime(true) > $deadline) throw new RuntimeException('smtp timeout');
        }
        return [(int) substr($all, 0, 3), $all];
    };
    $cmd = function (string $c, array $ok) use ($fp, $read): void {
        fwrite($fp, $c . "\r\n");
        [$code] = $read();
        if (!in_array($code, $ok, true)) throw new RuntimeException('smtp ' . explode(' ', $c)[0] . ' -> ' . $code);
    };
    try {
        [$code] = $read();
        if ($code !== 220) throw new RuntimeException('smtp greeting ' . $code);
        $cmd('EHLO markdeleapking.com', [250]);
        $cmd('STARTTLS', [220]);
        if (stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT) !== true) throw new RuntimeException('tls failed');
        $cmd('EHLO markdeleapking.com', [250]);
        $cmd('AUTH LOGIN', [334]);
        $cmd(base64_encode($cfg['smtp_user']), [334]);
        $cmd(base64_encode($cfg['smtp_pass']), [235]);
        $cmd('MAIL FROM:<' . mdk_hdr($cfg['mail_from']) . '>', [250]);
        $cmd('RCPT TO:<' . mdk_hdr($cfg['notify_to']) . '>', [250, 251]);
        $cmd('DATA', [354]);
        $cmd($message . '.', [250]);
        $cmd('QUIT', [221]);
    } finally {
        fclose($fp);
    }
}

/** Plain-text body of the notification. */
function mdk_notice_text(array $row): string {
    return "New message from the contact form at markdeleapking.com.\n\n"
        . 'Name: ' . $row['name'] . "\n"
        . 'Email: ' . $row['email'] . "\n"
        . 'Company: ' . ($row['company'] !== '' ? $row['company'] : '-') . "\n"
        . 'About: ' . (MDK_TOPICS[$row['topic']] ?? $row['topic']) . "\n"
        . mdk_ref_line($row) . "\n"
        . $row['message'] . "\n";
}

/** Hands the notification to a mail queue directory on this host. Returns true when the file was written. */
function mdk_outbox_put(array $cfg, array $row, int $now): bool {
    $dir = $cfg['outbox'];
    if ($dir === '' || !is_dir($dir) || !is_writable($dir)) return false;
    $id = gmdate('Ymd-His', $now) . '-' . bin2hex(random_bytes(4));
    $mail = [
        'from' => mdk_hdr($cfg['mail_from']), 'from_name' => 'markdeleapking.com', 'to' => mdk_hdr($cfg['notify_to']),
        'reply_to' => mdk_hdr($row['email']), 'reply_name' => mdk_hdr($row['name']),
        'subject' => mdk_subject($row),
        'text' => mdk_notice_text($row),
    ];
    $json = json_encode(['id' => $id, 'attempts' => 0, 'mail' => $mail], JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    if ($json === false) return false;
    $path = $dir . '/' . $id . '.json';
    if (@file_put_contents($path, $json, LOCK_EX) === false) return false;
    @chmod($path, 0660);
    return true;
}

/** Whether mail leaves this host at all: a queue directory, or every SMTP setting. */
function mdk_mail_set_up(array $cfg): bool {
    if ($cfg['outbox'] !== '') return true;
    foreach (['smtp_host', 'smtp_user', 'smtp_pass', 'notify_to', 'mail_from'] as $k) if ($cfg[$k] === '') return false;
    return true;
}

/** Mails the message on. False when mail is set up but this one could not go. The stored line and its copy stay either way. */
function mdk_notify(array $cfg, array $row, int $now): bool {
    if ($cfg['outbox'] !== '') {
        if (!filter_var($cfg['notify_to'], FILTER_VALIDATE_EMAIL) || !filter_var($cfg['mail_from'], FILTER_VALIDATE_EMAIL)) return false;
        if (mdk_outbox_put($cfg, $row, $now)) return true;
        error_log('markdeleapking contact: could not queue the notification');
        return false;
    }
    if (!mdk_mail_set_up($cfg)) return true; // not configured: the stored line is the record
    if (!filter_var($cfg['notify_to'], FILTER_VALIDATE_EMAIL) || !filter_var($cfg['mail_from'], FILTER_VALIDATE_EMAIL)) return false;
    try {
        mdk_smtp_send($cfg, mdk_build_message($cfg, $row, $now));
        return true;
    } catch (Throwable $e) {
        error_log('markdeleapking contact: mail not sent: ' . $e->getMessage());
        return false;
    }
}

/**
 * The whole request as a function: returns [HTTP status, Location]. 405 has no Location.
 * $ctx: method, ip, ua, and optionally now (tests).
 */
function mdk_handle(array $post, array $ctx, array $cfg): array {
    if (($ctx['method'] ?? '') !== 'POST') return [405, ''];
    $now = $ctx['now'] ?? time();

    // Cross-site posts: browsers send Origin (or Sec-Fetch-Site) on form posts. Refuse ones from other sites.
    // A missing header (curl, some privacy tools) is allowed; rate limits and validation still apply.
    $origin = (string) ($ctx['origin'] ?? '');
    $site = (string) ($ctx['fetch_site'] ?? '');
    if ($origin !== '' && $origin !== 'null' && !in_array($origin, MDK_ORIGINS, true)) return [303, MDK_ERROR];
    if ($site !== '' && !in_array($site, ['same-origin', 'none'], true)) return [303, MDK_ERROR];

    // Honeypot: look successful, do nothing.
    $trap = $post['website'] ?? '';
    if (!is_string($trap) || $trap !== '') return [303, MDK_SENT];

    // Human check (Cloudflare Turnstile): before anything is validated, stored or mailed.
    $tsToken = $post['cf-turnstile-response'] ?? '';
    if (!mdk_turnstile_ok($cfg, is_string($tsToken) ? $tsToken : '', (string) ($ctx['ip'] ?? ''), $ctx['ts_fetch'] ?? null)) return [303, MDK_ERROR];

    $name = mdk_field($post, 'name', 120);
    $email = mdk_field($post, 'email', 200);
    $company = mdk_field($post, 'company', 160);
    $message = mdk_field($post, 'message', 4000, true);
    $topic = $post['topic'] ?? '';
    if ($name === null || $email === null || $company === null || $message === null) return [303, MDK_ERROR];
    if ($name === '' || $message === '' || $email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) return [303, MDK_ERROR];
    if (!is_string($topic) || !array_key_exists($topic, MDK_TOPICS)) return [303, MDK_ERROR];

    $dir = $cfg['data'];
    if (!is_dir($dir) && !@mkdir($dir, 0750, true) && !is_dir($dir)) return [303, MDK_ERROR];
    $ip = (string) ($ctx['ip'] ?? '');
    if (!mdk_rate_ok($dir, $ip, $cfg['per_hour'], $cfg['per_day'], $now)) return [303, MDK_ERROR];

    $number = mdk_copy_open($dir);
    if ($number === null) { error_log('markdeleapking contact: not kept'); return [303, MDK_ERROR]; }
    $row = [
        'number' => $number, 'time' => gmdate('c', $now), 'ip' => $ip, 'name' => $name, 'email' => $email, 'company' => $company,
        'topic' => $topic, 'ref' => mdk_ref($post['ref'] ?? ''), 'message' => $message, 'user_agent' => mdk_cut(preg_replace('/[\x00-\x1F\x7F]/', '', (string) ($ctx['ua'] ?? '')) ?? '', 300),
    ];
    if (!mdk_store($dir, $row)) { error_log('markdeleapking contact: not kept'); mdk_copies_drop($dir, [$number]); return [303, MDK_ERROR]; }
    mdk_prune($dir, $now); // cheap at this volume: one pass over the file per stored message

    // A mail that fails is no reason to tell the visitor so: the support desk reads the copy. mdk_notify logs why.
    if (mdk_notify($cfg, $row, $now) && mdk_mail_set_up($cfg) && !mdk_copy_mailed($dir, $number)) error_log("markdeleapking contact: $number not marked as mailed");
    return [303, MDK_SENT];
}

if (!defined('MDK_TEST')) {
    ini_set('display_errors', '0');
    ini_set('log_errors', '1');
    $go = function (int $status, string $to = ''): never {
        http_response_code($status);
        header('Cache-Control: no-store');
        if ($status === 405) header('Allow: POST');
        if ($to !== '') header('Location: ' . $to);
        exit;
    };
    set_exception_handler(function (Throwable $e) use ($go): void {
        error_log('markdeleapking contact: ' . $e->getMessage());
        $go(303, MDK_ERROR);
    });
    if (($_SERVER['REQUEST_METHOD'] ?? '') === 'GET' && ($_GET['config'] ?? '') === '1') {
        // The public widget key, read at run time so adding it needs no rebuild. Nothing else is ever answered to a GET.
        $c = mdk_config();
        header('Content-Type: application/json');
        header('Cache-Control: public, max-age=300');
        echo json_encode(['siteKey' => ($c['ts_site'] !== '' && $c['ts_secret'] !== '') ? $c['ts_site'] : '']);
        exit;
    }
    if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') $go(405);
    if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 16384) $go(303, MDK_ERROR);
    [$status, $to] = mdk_handle($_POST, [
        'method' => 'POST',
        'ip' => (string) ($_SERVER['REMOTE_ADDR'] ?? ''),
        'ua' => (string) ($_SERVER['HTTP_USER_AGENT'] ?? ''),
        'origin' => (string) ($_SERVER['HTTP_ORIGIN'] ?? ''),
        'fetch_site' => (string) ($_SERVER['HTTP_SEC_FETCH_SITE'] ?? ''),
    ], mdk_config());
    $go($status, $to);
}
