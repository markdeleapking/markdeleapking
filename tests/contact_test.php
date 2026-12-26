<?php
declare(strict_types=1);
// Plain PHP CLI test for api/contact.php. Run: php tests/contact_test.php
define('MDK_TEST', true);
require __DIR__ . '/../api/contact.php';

$pass = 0; $fail = 0;
function check(string $name, bool $ok): void { global $pass, $fail; if ($ok) { $pass++; echo "  ok   $name\n"; } else { $fail++; echo "  FAIL $name\n"; } }
function lines(string $dir): int { $f = $dir . '/messages.jsonl'; return is_file($f) ? count(file($f, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES)) : 0; }
function fresh(): array {
    $dir = sys_get_temp_dir() . '/mdk-test-' . bin2hex(random_bytes(4));
    return [$dir, ['data' => $dir, 'notify_to' => '', 'mail_from' => '', 'smtp_host' => '', 'smtp_port' => 587, 'smtp_user' => '', 'smtp_pass' => '', 'outbox' => '', 'per_hour' => 5, 'per_day' => 20]];
}
$good = ['name' => 'Ada Recruiter', 'email' => 'ada@example.com', 'company' => 'Example Co', 'topic' => 'role', 'message' => "Hello,\nwe have a role.", 'website' => ''];
$ctx = ['method' => 'POST', 'ip' => '203.0.113.7', 'ua' => 'test', 'now' => 1700000000];

[$dir, $cfg] = fresh();
[$s, $to] = mdk_handle($good, $ctx, $cfg);
check('valid post redirects to sent', $s === 303 && $to === '/contact/sent/');
check('valid post is stored', lines($dir) === 1);
$row = json_decode(file(  $dir . '/messages.jsonl')[0], true);
check('stored row has a number of 8 letters', (bool) preg_match(MDK_REF, $row['number'] ?? ''));
check('stored row has the fields', $row['name'] === 'Ada Recruiter' && $row['email'] === 'ada@example.com' && $row['topic'] === 'role' && $row['ip'] === '203.0.113.7' && $row['message'] === "Hello,\nwe have a role." && isset($row['time'], $row['user_agent']));

$bad = [
    'missing name' => ['name' => ''] + $good,
    'missing email' => ['email' => ''] + $good,
    'missing message' => ['message' => '  '] + $good,
    'bad email' => ['email' => 'not-an-email'] + $good,
    'CRLF in name' => ['name' => "Ada\r\nBcc: x@example.com"] + $good,
    'LF in email' => ['email' => "ada@example.com\nBcc: x@example.com"] + $good,
    'CRLF in company' => ['company' => "Co\r\nX: y"] + $good,
    'oversize message' => ['message' => str_repeat('a', 4001)] + $good,
    'oversize name' => ['name' => str_repeat('n', 121)] + $good,
    'bad topic' => ['topic' => 'spam'] + $good,
    'array field' => ['name' => ['a']] + $good,
];
[$d, $c] = fresh();
[$s, $to] = mdk_handle(['topic' => 'advisory'] + $good, $ctx, $c);
check('advisory topic is accepted and stored', $s === 303 && $to === '/contact/sent/' && json_decode(file_get_contents($d . '/messages.jsonl'), true)['topic'] === 'advisory');
[$d, $c] = fresh();
[$s, $to] = mdk_handle(['topic' => 'contract'] + $good, $ctx, $c);
check('contract topic is accepted and stored', $s === 303 && $to === '/contact/sent/' && json_decode(file_get_contents($d . '/messages.jsonl'), true)['topic'] === 'contract');
[$d, $c] = fresh();
[$s, $to] = mdk_handle(['topic' => 'teardown'] + $good, $ctx, $c);
check('teardown topic is accepted and stored', $s === 303 && $to === '/contact/sent/' && json_decode(file_get_contents($d . '/messages.jsonl'), true)['topic'] === 'teardown');

foreach ($bad as $label => $post) {
    [$d, $c] = fresh();
    [$s, $to] = mdk_handle($post, $ctx, $c);
    check("$label goes to error", $s === 303 && $to === '/contact/error/');
    check("$label stores nothing", lines($d) === 0);
}

