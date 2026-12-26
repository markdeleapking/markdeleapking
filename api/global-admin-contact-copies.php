<?php
declare(strict_types=1);
// Contact messages the fleet support desk has not confirmed yet, at /api/global-admin/contact-copies (see the Apache vhost).
//   GET  [?skip=100]  Authorization: Bearer <GLOBAL_ADMIN_TOKEN>
//        -> {"copies":[{number, at, topic, name, email, text, mailed}]}  oldest first, at most 100; skip passes over the oldest.
//   POST {"received":["K7P2M9QX"]} -> {"dropped":1}  confirmed. Asking again answers 0. The message stays in messages.jsonl.
// Off (503) without a 32+ character GLOBAL_ADMIN_TOKEN, 401 for a wrong one, 429 above 60 calls a minute. Log lines hold counts only.
require_once __DIR__ . '/contact-copies.php';

const MDK_GC_ENV_FILE = '/etc/markdeleapking/contact.env';
const MDK_GC_CALLS = 60;

/** A setting from the environment or the env file, read the way the insights and moderation routes read theirs. */
function mdk_gc_setting(string $name, string $default = '', ?string $file = null): string {
    $v = getenv($name);
    if ($v !== false && $v !== '') return trim($v);
    $file ??= MDK_GC_ENV_FILE;
    if (!is_readable($file)) return $default;
    foreach (file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [] as $line) {
        if ($line[0] === '#' || !str_contains($line, '=')) continue;
        [$k, $value] = explode('=', $line, 2);
        if (trim($k) === $name) return trim($value, " \t\"'");
    }
    return $default;
}

/** Counts this call. False above the limit for this minute, null when the count could not be kept. */
function mdk_gc_rate_ok(string $dir, int $now): ?bool {
    $over = false;
    $ok = mdk_json_update($dir . '/contact-copies-calls.json', function (array $w) use ($now, &$over): array {
        if ($now - (int) ($w['from'] ?? 0) >= 60) $w = ['from' => $now, 'calls' => 0];
        $over = ++$w['calls'] > MDK_GC_CALLS;
        return $w;
    });
    return $ok ? !$over : null;
}

/** Returns [status, headers, body, log line]. */
function mdk_gc_handle(string $method, string $authorization, string $token, string $dir, ?string $skip, string $body, int $now): array {
    $out = ['Content-Type' => 'application/json', 'Cache-Control' => 'no-store', 'X-Robots-Tag' => 'noindex, nofollow'];
    $say = fn(int $status, array $data, string $log = '') => [$status, $out, json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE), $log];
    if (strlen($token) < 32) return $say(503, ['error' => 'global-admin adapter disabled']);
    if (!hash_equals($token, (string) preg_replace('/^Bearer\s+/i', '', trim($authorization)))) return $say(401, ['error' => 'unauthorized']);
    if ($method !== 'GET' && $method !== 'POST') return [405, $out + ['Allow' => 'GET, POST'], '{"error":"method not allowed"}', ''];
    $rate = mdk_gc_rate_ok($dir, $now);
    if ($rate === null) return $say(500, ['error' => 'internal error'], 'contact-copies failed: data directory');
    if (!$rate) return $say(429, ['error' => 'too many requests, try again in a minute']);
    if ($method === 'GET') {
        $skip ??= '0';
        if (!preg_match('/^\d{1,6}$/D', $skip) || (int) $skip > MDK_SKIP_MAX) return $say(400, ['error' => 'skip must be a whole number']);
        $copies = mdk_copies_open($dir, (int) $skip);
        return $copies === null ? $say(500, ['error' => 'internal error'], 'contact-copies failed: list not readable') : $say(200, ['copies' => $copies]);
    }
    $asked = json_decode($body, true);
    $received = is_array($asked) ? ($asked['received'] ?? null) : null;
    $valid = is_array($received) && array_is_list($received) && $received && count($received) <= MDK_COPIES_MAX;
    if ($valid) foreach ($received as $n) if (!is_string($n) || !preg_match(MDK_REF, $n)) $valid = false;
    if (!$valid) return $say(400, ['error' => 'received must be a list of 1 to ' . MDK_COPIES_MAX . ' message numbers']);
    $dropped = mdk_copies_drop($dir, $received);
    if ($dropped === null) return $say(500, ['error' => 'internal error'], 'contact-copies failed: list not saved');
    return $say(200, ['dropped' => $dropped], 'contact-copies received=' . count($received) . " dropped=$dropped");
}

if (!defined('MDK_GC_TEST')) {
    ini_set('display_errors', '0');
    ini_set('log_errors', '1');
    [$status, $send, $answer, $log] = mdk_gc_handle(
        (string) ($_SERVER['REQUEST_METHOD'] ?? ''),
        (string) ($_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? ''),
        mdk_gc_setting('GLOBAL_ADMIN_TOKEN'),
        rtrim(mdk_gc_setting('MDK_DATA_DIR', '/var/lib/markdeleapking'), '/'),
        isset($_GET['skip']) ? (is_string($_GET['skip']) ? $_GET['skip'] : '-') : null,
        (string) file_get_contents('php://input', false, null, 0, 4096),
        time(),
    );
    if ($log !== '') error_log('[global-admin] ' . $log);
    http_response_code($status);
    foreach ($send as $name => $value) header("$name: $value");
    echo $answer;
}
