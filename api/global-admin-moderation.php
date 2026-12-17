<?php
declare(strict_types=1);
// Global Admin moderation adapter for markdeleapking.com, served at /api/global-admin/moderation (see the Apache vhost).
// Contact messages are private and nothing visitors send is published, so there is no queue: GET answers with an
// empty list and there is nothing to act on. The bearer token is GLOBAL_ADMIN_TOKEN, like the insights route.

const MDK_GM_ENV_FILE = '/etc/markdeleapking/contact.env';

function mdk_gm_token(?string $file = null): string {
    $v = getenv('GLOBAL_ADMIN_TOKEN');
    if ($v !== false && $v !== '') return trim($v);
    $file ??= MDK_GM_ENV_FILE;
    if (!is_readable($file)) return '';
    foreach (file($file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [] as $line) {
        if ($line[0] === '#' || !str_contains($line, '=')) continue;
        [$k, $value] = explode('=', $line, 2);
        if (trim($k) === 'GLOBAL_ADMIN_TOKEN') return trim($value, " \t\"'");
    }
    return '';
}

/** Returns [status, headers, body]. */
function mdk_gm_handle(string $method, string $authorization, string $token): array {
    $out = ['Content-Type' => 'application/json', 'Cache-Control' => 'no-store', 'X-Robots-Tag' => 'noindex, nofollow'];
    $given = (string) preg_replace('/^Bearer\s+/i', '', trim($authorization));
    if (strlen($token) < 32 || !hash_equals($token, $given)) return [401, $out, '{"ok":false,"error":"unauthorised"}'];
    if ($method === 'GET') return [200, $out, '{"ok":true,"queues":[]}'];
    if ($method === 'HEAD') return [200, $out, ''];
    if ($method === 'POST') return [400, $out, '{"ok":false,"error":"unknown queue"}'];
    return [405, $out + ['Allow' => 'GET, POST'], '{"ok":false,"error":"method not allowed"}'];
}

if (!defined('MDK_GM_TEST')) {
    ini_set('display_errors', '0');
    [$status, $send, $body] = mdk_gm_handle((string) ($_SERVER['REQUEST_METHOD'] ?? ''), (string) ($_SERVER['HTTP_AUTHORIZATION'] ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? ''), mdk_gm_token());
    http_response_code($status);
    foreach ($send as $name => $value) header("$name: $value");
    echo $body;
}