[$d, $c] = fresh();
[$s, $to] = mdk_handle(['website' => 'http://spam.example'] + $good, $ctx, $c);
check('honeypot is not called sent', $s === 303 && $to === '/contact/error/');
check('honeypot stores nothing', lines($d) === 0);
// "Sent" always means a kept line: a filled hidden field, a repeat, missing fields and a flood.
[$cd, $cc] = fresh(); $said = 0;
foreach ([[], [], ['website' => 'x'], ['website' => ['x']], ['message' => ''], ['email' => 'nope'], ['topic' => 'none'], [], [], [], [], [], []] as $odd) if (mdk_handle($odd + $good, $ctx, $cc)[1] === '/contact/sent/') $said++;
check('every sent has a kept message', $said > 1 && $said < 10 && $said === lines($cd));

[$s] = mdk_handle($good, ['method' => 'GET'] + $ctx, $c);
check('GET is 405', $s === 405);

// Rate limit: 5 per hour from one address, a different address is unaffected, and the window slides.
[$d, $c] = fresh();
$res = [];
for ($i = 1; $i <= 6; $i++) $res[] = mdk_handle($good, $ctx, $c)[1];
check('first five are sent', array_slice($res, 0, 5) === array_fill(0, 5, '/contact/sent/'));
check('sixth in an hour is refused', $res[5] === '/contact/error/');
check('refused message is not stored', lines($d) === 5);
check('another address still works', mdk_handle($good, ['ip' => '198.51.100.9'] + $ctx, $c)[1] === '/contact/sent/');
check('allowed again after an hour', mdk_handle($good, ['now' => $ctx['now'] + 3700] + $ctx, $c)[1] === '/contact/sent/');
// Daily cap of 20.
[$d, $c] = fresh();
$n = 0; $t = $ctx['now'];
for ($i = 0; $i < 24; $i++) { $t += 1000; if (mdk_handle($good, ['now' => $t] + $ctx, $c)[1] === '/contact/sent/') $n++; }
check('daily cap holds at 20', $n === 20 && lines($d) === 20);

// Notification message: headers cannot be injected, Reply-To is the validated sender, subject is ASCII-safe.
$cfgm = ['mail_from' => 'site@example.com', 'notify_to' => 'me@example.com'];
$m = mdk_build_message($cfgm, ['name' => "Zo\u{eb} O'Neil", 'email' => 'zoe@example.com', 'company' => '', 'number' => 'K7P2M9QX', 'topic' => 'speaking', 'message' => "Line one\n.dot line"], 1700000000);
[$head, $body] = explode("\r\n\r\n", $m, 2);
check('mail has Reply-To of the sender', str_contains($head, "Reply-To: <zoe@example.com>"));
check('mail subject is ASCII-safe', (bool) preg_match('/^Subject: [\x20-\x7E\r\n]+$/m', $head) && str_contains($head, '=?UTF-8?'));
check('mail subject ends in the number, in plain letters', (bool) preg_match('/^Subject: .*\?= \(ref K7P2M9QX\)\r?$/m', $head));
check('mail is plain text', str_contains($head, 'Content-Type: text/plain; charset=UTF-8') && !str_contains($m, '<html'));
check('mail dot-stuffs lines', str_contains($body, "\r\n..dot line"));

// Without SMTP settings notify does nothing and does not throw.
mdk_notify($cfg, $row, 1700000000);
check('notify without SMTP settings is silent', true);

// With a mail queue directory set, the notification is handed to that queue as one JSON file and no SMTP is used.
[$qd, $qc] = fresh();
$box = sys_get_temp_dir() . '/mdk-test-box-' . bin2hex(random_bytes(4));
mkdir($box, 0750, true);
$qc = ['outbox' => $box, 'notify_to' => 'owner@example.com', 'mail_from' => 'noreply@example.com'] + $qc;
[$s, $to] = mdk_handle($good, $ctx, $qc);
$files = glob($box . '/*.json') ?: [];
check('queue path: post is stored and goes to sent', $s === 303 && $to === '/contact/sent/' && lines($qd) === 1);
check('queue path: exactly one queue file', count($files) === 1);
$q = $files ? json_decode((string) file_get_contents($files[0]), true) : [];
check('queue file has the fields the queue expects', ($q['attempts'] ?? null) === 0 && ($q['mail']['to'] ?? '') === 'owner@example.com' && ($q['mail']['from'] ?? '') === 'noreply@example.com' && ($q['mail']['reply_to'] ?? '') === 'ada@example.com' && str_contains($q['mail']['text'] ?? '', 'we have a role.'));
check('queue subject ends in the stored number', str_ends_with($q['mail']['subject'] ?? '', ' (ref ' . (json_decode(file($qd . '/messages.jsonl')[0], true)['number'] ?? '-') . ')'));
check('queue subject is one line', !preg_match('/[\r\n]/', $q['mail']['subject'] ?? "\n") && str_starts_with($q['mail']['subject'] ?? '', '[markdeleapking.com] A role: Ada Recruiter'));
// A queue directory that does not exist loses nothing: the message is still stored, and the visitor is told it did not go.
[$qd2, $qc2] = fresh();
[$s, $to] = mdk_handle($good, $ctx, ['outbox' => '/nonexistent/mdk-box', 'notify_to' => 'owner@example.com', 'mail_from' => 'noreply@example.com'] + $qc2);
check('missing queue dir still stores, so the visitor reads sent', $s === 303 && $to === '/contact/sent/' && lines($qd2) === 1);
foreach (glob($box . '/*') ?: [] as $f) @unlink($f); @rmdir($box);

