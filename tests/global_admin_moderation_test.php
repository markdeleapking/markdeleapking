<?php
declare(strict_types=1);
// Plain PHP CLI test for api/global-admin-moderation.php. Run: php tests/global_admin_moderation_test.php
define('MDK_GM_TEST', true);
require __DIR__ . '/../api/global-admin-moderation.php';

$fail = 0;
function check(string $name, bool $ok): void { global $fail; if (!$ok) $fail++; echo ($ok ? '  ok   ' : '  FAIL ') . $name . "\n"; }

$token = str_repeat('x', 40);
check('no auth is 401', mdk_gm_handle('GET', '', $token)[0] === 401);
check('wrong token is 401', mdk_gm_handle('GET', 'Bearer ' . str_repeat('y', 40), $token)[0] === 401);
check('unset token is 401', mdk_gm_handle('GET', 'Bearer ', '')[0] === 401);
[$s, $h, $b] = mdk_gm_handle('GET', "Bearer $token", $token);
check('GET is an empty queue list', $s === 200 && $b === '{"ok":true,"queues":[]}' && $h['Cache-Control'] === 'no-store');
check('POST is 400', mdk_gm_handle('POST', "Bearer $token", $token)[0] === 400);
check('PUT is 405', mdk_gm_handle('PUT', "Bearer $token", $token)[0] === 405);
exit($fail ? 1 : 0);
