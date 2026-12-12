  <!-- ===== ЭКРАН 3: как это работает ===== -->
  <section class="page how" id="how">
    <div class="how__top">
      <span class="label">Порядок работы</span>
      <h2>От идеи до посылки — четыре шага</h2>
    </div>

    <div class="how__grid">
<?php foreach (STEPS as $step): ?>
      <div class="step">
        <div class="step__media">
          <div class="step__cube">
            <div class="step__face step__face--front">
              <img class="step__img" loading="lazy" src="<?= htmlspecialchars($step['img'], ENT_QUOTES, 'UTF-8') ?>" alt="<?= htmlspecialchars($step['title'], ENT_QUOTES, 'UTF-8') ?>">
              <span class="step__num"><?= htmlspecialchars($step['num'], ENT_QUOTES, 'UTF-8') ?></span>
            </div>
            <div class="step__face step__face--back">
              <img class="step__img" src="<?= htmlspecialchars($step['img'], ENT_QUOTES, 'UTF-8') ?>" alt="" aria-hidden="true">
            </div>
            <div class="step__face step__face--left"></div>
            <div class="step__face step__face--right"></div>


          </div>
        </div>
        <h3 class="step__title"><?= htmlspecialchars($step['title'], ENT_QUOTES, 'UTF-8') ?></h3>
        <p class="step__text"><?= htmlspecialchars($step['text'], ENT_QUOTES, 'UTF-8') ?></p>
        <span class="step__badge"><?= htmlspecialchars($step['badge'], ENT_QUOTES, 'UTF-8') ?></span>
      </div>
<?php endforeach; ?>
    </div>

    <a class="btn" href="<?= htmlspecialchars(TELEGRAM_URL, ENT_QUOTES, 'UTF-8') ?>" target="_blank" rel="noopener">Отправить эскиз в Telegram</a>
  </section>
