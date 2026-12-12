<?php
/**
 * Vmaya 3D-печать — главная страница
 */

/* ссылка на Telegram — ЗАМЕНИТЕ на ваш ник */
const TELEGRAM_URL = 'https://t.me/FreeVmaya';

/* ===== данные портфолио ===== */
const WORKS = [
    [
        'img'   => 'https://media.printables.com/media/prints/8a397d46-d959-4049-bc6b-4439e1a74dae/images/14804757_5176e8a9-cd58-4c7b-afe1-d465f6414860_652a8401-3521-4f55-94a9-d8b0b53f14aa/thumbs/inside/1600x1200/jpg/81.webp',
        'title' => 'Складной фонарик для чайной свечи с узором «снежинка» (куб 40 мм)',
        'tag'   => 'PETG',
    ],
    [
        'img'   => 'https://media.printables.com/media/prints/7a1d3a85-1eef-4ddd-b1a4-d477f97a6333/images/14808503_0a1da578-e4c4-4254-8be8-2d1082cb3a65_a3bf39e9-0e41-4551-b4a1-e203d1a7b9aa/thumbs/inside/1600x1200/jpeg/img_1670.webp',
        'title' => 'Фонарь с руническим кристаллом',
        'tag'   => 'PETG',
    ],
    [
        'img'   => 'https://media.printables.com/media/prints/d9e60e83-e3d1-42c2-8341-921492ef320b/images/14797377_cb535d73-23f7-447a-910b-0a64e4f4ef75_22bdd709-dc19-495d-ae72-48df6cacf71d/thumbs/inside/1600x1200/jpg/img_1383.webp',
        'title' => 'Лампа с эффектом пламени',
        'tag'   => 'PLA',
    ],
    [
        'img'   => 'https://media.printables.com/media/prints/43501137-0c1b-4fd6-93bc-bf4b6f9e95c4/images/14796774_2e7ed549-e1da-4a78-8714-9d6e8f627112_6627c444-c473-4106-88fc-2a1add667d1b/thumbs/inside/1600x1200/png/winterspire-lantern-among-snowy-pines.webp',
        'title' => 'Зимний фонарь в готическом стиле',
        'tag'   => 'PLA',
    ],
    [
        'img'   => 'https://media.printables.com/media/prints/255b9790-13e6-4340-a7ae-98388cdfb8d8/images/14787895_8c7bcfca-73d9-4e6f-bf8e-973e8d950324_519a0af5-62e4-4177-b329-fd148f1c1a91/thumbs/inside/1600x1200/webp/d5989180a897beb6png.webp',
        'title' => 'Милый фонарик в виде снеговика',
        'tag'   => 'PLA',
    ],
    [
        'img'   => 'https://media.printables.com/media/prints/470a0514-a0d9-4cf3-8753-ef8524f46e0d/images/14773206_dc25891e-2232-4863-98f1-3b3cffb56651_fe9c0cf0-ed91-4b76-a068-895ddf5a7ea7/thumbs/inside/1600x1200/png/musch.webp',
        'title' => 'Сказочный фонарь «Грибное дерево» — фэнтезийный светодиодный светильник',
        'tag'   => 'Набор',
    ],
    [
        'img'   => 'https://media.printables.com/media/prints/5402d80c-cc04-4664-9853-5d6f29f905e8/images/14773132_000b4eb0-b2ad-425d-959a-56676c6d693c_2f630053-cf8e-4916-808a-03bcce1ceb03/thumbs/inside/1600x1200/png/meshy_ai_elven_shrine_lantern.webp',
        'title' => 'Фонарь «Эльфийское святилище» — фэнтезийный светодиодный фонарь',
        'tag'   => 'PETG',
    ],
    [
        'img'   => 'https://media.printables.com/media/prints/995d4470-c802-4085-8350-5bd94764f656/images/14766962_e4b4775e-062e-4c93-8815-56d81ced1df3_9282f9d8-2c1e-41e3-9853-065401c41a3f/thumbs/inside/1600x1200/png/lampe_dwarf.webp',
        'title' => 'KHAZAD — Фонарь Мории',
        'tag'   => 'Заказ',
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
        'badge' => '1 день',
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
        'badge' => 'от 2 дней',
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
