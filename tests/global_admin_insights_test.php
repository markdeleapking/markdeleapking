<?php
declare(strict_types=1);
// Plain PHP CLI test for api/global-admin-insights.php. Run: php tests/global_admin_insights_test.php
define('MDK_GA_TEST', true);
require __DIR__ . '/../api/global-admin-insights.php';

$pass = 0; $fail = 0;
function check(string $name, bool $ok): void { global $pass, $fail; if ($ok) { $pass++; echo "  ok   $name\n"; } else { $fail++; echo "  FAIL $name\n"; } }

$now = 1700000000;
$token = str_repeat('x', 40);
$dir = sys_get_temp_dir() . '/mdk-ga-test-' . bin2hex(random_bytes(4));
$cfg = ['token' => $token, 'data' => $dir, 'notify_to' => '', 'mail_from' => '', 'smtp_host' => '', 'outbox' => ''];
$auth = ['authorization' => "Bearer $token", 'x-global-admin-owners' => 'Owner@Example.com'];
$get = ['REQUEST_METHOD' => 'GET', 'QUERY_STRING' => 'tz=America%2FLos_Angeles'];
function metric(array $p, string $label): mixed { foreach ($p['sections'][0]['metrics'] as $m) if ($m['label'] === $label) return $m['value']; return null; }
function safe(array $h): bool { return $h['Cache-Control'] === 'no-store' && $h['X-Robots-Tag'] === 'noindex, nofollow' && $h['Content-Type'] === 'application/json'; }

[$s, $h, $b] = mdk_ga_handle($get, [], $cfg, $now);
check('no auth is 401', $s === 401 && $b === '{"ok":false,"error":"unauthorised"}' && safe($h));
[$s] = mdk_ga_handle($get, ['authorization' => 'Bearer ' . str_repeat('y', 40)], $cfg, $now);
check('wrong token is 401', $s === 401);
$short = str_repeat('x', 31);
[$s] = mdk_ga_handle($get, ['authorization' => "Bearer $short"], ['token' => $short] + $cfg, $now);
check('31 character token is 401 even when it matches', $s === 401);
[$s] = mdk_ga_handle($get, ['authorization' => 'Bearer '], ['token' => ''] + $cfg, $now);
check('unset token is 401', $s === 401);
[$s, $h] = mdk_ga_handle(['REQUEST_METHOD' => 'POST'], $auth, $cfg, $now);
check('POST is 405 with Allow GET', $s === 405 && $h['Allow'] === 'GET' && safe($h));

[$s, $h, $b] = mdk_ga_handle($get, $auth, $cfg, $now);
$p = json_decode($b, true);
check('no data dir is 200 with zeros', $s === 200 && $p['version'] === 1 && metric($p, 'Messages total') === 0 && $p['ops'][0]['value'] === 'none' && !array_key_exists('users', $p) && safe($h));
check('tz is kept', $p['tz'] === 'America/Los_Angeles');
[, , $b] = mdk_ga_handle(['REQUEST_METHOD' => 'GET', 'QUERY_STRING' => 'tz=%2B05%3A30'], $auth, $cfg, $now);
check('bad tz falls back to UTC', json_decode($b, true)['tz'] === 'UTC');
[$s, , $b] = mdk_ga_handle(['REQUEST_METHOD' => 'HEAD'], $auth, $cfg, $now);
check('HEAD is 200 without a body', $s === 200 && $b === '');

mkdir($dir);
$row = fn (int $ago, string $topic, string $ref = '', string $email = 'ada@example.com') => json_encode(['time' => gmdate('c', $now - $ago), 'ip' => '203.0.113.7', 'name' => 'Ada Recruiter', 'email' => $email, 'topic' => $topic, 'ref' => $ref, 'message' => 'secret text']) . "\n";
file_put_contents($dir . '/messages.jsonl',
    $row(3600, 'role', '/writing/x/') . $row(90000, 'role') . $row(10 * 86400, 'speaking') . $row(40 * 86400, 'other') . $row(60, 'role', '', 'owner@example.com') . "not json\n");
[$s, , $b] = mdk_ga_handle($get, $auth, $cfg, $now);
$p = json_decode($b, true);
check('windows count, owner excluded', $s === 200 && metric($p, 'Messages 24h') === 1 && metric($p, 'Messages 7d') === 2 && metric($p, 'Messages 30d') === 3 && metric($p, 'Messages total') === 4);
check('previous window', $p['sections'][0]['metrics'][0]['prev'] === 1);
check('topic and ref counts', metric($p, 'A role') === 2 && metric($p, 'Speaking or writing') === 1 && metric($p, 'Something else') === 0 && metric($p, 'From an essay or guide') === 1);
check('malformed line noted', in_array('1 unreadable message lines skipped', $p['notes'], true));
check('newest message age', $p['ops'][1]['value'] === '1h');
check('no personal data or token in the body', !preg_match('/Ada|example\.com|203\.0\.113|secret text|x{20}/', $b));

unlink($dir . '/messages.jsonl');
rmdir($dir);

preg_match('/MDK_TOPICS = (\[[^\]]*\]);/', (string) file_get_contents(__DIR__ . '/../api/contact.php'), $m);
$want = 'MDK_GA_TOPICS = ' . ($m[1] ?? '?') . ';';
check('topics match contact.php', str_contains((string) file_get_contents(__DIR__ . '/../api/global-admin-insights.php'), $want));

echo "$pass passed, $fail failed\n";
exit($fail ? 1 : 0);
