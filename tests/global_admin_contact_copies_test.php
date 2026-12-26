<?php
declare(strict_types=1);
// Plain PHP CLI test for api/contact-copies.php and api/global-admin-contact-copies.php. Run: php tests/global_admin_contact_copies_test.php
define('MDK_TEST', true);
define('MDK_GC_TEST', true);
require __DIR__ . '/../api/contact.php';
require __DIR__ . '/../api/global-admin-contact-copies.php';

$fail = 0;
function check(string $name, bool $ok): void { global $fail; if (!$ok) $fail++; echo ($ok ? '  ok   ' : '  FAIL ') . $name . "\n"; }
$log = tempnam(sys_get_temp_dir(), 'mdk-log-');
ini_set('log_errors', '1'); ini_set('error_log', $log);

$token = str_repeat('x', 40);
$t0 = 1700000000;
$new = function (array $cfg = []): array {
    $dir = sys_get_temp_dir() . '/mdk-copies-' . bin2hex(random_bytes(4));
    mkdir($dir, 0750);
    return [$dir, $cfg + ['data' => $dir, 'notify_to' => '', 'mail_from' => '', 'smtp_host' => '', 'smtp_port' => 587, 'smtp_user' => '', 'smtp_pass' => '', 'outbox' => '', 'per_hour' => 500, 'per_day' => 500]];
};
$post = ['name' => 'Vera Visitor', 'email' => 'vera@example.com', 'company' => '', 'topic' => 'role', 'message' => "Private words,\nzwei Zeilen \u{fc}", 'website' => ''];
$ctx = ['method' => 'POST', 'ip' => '203.0.113.7', 'ua' => 'test', 'now' => $t0];
$min = $t0; // each call in its own minute, so the limit is out of the way
$call = function (string $dir, string $method, $body = null, ?string $skip = null, ?string $auth = null, ?string $tok = null) use ($token, &$min): array {
    $min += 60;
    [$s, , $b] = mdk_gc_handle($method, $auth ?? "Bearer $token", $tok ?? $token, $dir, $skip, $body === null ? '' : json_encode($body), $min);
    return [$s, json_decode($b, true)];
};
$get = fn(string $dir, ?string $skip = null) => $call($dir, 'GET', null, $skip)[1]['copies'];
$drop = fn(string $dir, $numbers) => $call($dir, 'POST', ['received' => $numbers]);

$seen = [];
for ($i = 0; $i < 500; $i++) $seen[mdk_ref_new()] = true;
check('numbers have 8 characters and none that look alike', count($seen) === 500 && !array_filter(array_map('strval', array_keys($seen)), fn($n) => !preg_match(MDK_REF, $n) || preg_match('/[01ILO]/', $n)));

// A message is kept before the mail, and the desk reads it in full.
$box = sys_get_temp_dir() . '/mdk-copies-box-' . bin2hex(random_bytes(4)); mkdir($box, 0750);
[$dir, $cfg] = $new(['outbox' => $box, 'notify_to' => 'owner@example.com', 'mail_from' => 'noreply@example.com']);
check('the visitor reads sent', mdk_handle($post, $ctx, $cfg)[1] === '/contact/sent/');
$copies = $get($dir);
$mail = json_decode((string) file_get_contents(glob($box . '/*.json')[0]), true)['mail'];
check('one copy with exactly the agreed fields', count($copies) === 1 && array_keys($copies[0]) === ['number', 'at', 'topic', 'name', 'email', 'text', 'mailed']);
check('the copy holds the message', array_slice($copies[0], 1) === ['at' => '2023-11-14T22:13:20.000Z', 'topic' => 'role', 'name' => 'Vera Visitor', 'email' => 'vera@example.com', 'text' => "Private words,\nzwei Zeilen \u{fc}", 'mailed' => true]);
check('its number ends the subject', str_ends_with($mail['subject'], " (ref {$copies[0]['number']})"));

// A mail that could not go: the visitor reads sent, because the copy waits for the desk, not mailed.
[$dir2, $cfg2] = $new(['outbox' => '/nonexistent/mdk-box', 'notify_to' => 'owner@example.com', 'mail_from' => 'noreply@example.com']);
check('mail refused: the visitor reads sent', mdk_handle($post, $ctx, $cfg2)[1] === '/contact/sent/');
check('mail refused: the copy waits for the desk', array_column($get($dir2), 'mailed') === [false]);

