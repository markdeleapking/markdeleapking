<?php
declare(strict_types=1);
// Global Admin insights for markdeleapking.com, served at GET /api/global-admin/insights (see the Apache vhost).
// Read only: counts from the contact form's messages.jsonl. No names, addresses, message text or IPs leave this file.
// The bearer token is GLOBAL_ADMIN_TOKEN, from the environment or /etc/markdeleapking/contact.env, like contact.php.

const MDK_GA_ENV_FILE = '/etc/markdeleapking/contact.env';
// The same topics as MDK_TOPICS in contact.php, which cannot be required here: it runs its handler on load.
const MDK_GA_TOPICS = ['role' => 'A role', 'contract' => 'A contract or part-time role', 'advisory' => 'A board or advisory role', 'teardown' => 'A Ten Minute Teardown', 'introduction' => 'An introduction', 'speaking' => 'Speaking or writing', 'other' => 'Something else'];
const MDK_GA_MAX_BYTES = 20 * 1024 * 1024;
const MDK_GA_MAX_LINES = 50000;

function mdk_ga_config(?string $file = null): array {
    $file ??= MDK_GA_ENV_FILE;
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
        'token' => trim($get('GLOBAL_ADMIN_TOKEN')),
        'data' => rtrim($get('MDK_DATA_DIR', '/var/lib/markdeleapking'), '/'),
        'notify_to' => $get('MDK_NOTIFY_TO'),
        'mail_from' => $get('MDK_MAIL_FROM'),
        'smtp_host' => $get('MDK_SMTP_HOST'),
        'outbox' => rtrim($get('MDK_OUTBOX_DIR'), '/'),
    ];
}

/** An IANA zone name PHP accepts, else UTC. */
function mdk_ga_zone(string $raw): DateTimeZone {
    if (strlen($raw) <= 64 && preg_match('#^[A-Za-z][A-Za-z0-9_+-]*(/[A-Za-z0-9_+-]+)*$#', $raw) === 1) {
        try {
            return new DateTimeZone($raw);
        } catch (Exception) {
        }
    }
    return new DateTimeZone('UTC');
}

/** One pass over messages.jsonl. Returns [rows as [time, topic, hasRef, email], notes] or [null, notes] when unreadable. */
function mdk_ga_read(string $dir): array {
    $path = $dir . '/messages.jsonl';
    clearstatcache();
    if (!is_dir($dir)) return [[], []];
    if (!is_executable($dir)) return [null, ['contact messages unreadable']];
    if (!file_exists($path)) return [[], []];
    $fp = is_readable($path) ? @fopen($path, 'rb') : false;
    if (!$fp) return [null, ['contact messages unreadable']];
    $rows = [];
    $notes = [];
    $bytes = $lines = $skipped = 0;
    while (($line = fgets($fp)) !== false) {
        $bytes += strlen($line);
        if ($bytes > MDK_GA_MAX_BYTES || ++$lines > MDK_GA_MAX_LINES) {
            $notes[] = 'message file truncated at read cap';
            break;
        }
        if (trim($line) === '') continue;
        $row = json_decode($line, true);
        $time = is_array($row) ? strtotime((string) ($row['time'] ?? '')) : false;
        if ($time === false) {
            $skipped++;
            continue;
        }
        if (($row['test'] ?? null) === true) continue; // the support desk's own test message
        $rows[] = [$time, (string) ($row['topic'] ?? ''), ($row['ref'] ?? '') !== '', strtolower(trim((string) ($row['email'] ?? '')))];
    }
    fclose($fp);
    if ($skipped) $notes[] = "$skipped unreadable message lines skipped";
    return [$rows, $notes];
}

function mdk_ga_age(int $seconds): string {
    if ($seconds >= 86400) return intdiv($seconds, 86400) . 'd';
    if ($seconds >= 3600) return intdiv($seconds, 3600) . 'h';
    return intdiv(max(0, $seconds), 60) . 'm';
}

