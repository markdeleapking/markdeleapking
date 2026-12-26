<?php
declare(strict_types=1);
// Copies of contact messages for the support desk, so none is lost when its mail does not arrive. Functions only.
// messages.jsonl stays the inbox: each new line carries a random number, which also ends the mail's subject. The list of
// numbers the desk has not confirmed is contact-copies.json beside it, {"K7P2M9QX": {"mailed": true}}. Confirming takes a
// number off that list and never touches the inbox. A message that goes after a year (mdk_prune) takes its copy with it.

/** No 0, 1, I, L or O: people read the number out and type it. */
const MDK_REF_LETTERS = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
const MDK_REF = '/^[2-9A-HJKMNP-Z]{8}$/D';
const MDK_COPIES_MAX = 100;
const MDK_SKIP_MAX = 100000;

function mdk_ref_new(): string {
    $n = '';
    for ($i = 0; $i < 8; $i++) $n .= MDK_REF_LETTERS[random_int(0, strlen(MDK_REF_LETTERS) - 1)];
    return $n;
}

/** Changes a small JSON file under an exclusive lock. $change gets the list and returns the new one, or null to leave it. False when it could not be saved. */
function mdk_json_update(string $path, callable $change): bool {
    $fp = @fopen($path, 'c+');
    if (!$fp) return false;
    @chmod($path, 0640);
    try {
        if (!flock($fp, LOCK_EX)) return false;
        $raw = stream_get_contents($fp);
        $all = $raw === '' ? [] : json_decode((string) $raw, true);
        if (!is_array($all)) return false; // never write over a list we cannot read
        $new = $change($all);
        if ($new === null) return true;
        $json = json_encode((object) $new);
        if ($json === false) return false;
        rewind($fp);
        $ok = fwrite($fp, $json) === strlen($json) && ftruncate($fp, strlen($json));
        return fflush($fp) && $ok;
    } finally {
        fclose($fp);
    }
}

/** Puts a new number on the open list and returns it, or null when it could not be saved. */
function mdk_copy_open(string $dir): ?string {
    $number = '';
    $ok = mdk_json_update($dir . '/contact-copies.json', function (array $all) use (&$number): array {
        do $number = mdk_ref_new(); while (isset($all[$number]));
        return $all + [$number => ['mailed' => false]];
    });
    return $ok ? $number : null;
}

function mdk_copy_mailed(string $dir, string $number): bool {
    return mdk_json_update($dir . '/contact-copies.json', function (array $all) use ($number): ?array {
        if (!isset($all[$number])) return null; // the desk was faster
        $all[$number] = ['mailed' => true];
        return $all;
    });
}

/** Copies the desk has not confirmed, oldest first. $skip leaves out that many of the oldest, so copies that wait never hide newer ones. Null when a file is there and cannot be read. */
function mdk_copies_open(string $dir, int $skip): ?array {
    $read = function (string $path): ?string {
        if (!is_file($path)) return '';
        $fp = @fopen($path, 'r');
        if (!$fp) return null;
        try { return flock($fp, LOCK_SH) ? (string) stream_get_contents($fp) : null; } finally { fclose($fp); }
    };
    $raw = $read($dir . '/contact-copies.json');
    if ($raw === null) return null;
    $open = $raw === '' ? [] : json_decode($raw, true);
    if (!is_array($open)) return null;
    if (!$open) return [];
    $inbox = $read($dir . '/messages.jsonl');
    if ($inbox === null) return null;
    $out = [];
    foreach (explode("\n", $inbox) as $line) {
        $row = json_decode($line, true);
        $number = is_array($row) ? ($row['number'] ?? null) : null;
        if (!is_string($number) || !isset($open[$number])) continue;
        $out[] = [
            'number' => $number, 'at' => gmdate('Y-m-d\TH:i:s.000\Z', strtotime((string) $row['time']) ?: 0), 'topic' => (string) $row['topic'],
            'name' => (string) $row['name'], 'email' => (string) $row['email'], 'text' => (string) $row['message'], 'mailed' => ($open[$number]['mailed'] ?? false) === true,
        ];
    }
    usort($out, fn($a, $b) => [$a['at'], $a['number']] <=> [$b['at'], $b['number']]);
    return array_slice($out, $skip, MDK_COPIES_MAX);
}

/** The desk has these: they leave the open list. Returns how many did, or null when the list could not be saved. */
function mdk_copies_drop(string $dir, array $numbers): ?int {
    if (!is_file($dir . '/contact-copies.json')) return 0;
    $n = 0;
    $ok = mdk_json_update($dir . '/contact-copies.json', function (array $all) use ($numbers, &$n): ?array {
        $left = array_diff_key($all, array_flip($numbers));
        $n = count($all) - count($left);
        return $n ? $left : null;
    });
    return $ok ? $n : null;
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

/** Whether an address can never belong to a person: example.com, .invalid and the like (RFC 2606, RFC 6761). */
function mdk_reserved(string $email): bool {
    if (!preg_match('/^[^\s@]+@[^\s@]+\.[^\s@]+$/D', $email)) return false;
    $domain = strtolower(substr($email, strrpos($email, '@') + 1));
    if (in_array($domain, ['example.com', 'example.net', 'example.org'], true)) return true;
    foreach (['.local', '.localhost', '.invalid', '.test', '.example'] as $end) if (str_ends_with($domain, $end)) return true;
    return false;
}

/** The support desk's own test message: kept as the form keeps one, marked as a test, never mailed. Returns [number, at], or null when it could not be kept. */
function mdk_test_keep(string $dir, string $name, string $email, string $text, int $now): ?array {
    $number = mdk_copy_open($dir);
    if ($number === null) return null;
    $row = ['number' => $number, 'time' => gmdate('c', $now), 'ip' => '', 'name' => $name, 'email' => $email, 'company' => '',
        'topic' => 'desk-test', 'ref' => '', 'message' => $text, 'user_agent' => '', 'test' => true];
    if (!mdk_store($dir, $row)) { mdk_copies_drop($dir, [$number]); return null; }
    return ['number' => $number, 'at' => gmdate('Y-m-d\TH:i:s.000\Z', $now)];
}

/** Takes a test message out again: its line in messages.jsonl and its number. Every other line stays byte for byte. Returns how many went, or null on failure. */
function mdk_test_remove(string $dir, string $number): ?int {
    $path = $dir . '/messages.jsonl';
    if (!is_file($path)) return 0;
    $fp = @fopen($path, 'r+');
    if (!$fp) return null;
    try {
        if (!flock($fp, LOCK_EX)) return null;
        $all = stream_get_contents($fp);
        if ($all === false) return null;
        foreach (preg_split('/(?<=\n)/', $all) as $line) {
            $row = json_decode($line, true);
            if (!is_array($row) || ($row['number'] ?? null) !== $number || ($row['test'] ?? null) !== true) continue;
            if (mdk_copies_drop($dir, [$number]) === null) return null;
            // Only what stood after the line moves up, so the messages before it are never written again.
            $at = strpos($all, $line);
            $rest = substr($all, $at + strlen($line));
            if (fseek($fp, $at) !== 0 || fwrite($fp, $rest) !== strlen($rest) || !ftruncate($fp, $at + strlen($rest)) || !fflush($fp)) return null;
            return 1;
        }
        return 0;
    } finally {
        fclose($fp);
    }
}