// A copy that cannot be kept: an error, no mail, nothing half saved.
foreach (['contact-copies.json', 'messages.jsonl'] as $broken) {
    [$dir3, $cfg3] = $new(['outbox' => $box, 'notify_to' => 'owner@example.com', 'mail_from' => 'noreply@example.com']);
    mkdir("$dir3/$broken");
    $before = count(glob($box . '/*.json'));
    check("$broken not writable: error and no mail", @mdk_handle($post, $ctx, $cfg3)[1] === '/contact/error/' && count(glob($box . '/*.json')) === $before);
    rmdir("$dir3/$broken");
    check("$broken not writable: no copy left behind", $get($dir3) === []);
}
file_put_contents("$dir3/contact-copies.json", '{broken');
check('a list that cannot be read is an error, never an empty answer', $call($dir3, 'GET')[0] === 500 && $drop($dir3, ['K7P2M9QX'])[0] === 500 && file_get_contents("$dir3/contact-copies.json") === '{broken');

// Bearer check on both calls.
foreach (['GET' => null, 'POST' => ['received' => ['K7P2M9QX']]] as $method => $body) {
    check("$method without a token is 401", $call($dir, $method, $body, null, '')[0] === 401);
    check("$method with a wrong token is 401", $call($dir, $method, $body, null, 'Bearer ' . str_repeat('y', 40))[0] === 401);
    check("$method with no token on the host is 503", $call($dir, $method, $body, null, null, '')[0] === 503);
    check("$method with a short token on the host is 503", $call($dir, $method, $body, null, 'Bearer short', 'short')[0] === 503);
}
check('PUT is 405', $call($dir, 'PUT')[0] === 405);

// Confirming: once 1, again 0, and the inbox keeps the message. Lines from before this change are left alone.
$inbox = file_get_contents("$dir/messages.jsonl");
$old = json_encode(['time' => gmdate('c', $t0 - 5), 'ip' => '', 'name' => 'Old', 'email' => 'old@example.com', 'company' => '', 'topic' => 'other', 'ref' => '', 'message' => 'Older', 'user_agent' => '']) . "\n";
file_put_contents("$dir/messages.jsonl", $old . $inbox);
check('a message without a number is not a copy', count($get($dir)) === 1);
check('confirm drops one', $drop($dir, [$copies[0]['number']]) === [200, ['dropped' => 1]]);
check('confirm again drops none', $drop($dir, [$copies[0]['number']]) === [200, ['dropped' => 0]]);
check('the copy is gone and the inbox is as it was', $get($dir) === [] && file_get_contents("$dir/messages.jsonl") === $old . $inbox);
foreach ([null, [], 'K7P2M9QX', ['a' => 'K7P2M9QX'], ['k7p2m9qx'], ['K7P2M9Q0'], ["K7P2M9QX\n"], [23456789], array_fill(0, 101, 'K7P2M9QX')] as $i => $bad) check("bad list $i is 400", $drop($dir, $bad)[0] === 400);

// 130 waiting: the first call gives the oldest 100, skip gives the rest. One number has digits only.
[$dir4] = $new();
$numbers = ['23456789'];
while (count($numbers) < 130) $numbers[] = mdk_ref_new();
file_put_contents("$dir4/contact-copies.json", json_encode((object) array_fill_keys($numbers, ['mailed' => true])));
foreach ($numbers as $i => $n) file_put_contents("$dir4/messages.jsonl", json_encode(['number' => $n, 'time' => gmdate('c', $t0 + $i)] + json_decode($old, true)) . "\n", FILE_APPEND);
check('the first call gives the oldest hundred', array_column($get($dir4), 'number') === array_slice($numbers, 0, 100));
check('skip gives the rest', array_column($get($dir4, '100'), 'number') === array_slice($numbers, 100));
check('skip past the end gives none', $get($dir4, '130') === []);
foreach (['-1', 'x', '', '1000000', "5\n"] as $bad) check('skip ' . json_encode($bad) . ' is 400', $call($dir4, 'GET', null, $bad)[0] === 400);
check('a number of digits only can be confirmed', $drop($dir4, ['23456789']) === [200, ['dropped' => 1]] && $get($dir4)[0]['number'] === $numbers[1]);