// Cross-site posts are refused; same-site and header-less posts still work.
[$od, $oc] = fresh();
[$s, $to] = mdk_handle($good, ['origin' => 'https://evil.example'] + $ctx, $oc);
check('post from another origin goes to error and stores nothing', $s === 303 && $to === '/contact/error/' && lines($od) === 0);
[$s, $to] = mdk_handle($good, ['fetch_site' => 'cross-site'] + $ctx, $oc);
check('Sec-Fetch-Site cross-site goes to error', $s === 303 && $to === '/contact/error/' && lines($od) === 0);
[$s, $to] = mdk_handle($good, ['origin' => 'https://markdeleapking.com', 'fetch_site' => 'same-origin'] + $ctx, $oc);
check('same-origin post is accepted', $s === 303 && $to === '/contact/sent/' && lines($od) === 1);
[$s, $to] = mdk_handle($good, ['ip' => '198.51.100.9'] + $ctx, $oc);
check('post without Origin headers is still accepted', $s === 303 && $to === '/contact/sent/' && lines($od) === 2);

// Retention: network details scrubbed after 30 days, messages deleted after a year, recent ones untouched.
[$rd, $rc] = fresh();
mkdir($rd, 0750, true);
$mk = fn($days) => json_encode(['time' => gmdate('c', 1700000000 - $days * 86400), 'ip' => '203.0.113.5', 'name' => "n$days", 'email' => 'a@example.com', 'company' => '', 'topic' => 'role', 'message' => 'm', 'user_agent' => 'ua']);
file_put_contents($rd . '/messages.jsonl', implode("\n", [$mk(400), $mk(45), $mk(2), 'not json']) . "\n");
[$kept, $scrubbed, $deleted] = mdk_prune($rd, 1700000000);
$rows = array_map(fn($l) => json_decode($l, true), file($rd . '/messages.jsonl', FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES));
check('retention: message older than a year is deleted', $deleted === 1 && !in_array('n400', array_column(array_filter($rows), 'name'), true));
check('retention: 45-day-old message keeps its text but loses ip and user agent', $scrubbed === 1 && ($rows[0]['name'] ?? '') === 'n45' && $rows[0]['ip'] === '' && $rows[0]['user_agent'] === '' && $rows[0]['email'] === 'a@example.com');
check('retention: recent message untouched', ($rows[1]['name'] ?? '') === 'n2' && $rows[1]['ip'] === '203.0.113.5');
check('retention: unreadable line is never lost', in_array('not json', file($rd . '/messages.jsonl', FILE_IGNORE_NEW_LINES), true) && $kept === 3);
[$k2, $s2, $d2] = mdk_prune($rd, 1700000000);
check('retention: second pass changes nothing', $s2 === 0 && $d2 === 0);

// The production PHP has no mbstring extension: the handler must not call it.
check('handler does not use mbstring', !preg_match('/\\bmb_\\w+\\s*\\(/', (string) file_get_contents(__DIR__ . '/../api/contact.php')));

// A data directory that cannot be written goes to error.
[$s, $to] = mdk_handle($good, $ctx, ['data' => '/proc/nonexistent/mdk'] + $cfg);
check('unwritable data dir goes to error', $s === 303 && $to === '/contact/error/');