function mdk_ga_payload(array $headers, array $cfg, DateTimeZone $tz, int $now): array {
    $owners = array_filter(array_map(fn ($e) => strtolower(trim($e)), explode(',', (string) ($headers['x-global-admin-owners'] ?? ''))));
    [$rows, $notes] = mdk_ga_read($cfg['data']);
    $payload = ['version' => 1, 'generatedAt' => gmdate('c', $now), 'tz' => $tz->getName(), 'revenue' => null, 'traffic' => null];
    $mail = $cfg['notify_to'] !== '' && $cfg['mail_from'] !== '' && ($cfg['smtp_host'] !== '' || $cfg['outbox'] !== '');
    $mailOp = ['label' => 'Mail notice configured', 'value' => $mail ? 'yes' : 'no', 'tone' => $mail ? 'ok' : 'warn'];

    if ($rows === null) {
        $payload['ops'] = [$mailOp];
    } else {
        $rows = array_values(array_filter($rows, fn ($r) => !in_array($r[3], $owners, true)));
        $between = fn (int $from, int $to) => array_filter($rows, fn ($r) => $r[0] > $now - $from && $r[0] <= $now - $to);
        $count = fn (int $from, int $to = 0) => count($between($from, $to));
        $month = $between(30 * 86400, 0);
        $metrics = [
            ['label' => 'Messages 24h', 'value' => $count(86400), 'prev' => $count(2 * 86400, 86400)],
            ['label' => 'Messages 7d', 'value' => $count(7 * 86400), 'prev' => $count(14 * 86400, 7 * 86400)],
            ['label' => 'Messages 30d', 'value' => count($month)],
            ['label' => 'Messages total', 'value' => count($rows), 'hint' => 'rows kept up to 365 days'],
        ];
        foreach (MDK_GA_TOPICS as $key => $label) {
            $metrics[] = ['label' => $label, 'value' => count(array_filter($month, fn ($r) => $r[1] === $key))];
        }
        $metrics[] = ['label' => 'From an essay or guide', 'value' => count(array_filter($month, fn ($r) => $r[2])), 'hint' => 'ref is the page the message started from'];
        $payload['sections'] = [['title' => 'Contact messages', 'metrics' => $metrics]];
        $payload['ops'] = [
            ['label' => 'Contact messages stored', 'value' => $rows ? count($rows) : 'none', 'tone' => 'ok'],
            ['label' => 'Newest message', 'value' => $rows ? mdk_ga_age($now - max(array_column($rows, 0))) : 'none'],
            $mailOp,
        ];
    }
    $payload['notes'] = array_merge([
        'No accounts: this site has no sign-up. Contact messages are under Contact messages.',
        'Revenue is not stored on this site (shop and ads report elsewhere).',
    ], $notes);
    return $payload;
}

/** Returns [status, headers, body]. */
function mdk_ga_handle(array $server, array $headers, array $cfg, int $now): array {
    $out = ['Content-Type' => 'application/json', 'Cache-Control' => 'no-store', 'X-Robots-Tag' => 'noindex, nofollow'];
    $given = (string) preg_replace('/^Bearer\s+/i', '', trim((string) ($headers['authorization'] ?? '')));
    if (strlen($cfg['token']) < 32 || !hash_equals($cfg['token'], $given)) {
        return [401, $out, '{"ok":false,"error":"unauthorised"}'];
    }
    $method = (string) ($server['REQUEST_METHOD'] ?? '');
    if ($method !== 'GET' && $method !== 'HEAD') {
        return [405, $out + ['Allow' => 'GET'], '{"ok":false,"error":"method not allowed"}'];
    }
    parse_str((string) ($server['QUERY_STRING'] ?? ''), $query);
    $tz = mdk_ga_zone(is_string($query['tz'] ?? null) ? $query['tz'] : '');
    $body = json_encode(mdk_ga_payload($headers, $cfg, $tz, $now), JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR);
    return [200, $out, $method === 'HEAD' ? '' : $body];
}

if (!defined('MDK_GA_TEST')) {
    ini_set('display_errors', '0');
    ini_set('log_errors', '1');
    set_time_limit(10);
    try {
        [$status, $send, $body] = mdk_ga_handle($_SERVER, [
            'authorization' => $_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '',
            'x-global-admin-owners' => $_SERVER['HTTP_X_GLOBAL_ADMIN_OWNERS'] ?? '',
        ], mdk_ga_config(), time());
    } catch (Throwable $e) {
        error_log('markdeleapking insights: ' . get_class($e) . ' at line ' . $e->getLine());
        [$status, $send, $body] = [500, ['Content-Type' => 'application/json', 'Cache-Control' => 'no-store', 'X-Robots-Tag' => 'noindex, nofollow'], '{"ok":false,"error":"insights failed"}'];
    }
    http_response_code($status);
    foreach ($send as $name => $value) header("$name: $value");
    echo $body;
}