// The desk's own test message.
[$dir5, $cfg5] = $new(['outbox' => $box, 'notify_to' => 'owner@example.com', 'mail_from' => 'noreply@example.com']);
$desk = function (string $method, $body, ?string $auth = null, ?string $tok = null) use ($token, $dir5, &$min): array {
    $min += 60;
    [$s, , $b, $l] = mdk_gc_handle($method, $auth ?? "Bearer $token", $tok ?? $token, $dir5, null, (string) json_encode($body), $min, true);
    return [$s, json_decode($b, true), $l];
};
mdk_handle($post, $ctx, $cfg5);
$one = file_get_contents("$dir5/messages.jsonl");
$real = $get($dir5)[0]['number'];
$mails = count(glob($box . '/*.json'));
foreach (['POST', 'DELETE'] as $method) {
    check("test $method without a token is 401", $desk($method, [], '')[0] === 401 && $desk($method, [], 'Bearer ' . str_repeat('y', 40))[0] === 401);
    check("test $method with no or a short token on the host is 503", $desk($method, [], null, '')[0] === 503 && $desk($method, [], 'Bearer short', 'short')[0] === 503);
}
check('test GET is 405', $desk('GET', [])[0] === 405);
foreach (['someone@gmail.com', 'a@example.com.evil.com', 'a@notexample.com', 'nobody', "a@example.com\n@x.com", '', null, ['a@example.com']] as $i => $bad) check("test address $i is refused", $desk('POST', ['name' => 'Desk test', 'email' => $bad, 'text' => 'Test'])[0] === 400);
check('a test without a text is refused', $desk('POST', ['name' => 'Desk test', 'email' => 'check@example.com', 'text' => ' '])[0] === 400);
check('refused tests keep nothing', file_get_contents("$dir5/messages.jsonl") === $one && count($get($dir5)) === 1);
[$s, $kept, $said] = $desk('POST', ['name' => 'Desk test', 'email' => 'Check@Example.com', 'text' => "Test \u{fc}\ntext"]);
$found = array_values(array_filter($get($dir5), fn($c) => $c['number'] === ($kept['number'] ?? '')));
check('a test is kept and read like a form message', $s === 201 && $found === [['number' => $kept['number'], 'at' => $kept['at'], 'topic' => 'desk-test', 'name' => 'Desk test', 'email' => 'check@example.com', 'text' => "Test \u{fc}\ntext", 'mailed' => false]]);
check('a test is never mailed and the log names nobody', count(glob($box . '/*.json')) === $mails && $said === 'contact-copies test kept, mail held back');
mdk_handle(['message' => 'After the test'] + $post, $ctx, $cfg5); // a real message after it
$lines = file("$dir5/messages.jsonl");
check("a visitor's message is never removed", $desk('DELETE', ['number' => $real])[1] === ['removed' => 0] && file("$dir5/messages.jsonl") === $lines);
check('the test is removed once', $desk('DELETE', ['number' => $kept['number']])[1] === ['removed' => 1] && $desk('DELETE', ['number' => $kept['number']])[1] === ['removed' => 0]);
check('only its own line went, the others are the same bytes', file("$dir5/messages.jsonl") === [$lines[0], $lines[2]] && count($get($dir5)) === 2);
$kept = $desk('POST', ['name' => 'Desk test', 'email' => 'check@desk.invalid', 'text' => 'Test'])[1];
check('a confirmed test can still be removed', $drop($dir5, [$kept['number']])[1] === ['dropped' => 1] && $desk('DELETE', ['number' => $kept['number']])[1] === ['removed' => 1] && file("$dir5/messages.jsonl") === [$lines[0], $lines[2]]);
foreach ([null, 'k7p2m9qx', ['K7P2M9QX']] as $i => $bad) check("test number $i is 400", $desk('DELETE', ['number' => $bad])[0] === 400);
$vhost = file_get_contents(__DIR__ . '/../deploy/apache/markdeleapking.conf');
check('the vhost names the test address before the other one', ($t = strpos($vhost, 'Alias /api/global-admin/contact-copies/test ')) !== false && $t < strpos($vhost, 'Alias /api/global-admin/contact-copies /var'));

// At most 60 calls a minute; the next minute is free again.
$codes = [];
for ($i = 0; $i <= 60; $i++) $codes[] = mdk_gc_handle('GET', "Bearer $token", $token, $dir4, null, '', $min + 60)[0];
check('the 61st call in a minute is 429', $codes[59] === 200 && $codes[60] === 429);
check('a minute later it works again', mdk_gc_handle('GET', "Bearer $token", $token, $dir4, null, '', $min + 120)[0] === 200);
check('log lines hold counts only', mdk_gc_handle('POST', "Bearer $token", $token, $dir4, null, json_encode(['received' => [$numbers[1]]]), $min + 120)[3] === 'contact-copies received=1 dropped=1');
check('no name, address or text in the log', !preg_match('/vera|visitor|private/i', (string) file_get_contents($log)));

foreach (glob(sys_get_temp_dir() . '/mdk-copies-*') ?: [] as $d) { foreach (glob("$d/*") ?: [] as $f) @unlink($f); @rmdir($d); }
@unlink($log);
exit($fail ? 1 : 0);
