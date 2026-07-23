<?php
/**
 * Maxventures contact-form handler — sends the enquiry by authenticated SMTP.
 *
 * SECRETS ARE NOT IN THIS FILE. Credentials are read from a config that lives
 * OUTSIDE the webroot (never in the public git repo):
 *   /home/<cpanel-user>/.mv-mail-config.php
 * which must `return` an array:
 *   ['host'=>'mail.example.com','port'=>465,'user'=>'...','pass'=>'...',
 *    'to'=>'sales@example.com','cc'=>'info@example.com']
 */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(bool $ok, string $error = ''): void {
    echo json_encode($ok ? ['ok' => true] : ['ok' => false, 'error' => $error]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    http_response_code(405);
    respond(false, 'method');
}

$cfgFile = dirname($_SERVER['DOCUMENT_ROOT']) . '/.mv-mail-config.php';
if (!is_readable($cfgFile)) {
    http_response_code(500);
    respond(false, 'config');
}
$cfg = require $cfgFile;

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    http_response_code(400);
    respond(false, 'payload');
}

// Honeypot: real users never fill this hidden field.
if (!empty($data['website'])) {
    respond(true); // pretend success to bots
}

$field = function (string $key, int $max = 500) use ($data): string {
    $v = trim((string)($data[$key] ?? ''));
    // strip CR/LF to prevent header injection
    return mb_substr(str_replace(["\r", "\n"], ' ', $v), 0, $max);
};

$name    = $field('name', 120);
$org     = $field('organisation', 160);
$email   = $field('email', 160);
$phone   = $field('phone', 60);
$service = $field('service', 120);
$message = trim((string)($data['message'] ?? ''));
$message = mb_substr($message, 0, 4000);

if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(422);
    respond(false, 'validation');
}

$subject = 'Free consultation request — ' . ($service !== '' ? $service : 'General') . ' — ' . ($org !== '' ? $org : $name);
$bodyText =
    "New enquiry from the website contact form\n" .
    "-----------------------------------------\n" .
    "Name:         $name\n" .
    "Organisation: $org\n" .
    "Email:        $email\n" .
    "Phone:        $phone\n" .
    "Service:      $service\n\n" .
    "Message:\n$message\n";

/* ── Minimal SMTP client (SSL, AUTH LOGIN) ─────────────── */

function smtpRead($fp): string {
    $line = '';
    while (($str = fgets($fp, 515)) !== false) {
        $line .= $str;
        if (isset($str[3]) && $str[3] === ' ') break;
    }
    return $line;
}

function smtpCmd($fp, string $cmd, array $expect): void {
    fwrite($fp, $cmd . "\r\n");
    $resp = smtpRead($fp);
    $code = (int)substr($resp, 0, 3);
    if (!in_array($code, $expect, true)) {
        throw new RuntimeException('smtp:' . $code);
    }
}

try {
    $fp = @stream_socket_client(
        'ssl://' . $cfg['host'] . ':' . $cfg['port'],
        $errno, $errstr, 15
    );
    if (!$fp) throw new RuntimeException('connect');
    stream_set_timeout($fp, 15);

    $greet = smtpRead($fp);
    if ((int)substr($greet, 0, 3) !== 220) throw new RuntimeException('greeting');

    smtpCmd($fp, 'EHLO maxventures.rw', [250]);
    smtpCmd($fp, 'AUTH LOGIN', [334]);
    smtpCmd($fp, base64_encode($cfg['user']), [334]);
    smtpCmd($fp, base64_encode($cfg['pass']), [235]);
    smtpCmd($fp, 'MAIL FROM:<' . $cfg['user'] . '>', [250]);
    smtpCmd($fp, 'RCPT TO:<' . $cfg['to'] . '>', [250, 251]);
    if (!empty($cfg['cc'])) {
        smtpCmd($fp, 'RCPT TO:<' . $cfg['cc'] . '>', [250, 251]);
    }
    smtpCmd($fp, 'DATA', [354]);

    $headers =
        'From: Maxventures Website <' . $cfg['user'] . ">\r\n" .
        'Reply-To: ' . $name . ' <' . $email . ">\r\n" .
        'To: ' . $cfg['to'] . "\r\n" .
        (!empty($cfg['cc']) ? 'Cc: ' . $cfg['cc'] . "\r\n" : '') .
        'Subject: =?UTF-8?B?' . base64_encode($subject) . "?=\r\n" .
        "MIME-Version: 1.0\r\n" .
        "Content-Type: text/plain; charset=UTF-8\r\n" .
        "Content-Transfer-Encoding: base64\r\n";

    // dot-stuffing not needed with base64 body
    $payload = $headers . "\r\n" . chunk_split(base64_encode($bodyText)) . "\r\n.";
    smtpCmd($fp, $payload, [250]);
    smtpCmd($fp, 'QUIT', [221]);
    fclose($fp);

    respond(true);
} catch (Throwable $e) {
    error_log('contact-form: ' . $e->getMessage());
    http_response_code(502);
    respond(false, 'send');
}
