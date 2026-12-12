  <!-- ===== ЭКРАН 2: работы, горизонтальная лента ===== -->
  <section class="page works" id="works">
    <div class="works__top">
      <div class="works__head">
        <span class="label">Портфолио</span>
        <h2>Работы, которые уже нашли хозяев</h2>
        <a class="works__all" href="#">Смотреть все работы на Ozon &rarr;</a>
      </div>
    </div>

    <div class="works__stage">
      <div class="works__track" id="track">
<?php foreach (WORKS as $work): ?>
        <a class="card" href="#">
          <img class="card__img" loading="lazy" src="<?= htmlspecialchars($work['img'], ENT_QUOTES, 'UTF-8') ?>" alt="<?= htmlspecialchars($work['title'], ENT_QUOTES, 'UTF-8') ?>">
          <div class="card__body">
            <span class="card__title"><?= htmlspecialchars($work['title'], ENT_QUOTES, 'UTF-8') ?></span>
            <span class="card__tag"><?= htmlspecialchars($work['tag'], ENT_QUOTES, 'UTF-8') ?></span>
          </div>
        </a>
<?php endforeach; ?>
      </div>
      <button class="arrow arrow--prev" id="prevBtn" aria-label="Назад">&larr;</button>
      <button class="arrow arrow--next" id="nextBtn" aria-label="Вперёд">&rarr;</button>
    </div>

    <div class="works__progress"><span id="progressBar"></span></div>
    <div class="hint">листайте вниз</div>
  </section>
