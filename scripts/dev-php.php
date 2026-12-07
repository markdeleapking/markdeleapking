<?php
// Dev router for `php -S` (a VM lane, through `verg dev`): serves dist/ and runs api/contact.php, and gives /contact/
// the same Content-Security-Policy Apache gives it (read from deploy/apache/markdeleapking.conf), so the form's human
// check is tried under the real policy. Not used in production.
//   verg dev start --repo . --cmd 'node build.mjs && MDK_DATA_DIR=/tmp/mdk-dev php -S 0.0.0.0:$PORT -t dist scripts/dev-php.php'
$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
// The handler only takes posts from the real origins; a dev server is on a lane address, so present the real one.
if ($path === '/api/contact.php') { if (isset($_SERVER['HTTP_ORIGIN'])) $_SERVER['HTTP_ORIGIN'] = 'https://markdeleapking.com'; unset($_SERVER['HTTP_SEC_FETCH_SITE']); require __DIR__ . '/../api/contact.php'; return true; }
if ($path === '/contact/' || $path === '/contact/index.html') {
    $conf = (string) file_get_contents(__DIR__ . '/../deploy/apache/markdeleapking.conf');
    if (preg_match('/<Location "\/contact\/">\s*Header always set Content-Security-Policy "([^"]+)"/', $conf, $m)) header('Content-Security-Policy: ' . $m[1]);
    header('Content-Type: text/html; charset=utf-8');
    readfile(__DIR__ . '/../dist/contact/index.html');
    return true;
}
return false;
