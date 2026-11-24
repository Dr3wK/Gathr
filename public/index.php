<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Gathr</title>
<link rel="stylesheet" href="/assets/css/style.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;700&display=swap">
</head>
<body>
<div class="app">
<?php require __DIR__ . '/components/header.php'; ?>
<?php require __DIR__ . '/screens/login.php'; ?>
<?php require __DIR__ . '/screens/signup.php'; ?>
<?php require __DIR__ . '/screens/events.php'; ?>
<?php require __DIR__ . '/screens/rsvp.php'; ?>
<?php require __DIR__ . '/screens/shouts.php'; ?>
<?php require __DIR__ . '/screens/messages.php'; ?>
<?php require __DIR__ . '/screens/account.php'; ?>
<?php require __DIR__ . '/components/bottom-nav.php'; ?>
</div>
<script src="https://unpkg.com/lucide@latest"></script>
<script type="module" src="/js/app.js"></script>
</body>
</html>