// Cloudflare Turnstile: stands aside until a key pair is set, then it is enforced.
[$d, $c] = fresh();
[$s] = mdk_handle($good, $ctx, $c);
check('turnstile not configured: post goes through', $s === 303 && lines($d) === 1);
[$d, $c] = fresh();
[$s, $to] = mdk_handle($good, $ctx, ['ts_required' => true] + $c);
check('turnstile required but not configured: refused', $to === '/contact/error/' && lines($d) === 0);
[$d, $c] = fresh();
$c = ['ts_site' => 'k', 'ts_secret' => 's'] + $c;
[$s, $to] = mdk_handle($good, $ctx, $c);
check('turnstile configured, no token: refused and nothing stored', $to === '/contact/error/' && lines($d) === 0);
[$s, $to] = mdk_handle(['cf-turnstile-response' => 'tok'] + $good, $ctx + ['ts_fetch' => fn() => ['success' => true, 'hostname' => 'markdeleapking.com']], $c);
check('turnstile configured, good token for this site: stored', $to === '/contact/sent/' && lines($d) === 1);
[$d2, $c2] = fresh(); $c2 = ['ts_site' => 'k', 'ts_secret' => 's'] + $c2;
[$s, $to] = mdk_handle(['cf-turnstile-response' => 'tok'] + $good, $ctx + ['ts_fetch' => fn() => ['success' => true, 'hostname' => 'www.markdeleapking.com']], $c2);
check('turnstile accepts the www host', $to === '/contact/sent/');
[$d3, $c3] = fresh(); $c3 = ['ts_site' => 'k', 'ts_secret' => 's'] + $c3;
[$s, $to] = mdk_handle(['cf-turnstile-response' => 'tok'] + $good, $ctx + ['ts_fetch' => fn() => ['success' => true, 'hostname' => 'evil.example']], $c3);
check('turnstile refuses a token solved on another site', $to === '/contact/error/' && lines($d3) === 0);
[$s, $to] = mdk_handle(['cf-turnstile-response' => 'tok'] + $good, $ctx + ['ts_fetch' => fn() => ['success' => false, 'error-codes' => ['invalid-input-response']]], $c3);
check('turnstile refuses a failed check', $to === '/contact/error/');
[$s, $to] = mdk_handle(['cf-turnstile-response' => 'tok'] + $good, $ctx + ['ts_fetch' => fn() => null], $c3);
check('turnstile refuses when Cloudflare is unreachable', $to === '/contact/error/');

// The essay or guide a sender came from: kept when it is a plain site path, dropped otherwise, never blocks the message.
[$d4, $c4] = fresh(); $c4['per_hour'] = 50; $c4['per_day'] = 50;
[$s, $to] = mdk_handle(['ref' => '/writing/first-90-days/'] + $good, $ctx, $c4);
$r4 = json_decode(file($d4 . '/messages.jsonl')[0], true);
check('ref from an essay is stored', $to === '/contact/sent/' && $r4['ref'] === '/writing/first-90-days/');
check('ref from the board workshop page is kept', mdk_ref('/board-workshop/') === '/board-workshop/' && mdk_ref('/board-workshop/x') === '');
check('ref from the program review page is kept', mdk_ref('/program-review/') === '/program-review/' && mdk_ref('/program-review/x') === '');
check('ref from the board readiness check is kept', mdk_ref('/board-readiness/') === '/board-readiness/' && mdk_ref('/board-readiness/x') === '');
check('ref shows in the notice', str_contains(mdk_notice_text($r4), "Came from: https://markdeleapking.com/writing/first-90-days/\n"));
$ok = true;
foreach (['https://evil.example/x/', "/writing/a/\r\nBcc: x@example.com", '/writing/../etc/', ['a'], '/admin/x/', '/guides/' . str_repeat('a', 90) . '/'] as $h) {
    [$s, $to] = mdk_handle(['ref' => $h] + $good, $ctx, $c4);
    $last = json_decode(array_slice(file($d4 . '/messages.jsonl'), -1)[0], true);
    if ($to !== '/contact/sent/' || $last['ref'] !== '') $ok = false;
}
check('bad ref is dropped and the message still goes through', $ok);
[$s, $to] = mdk_handle(['ref' => '/work/helpbless/'] + $good, $ctx, $c4);
check('ref from a case study is stored', $to === '/contact/sent/' && json_decode(array_slice(file($d4 . '/messages.jsonl'), -1)[0], true)['ref'] === '/work/helpbless/');
[$s, $to] = mdk_handle(['ref' => '/roles/#cto'] + $good, $ctx, $c4);
check('ref from a role is stored', $to === '/contact/sent/' && json_decode(array_slice(file($d4 . '/messages.jsonl'), -1)[0], true)['ref'] === '/roles/#cto');
check('no ref means no Came from line', !str_contains(mdk_notice_text(['ref' => ''] + $r4), 'Came from'));

foreach (glob(sys_get_temp_dir() . '/mdk-test-*') ?: [] as $d) { foreach (glob($d . '/*') ?: [] as $f) @unlink($f); @rmdir($d); }

echo "\n$pass passed, $fail failed\n";
exit($fail ? 1 : 0);
