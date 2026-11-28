/* ============================================================
   Storefront logic — bilingual UI, ±5,000 DA price filter, cart.
   Shows phones plus admin-added accessories.
   Uses window.MM from data.js.
   ============================================================ */

(function () {
  'use strict';

  const MM = window.MM;
  const state = {
    lang: MM.getLang(),
    condition: 'all',
    storage: 'all',
    target: null,
    cart: 0
  };

  const $ = (id) => document.getElementById(id);
  const t = (key) => (MM.i18n[state.lang] && MM.i18n[state.lang][key]) || key;
  const pick = (value) => (typeof value === 'string' ? value : (value && (value[state.lang] || value.en)) || '');

  function isPhone(p) {
    return MM.productType(p) === 'phone';
  }

  function typeLabel(p) {
    const type = MM.productType(p);
    return t(type === 'accessory' ? 'typeAccessory' : 'typePhone');
  }

  function artHTML(p, extraClass) {
    if (isPhone(p)) {
      return '<div class="phone-art" style="--phone-color:' + MM.esc(p.color || '#a9c0dd') + '"><div class="phone-screen"></div></div>';
    }
    return '<div class="extra-art ' + extraClass + '" style="--phone-color:' + MM.esc(p.color || '#c9d7f0') + '" aria-hidden="true">' +
      '<span>🔌</span></div>';
  }

  function photoList(p) {
    return Array.isArray(p.photos) ? p.photos.filter((src) => typeof src === 'string' && src) : [];
  }

  function mediaContentHTML(p, context) {
    const photos = photoList(p);
    if (!photos.length) return artHTML(p, context === 'modal' ? 'extra-art--modal' : 'extra-art--card');

    const alt = MM.esc(t('productPhotoAlt').replace('{name}', pick(p.name)));
    if (context !== 'modal') {
      const label = photos.length === 1 ? t('photosCountOne') : t('photosCount').replace('{n}', MM.number(photos.length));
      const badge = photos.length > 1
        ? '<span class="photo-count">' + MM.esc(label) + '</span>'
        : '';
      return '<img class="product-photo" src="' + MM.esc(photos[0]) + '" alt="' + alt + '" />' + badge;
    }

    const thumbs = photos.length > 1
      ? '<div class="gallery-thumbs">' + photos.map((src, index) =>
          '<button class="gallery-thumb' + (index === 0 ? ' is-active' : '') + '" type="button" ' +
          'data-gallery-index="' + index + '" aria-label="' + MM.esc(t('viewPhotos') + ' ' + (index + 1)) + '">' +
          '<img src="' + MM.esc(src) + '" alt="" /></button>'
        ).join('') + '</div>'
      : '';
    const arrows = photos.length > 1
      ? '<button class="gallery-nav gallery-prev" type="button" data-gallery-step="-1" aria-label="' + MM.esc(t('prevPhoto')) + '">‹</button>' +
        '<button class="gallery-nav gallery-next" type="button" data-gallery-step="1" aria-label="' + MM.esc(t('nextPhoto')) + '">›</button>'
      : '';
    const position = photos.length > 1
      ? '<span class="gallery-position">1 / ' + MM.number(photos.length) + '</span>'
      : '';

    return '<div class="gallery">' +
      '<img class="gallery-main" src="' + MM.esc(photos[0]) + '" alt="' + alt + '" />' +
      position + arrows + thumbs +
      '</div>';
  }

  function passes(p) {
    if (state.condition !== 'all' && p.condition !== state.condition) return false;
    if (state.storage !== 'all' && p.storage !== Number(state.storage)) return false;
    if (state.target !== null && Math.abs(p.price - state.target) > 5000) return false;
    return true;
  }

  function cardHTML(p) {
    const phone = isPhone(p);
    const badge = phone ? (p.condition === 'new' ? t('badgeNew') : t('badgeUsed')) : typeLabel(p);
    const badgeType = phone ? p.condition : MM.productType(p);

    const extra = phone
      ? (p.condition === 'new'
          ? '<p class="card-note">' + MM.esc(pick(p.note) || t('noteDefault')) + '</p>'
          : '<ul class="mini-specs">' +
              '<li><span>' + MM.esc(t('battery')) + '</span><strong>' + MM.esc(p.battery || 0) + '%</strong></li>' +
              '<li><span>' + MM.esc(t('warranty')) + '</span><strong>' + MM.esc(p.warranty || 0) + ' ' + MM.esc(t('months')) + '</strong></li>' +
            '</ul>')
      : '<p class="card-note">' + MM.esc(p.brand ? p.brand + ' · ' : '') + MM.esc(pick(p.note) || t('noteDefault')) + '</p>';

    const specs = (p.specs || []).map((s) => '<li>' + MM.esc(pick(s)) + '</li>').join('');

    return '<article class="product-card' + (phone ? '' : ' product-card--extra') + '" data-detail="' + MM.esc(p.id) + '" tabindex="0" role="button" aria-label="' + MM.esc(t('viewDetails') + ': ' + pick(p.name)) + '">' +
      '<div class="product-media">' +
        '<span class="badge badge--' + MM.esc(badgeType) + '">' + MM.esc(badge) + '</span>' +
        (p.aiAssisted ? '<span class="ai-badge">' + MM.esc(t('aiFilledBadge')) + '</span>' : '') +
        mediaContentHTML(p, 'card') +
      '</div>' +
      '<div class="product-body">' +
        '<h3>' + MM.esc(pick(p.name)) + '</h3>' +
        '<ul class="spec-list">' + specs + '</ul>' +
        '<span class="details-hint">' + MM.esc(t('viewDetails')) + ' ↗</span>' +
        extra +
        '<div class="card-foot">' +
          '<strong class="price">' + MM.esc(MM.formatDA(p.price)) + '</strong>' +
          '<button class="btn btn-small add-btn" type="button" data-add="' + MM.esc(p.id) + '">' + MM.esc(t('addToCart')) + '</button>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  /* ---------- Animated details overlay ---------- */
  let lastFocused = null;
  let modalProductId = null;
  let galleryPhotos = [];
  let galleryIndex = 0;

  function renderGalleryImage() {
    const content = $('modalContent');
    const main = content.querySelector('.gallery-main');
    if (!main || !galleryPhotos.length) return;
    main.src = galleryPhotos[galleryIndex];
    const position = content.querySelector('.gallery-position');
    if (position) position.textContent = MM.number(galleryIndex + 1) + ' / ' + MM.number(galleryPhotos.length);
    content.querySelectorAll('.gallery-thumb').forEach((thumb, index) => {
      thumb.classList.toggle('is-active', index === galleryIndex);
    });
  }

  function shiftGallery(step) {
    if (galleryPhotos.length < 2) return;
    galleryIndex = (galleryIndex + step + galleryPhotos.length) % galleryPhotos.length;
    renderGalleryImage();
  }

  function modalHTML(p) {
    const phone = isPhone(p);
    const badge = phone ? (p.condition === 'new' ? t('badgeNew') : t('badgeUsed')) : typeLabel(p);
    const badgeType = phone ? p.condition : MM.productType(p);
    const specs = (p.specs || []).map((s) => '<li>' + MM.esc(pick(s)) + '</li>').join('') ||
      '<li>' + MM.esc(t('notProvided')) + '</li>';

    const facts = [[t('productType'), typeLabel(p)]];
    if (p.brand) facts.push([t('brand'), p.brand]);
    if (phone && p.storage) facts.push([t('storage'), p.storage + 'GB']);
    if (phone && p.condition === 'used') {
      facts.push([t('battery'), (p.battery || 0) + '%']);
    }
    if (p.warranty) {
      facts.push([t('warranty'), p.warranty + ' ' + t('months')]);
    }

    return '<div class="modal-media' + (photoList(p).length ? ' modal-media--photo' : '') + '">' +
        '<span class="badge badge--' + MM.esc(badgeType) + '">' + MM.esc(badge) + '</span>' +
        (p.aiAssisted ? '<span class="ai-badge">' + MM.esc(t('aiFilledBadge')) + '</span>' : '') +
        mediaContentHTML(p, 'modal') +
      '</div>' +
      '<div class="modal-body">' +
        '<h2 id="modalTitle">' + MM.esc(pick(p.name)) + '</h2>' +
        '<strong class="price">' + MM.esc(MM.formatDA(p.price)) + '</strong>' +
        '<ul class="modal-facts">' + facts.map((row) =>
          '<li><span>' + MM.esc(row[0]) + '</span><strong>' + MM.esc(row[1]) + '</strong></li>'
        ).join('') + '</ul>' +
        '<h3>' + MM.esc(t('specs')) + '</h3>' +
        '<ul class="spec-list">' + specs + '</ul>' +
        '<p class="card-note">' + MM.esc(pick(p.note) || t('noteDefault')) + '</p>' +
        '<div class="modal-actions">' +
          '<button class="btn btn-small btn-primary" type="button" data-modal-compare="' + MM.esc(p.id) + '">' + MM.esc(t('compareThis')) + '</button>' +
          '<button class="btn btn-small add-btn" type="button" data-add="' + MM.esc(p.id) + '">' + MM.esc(t('addToCart')) + '</button>' +
        '</div>' +
      '</div>';
  }

  function paintModal() {
    const product = MM.getProducts().find((p) => String(p.id) === String(modalProductId));
    if (product) {
      galleryPhotos = photoList(product);
      galleryIndex = 0;
      $('modalContent').innerHTML = modalHTML(product);
    }
  }

  function openModal(id) {
    const product = MM.getProducts().find((p) => String(p.id) === String(id));
    if (!product) return;
    lastFocused = document.activeElement;
    modalProductId = String(id);
    paintModal();
    $('phoneModal').hidden = false;
    document.body.classList.add('modal-open');
    $('phoneModal').querySelector('.modal-close').focus();
  }

  function closeModal() {
    $('phoneModal').hidden = true;
    document.body.classList.remove('modal-open');
    modalProductId = null;
    galleryPhotos = [];
    galleryIndex = 0;
    if (lastFocused && lastFocused.focus) lastFocused.focus();
    lastFocused = null;
  }

  function render() {
    const all = MM.getProducts();
    const news = all.filter((p) => isPhone(p) && p.condition === 'new' && passes(p));
    const used = all.filter((p) => isPhone(p) && p.condition === 'used' && passes(p));
    const extras = all.filter((p) => !isPhone(p));

    $('newGrid').innerHTML = news.map(cardHTML).join('');
    $('usedGrid').innerHTML = used.map(cardHTML).join('');
    $('accessoriesGrid').innerHTML = extras.map(cardHTML).join('');
    $('newEmpty').hidden = news.length !== 0;
    $('usedEmpty').hidden = used.length !== 0;
    $('accessoriesEmpty').hidden = extras.length !== 0;
    $('accessoriesEmpty').textContent = t('noAccessories');

    $('new').hidden = state.condition === 'used';
    $('used').hidden = state.condition === 'new';

    const hint = $('rangeHint');
    if (state.target === null) {
      hint.textContent = t('rangeAll');
    } else {
      hint.textContent = t('rangeSet')
        .replace('{min}', MM.formatDA(state.target - 5000))
        .replace('{max}', MM.formatDA(state.target + 5000));
    }
  }

  function applyLanguage(notify) {
    state.lang = MM.getLang();
    MM.applyStatic(state.lang);
    const button = $('langToggle');
    button.textContent = state.lang === 'en' ? 'عربي' : 'English';
    button.setAttribute('aria-label', state.lang === 'en' ? 'Switch to Arabic' : 'Switch to English');
    $('phoneModal').querySelector('.modal-close').setAttribute('aria-label', t('close'));
    render();
    if (modalProductId) paintModal();
    if (notify !== false) window.dispatchEvent(new Event('mm:language-changed'));
  }

  /* ---------- Events ---------- */
  $('langToggle').addEventListener('click', () => {
    state.lang = state.lang === 'en' ? 'ar' : 'en';
    MM.setLang(state.lang);
    applyLanguage();
  });

  document.querySelectorAll('#conditionChips .chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('#conditionChips .chip').forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      state.condition = chip.dataset.value;
      render();
    });
  });

  $('storageFilter').addEventListener('change', (event) => {
    state.storage = event.target.value;
    render();
  });

  $('targetPrice').addEventListener('input', (event) => {
    const raw = event.target.value.trim();
    const value = Number(raw);
    state.target = raw === '' || !Number.isFinite(value) || value < 0 ? null : value;
    render();
  });

  $('menuBtn').addEventListener('click', (event) => {
    const open = $('mainNav').classList.toggle('is-open');
    event.currentTarget.setAttribute('aria-expanded', String(open));
  });

  document.addEventListener('click', (event) => {
    const galleryStep = event.target.closest('[data-gallery-step]');
    if (galleryStep) {
      shiftGallery(Number(galleryStep.dataset.galleryStep));
      return;
    }

    const galleryThumb = event.target.closest('[data-gallery-index]');
    if (galleryThumb) {
      galleryIndex = Number(galleryThumb.dataset.galleryIndex);
      renderGalleryImage();
      return;
    }

    const addButton = event.target.closest('[data-add]');
    if (addButton) {
      state.cart += 1;
      $('cartCount').textContent = String(state.cart);
      MM.toast(t('addedToast'));
      return;
    }

    if (event.target.closest('[data-modal-close]')) {
      closeModal();
      return;
    }

    const compareButton = event.target.closest('[data-modal-compare]');
    if (compareButton) {
      const id = compareButton.dataset.modalCompare;
      closeModal();
      if (MM.compare && MM.compare.select(id, 'a')) {
        $('compare').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    const card = event.target.closest('[data-detail]');
    if (card) openModal(card.dataset.detail);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !$('phoneModal').hidden) {
      closeModal();
      return;
    }
    if (!$('phoneModal').hidden && galleryPhotos.length > 1 &&
        (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault();
      const direction = document.documentElement.dir === 'rtl' ? -1 : 1;
      shiftGallery(event.key === 'ArrowRight' ? direction : -direction);
      return;
    }
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const card = event.target.closest && event.target.closest('[data-detail]');
    if (card) {
      event.preventDefault();
      openModal(card.dataset.detail);
    }
  });

  window.addEventListener('mm:catalogue-changed', render);
  window.addEventListener('mm:language-changed', () => {
    if (state.lang !== MM.getLang()) applyLanguage(false);
  });

  applyLanguage();
})();
