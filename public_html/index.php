<?php
/**
 * Vmaya 3D-печать — главная страница
 */

/* ссылка на Telegram — ЗАМЕНИТЕ на ваш ник */
const TELEGRAM_URL = 'https://t.me/FreeVmaya';

/* ===== данные портфолио ===== */
const WORKS = [
    [
        'img'   => 'img/portfolio/81.webp',
        'title' => 'Складной фонарик для чайной свечи с узором «снежинка» (куб 40 мм)',
        'tag'   => 'PETG',
        'desc'  => 'Описание работы — уточняется',
    ],
    [
        'img'   => 'img/portfolio/img_1670.webp',
        'title' => 'Фонарь с руническим кристаллом',
        'tag'   => 'PETG',
        'desc'  => 'Описание работы — уточняется',
    ],
    [
        'img'   => 'img/portfolio/img_1383.webp',
        'title' => 'Лампа с эффектом пламени',
        'tag'   => 'PLA',
        'desc'  => 'Описание работы — уточняется',
    ],
    [
        'img'   => 'img/portfolio/winterspire-lantern-among-snowy-pines.webp',
        'title' => 'Зимний фонарь в готическом стиле',
        'tag'   => 'PLA',
        'desc'  => 'Описание работы — уточняется',
    ],
    [
        'img'   => 'img/portfolio/d5989180a897beb6png.webp',
        'title' => 'Милый фонарик в виде снеговика',
        'tag'   => 'PLA',
        'desc'  => 'Описание работы — уточняется',
    ],
    [
        'img'   => 'img/portfolio/musch.webp',
        'title' => 'Сказочный фонарь «Грибное дерево» — фэнтезийный светодиодный светильник',
        'tag'   => 'Набор',
        'desc'  => 'Описание работы — уточняется',
    ],
    [
        'img'   => 'img/portfolio/meshy_ai_elven_shrine_lantern.webp',
        'title' => 'Фонарь «Эльфийское святилище» — фэнтезийный светодиодный фонарь',
        'tag'   => 'PETG',
        'desc'  => 'Описание работы — уточняется',
    ],
    [
        'img'   => 'img/portfolio/lampe_dwarf.webp',
        'title' => 'KHAZAD — Фонарь Мории',
        'tag'   => 'Заказ',
        'desc'  => 'Описание работы — уточняется',
    ],
];

/* ===== шаги заказа ===== */
const STEPS = [
    [
        'num'   => '01',
        'img'   => 'img/steps/step-1.jfif',
        'title' => 'Эскиз или идея',
        'text'  => 'Присылаете фото, эскиз или просто описание — что хотите и для кого. Подскажу, что реализуемо, и назову цену.',
        'badge' => '5 минут',
    ],
    [
        'num'   => '02',
        'img'   => 'img/steps/step-2.jfif',
        'title' => 'Макет и подтверждение',
        'text'  => 'Готовлю 3D-модель и показываю превью. Вносим правки, пока не получится ровно то, что вы задумали.',
        'badge' => 'от 2-х часов',
    ],
    [
        'num'   => '03',
        'img'   => 'img/steps/step-3.webp',
        'title' => 'Печать и отделка',
        'text'  => 'Печатаю выбранным пластиком, зачищаю швы, при необходимости тонирую и собираю.',
        'badge' => '1–3 дня',
    ],
    [
        'num'   => '04',
        'img'   => 'img/steps/step-4.jpg',
        'title' => 'Доставка',
        'text'  => 'Отправляю почтой или передаю лично в Челябинске. Упаковка с защитой от помятости.',
        'badge' => 'от 1 дня',
    ],
];
?>
<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Vmaya 3D-печать</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@500;700&family=Onest:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/style.css">
</head>
<body>

<nav class="dots" aria-label="Навигация по секциям"></nav>

<main class="pages" id="pages">
<?php require __DIR__ . '/sections/hero.php'; ?>
<?php require __DIR__ . '/sections/works.php'; ?>
<?php require __DIR__ . '/sections/how.php'; ?>
</main>

<script src="scripts/main.js"></script>
</body>
</html>