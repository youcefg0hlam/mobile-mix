/* ============================================================
   Admin page logic — add / delete custom products in localStorage.
   Supports phones and accessories.
   ============================================================ */

(function () {
  'use strict';

  const MM = window.MM;
  const backend = window.MMBackend || null;
  let lang = MM.getLang();

  const $ = (id) => document.getElementById(id);
  const t = (key) => (MM.i18n[lang] && MM.i18n[lang][key]) || key;
  const pick = (value) => (typeof value === 'string' ? value : (value && (value[lang] || value.en)) || '');

  const MAX_PHOTOS = 6;
  const MAX_PHOTO_BYTES = 12 * 1024 * 1024;
  const MAX_PHOTO_EDGE = 900;
  const JPEG_QUALITY = 0.74;
  let pendingPhotos = [];
  let photoJobs = 0;

  function photoCountText(count) {
    return (count === 1 ? t('photosCountOne') : t('photosCount')).replace('{n}', MM.number(count));
  }

  function lines(value) {
    return value.split('\n').map((s) => s.trim()).filter(Boolean);
  }

  function typeLabel(type) {
    return t(type === 'accessory' ? 'typeAccessory' : 'typePhone');
  }

  /* Photos are resized in the browser before they reach localStorage, so a
     product can carry several images without filling the storage quota. */
  function processPhoto(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('read'));
      reader.onload = () => {
        const image = new Image();
        image.onerror = () => reject(new Error('decode'));
        image.onload = () => {
          try {
            const longestEdge = Math.max(image.naturalWidth, image.naturalHeight);
            const scale = longestEdge > MAX_PHOTO_EDGE ? MAX_PHOTO_EDGE / longestEdge : 1;
            const width = Math.max(1, Math.round(image.naturalWidth * scale));
            const height = Math.max(1, Math.round(image.naturalHeight * scale));
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, width, height);
            ctx.drawImage(image, 0, 0, width, height);
            let data = canvas.toDataURL('image/jpeg', JPEG_QUALITY);
            if (data.length > 450 * 1024) data = canvas.toDataURL('image/jpeg', 0.58);
            resolve({ data: data, name: file.name });
          } catch (error) {
            reject(error);
          }
        };
        image.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function renderPhotoPreview() {
    const preview = $('photoPreview');
    preview.innerHTML = pendingPhotos.map((photo, index) => {
      const alt = MM.esc(t('productPhotoAlt').replace('{name}', photo.name));
      const label = MM.esc(t('removePhoto') + ': ' + photo.name);
      return '<figure class="photo-thumb">' +
        '<img src="' + MM.esc(photo.data) + '" alt="' + alt + '" />' +
        '<button type="button" data-remove-photo="' + index + '" aria-label="' + label + '">×</button>' +
        '</figure>';
    }).join('');
    $('photoCount').textContent = pendingPhotos.length ? photoCountText(pendingPhotos.length) : '';
  }

  function clearPhotos() {
    pendingPhotos = [];
    $('pPhotos').value = '';
    renderPhotoPreview();
  }

  function handlePhotoSelection(event) {
    const files = Array.from(event.target.files || []);
    event.target.value = '';
    if (!files.length) return;

    const remaining = MAX_PHOTOS - pendingPhotos.length;
    if (files.length > remaining) MM.toast(t('photosLimit').replace('{n}', MAX_PHOTOS));

    const accepted = files.slice(0, Math.max(0, remaining)).filter((file) => {
      if (file.type && !file.type.startsWith('image/')) return false;
      if (file.size > MAX_PHOTO_BYTES) {
        MM.toast(t('photoTooLarge'));
        return false;
      }
      return true;
    });
    if (!accepted.length) return;

    const submit = $('phoneForm').querySelector('[type="submit"]');
    photoJobs += 1;
    submit.disabled = true;
    Promise.all(accepted.map((file) => processPhoto(file).catch(() => null))).then((results) => {
      pendingPhotos = pendingPhotos.concat(results.filter(Boolean));
      renderPhotoPreview();
      photoJobs -= 1;
      if (photoJobs === 0) submit.disabled = false;
    });
  }

  function renderList() {
    const list = MM.getCustomProducts();
    const container = $('customList');

    if (!list.length) {
      container.innerHTML = '<p class="empty-state">' + MM.esc(t('emptyList')) + '</p>';
      return;
    }

    container.innerHTML = list.map((p) => {
      const type = MM.productType(p);
      const isPhone = type === 'phone';
      const badge = isPhone ? (p.condition === 'new' ? t('badgeNew') : t('badgeUsed')) : typeLabel(type);
      const detail = isPhone
        ? MM.esc(p.storage) + 'GB · ' + MM.esc(badge) +
          (p.condition === 'used' ? ' · ' + MM.esc(t('battery')) + ' ' + MM.esc(p.battery || 0) + '%' : '')
        : MM.esc(badge) + (p.brand ? ' · ' + MM.esc(p.brand) : '');
      return '<article class="admin-item">' +
        '<div class="admin-item-main">' +
          '<strong>' + MM.esc(pick(p.name)) + '</strong>' +
          '<span class="badge badge--' + MM.esc(isPhone ? p.condition : type) + '">' + MM.esc(badge) + '</span>' +
          (p.aiAssisted ? '<span class="ai-badge">' + MM.esc(t('aiFilledBadge')) + '</span>' : '') +
        '</div>' +
        '<p>' + MM.esc(MM.formatDA(p.price)) + ' · ' + detail +
          (p.photos && p.photos.length ? ' · ' + MM.esc(photoCountText(p.photos.length)) : '') + '</p>' +
        '<button class="btn btn-small danger" type="button" data-delete="' + MM.esc(p.id) + '">' + MM.esc(t('delete')) + '</button>' +
        '</article>';
    }).join('');
  }

  /* Brand suggestions come from brands-algeria.json (or brands.js fallback). */
  function brandsFor(type) {
    const sections = MM.brands || {};
    if (type === 'accessory') return sections.accessory || [];
    return (sections.new || []).concat(sections.used || []).filter((brand, index, all) => all.indexOf(brand) === index);
  }

  function renderBrandOptions() {
    const list = brandsFor($('pType').value);
    $('brandOptions').innerHTML = list.map((brand) => '<option value="' + MM.esc(brand) + '"></option>').join('');
    $('brandHint').textContent = list.length ? t('popularBrands') + ': ' + list.slice(0, 10).join(' · ') : '';
  }

  /* Phone-only fields are hidden for accessories so the admin form
     matches the product type being added. */
  function applyProductType(type) {
    const isPhone = type !== 'accessory';
    document.querySelectorAll('[data-phone-only]').forEach((el) => { el.hidden = !isPhone; });
    renderBrandOptions();
  }

  function renderStats() {
    const stats = MM.getAIStats();
    const aiProducts = MM.getProducts().filter((p) => p.aiAssisted).length;
    const cards = [
      [stats.assists, t('assistsStat')],
      [stats.misses, t('missesStat')],
      [stats.comparisons, t('comparisonsStat')],
      [aiProducts, t('aiPhonesStat')],
      [stats.savedWithAI, t('savedStat')]
    ];

    $('statsGrid').innerHTML = cards.map((card) =>
      '<div class="stat-card"><strong>' + MM.number(card[0]) + '</strong><span>' + MM.esc(card[1]) + '</span></div>'
    ).join('');

    const models = Object.keys(stats.assistsByModel || {})
      .sort((x, y) => stats.assistsByModel[y] - stats.assistsByModel[x])
      .slice(0, 5);

    $('topModels').textContent = models.length
      ? t('topModels') + ': ' + models.map((m) => m + ' × ' + stats.assistsByModel[m]).join(' · ')
      : t('noStats');

    $('lastAssist').textContent = stats.lastAssist
      ? t('lastAssist') + ': ' + new Date(stats.lastAssist).toLocaleString('en-US', { hour12: false })
      : '';
  }

  function applyLanguage() {
    MM.applyStatic(lang);
    const button = $('langToggle');
    button.textContent = lang === 'en' ? 'عربي' : 'English';
    button.setAttribute('aria-label', lang === 'en' ? 'Switch to Arabic' : 'Switch to English');
    applyProductType($('pType').value);
    renderPhotoPreview();
    renderList();
    renderStats();
  }

  $('langToggle').addEventListener('click', () => {
    lang = lang === 'en' ? 'ar' : 'en';
    MM.setLang(lang);
    applyLanguage();
    window.dispatchEvent(new Event('mm:language-changed'));
  });

  $('phoneForm').addEventListener('submit', async (event) => {
    event.preventDefault();

    const type = $('pType').value;
    const isPhone = type !== 'accessory';
    const nameEn = $('pNameEn').value.trim();
    const nameAr = $('pNameAr').value.trim();
    const brand = $('pBrand').value.trim();
    const price = Number($('pPrice').value);
    const condition = isPhone ? $('pCondition').value : '';

    if (!nameEn || !nameAr || !price || price <= 0) {
      MM.toast(t('requiredToast'));
      return;
    }

    const specsEn = lines($('pSpecsEn').value);
    const specsAr = lines($('pSpecsAr').value);
    const specs = specsEn.map((spec, index) => ({
      en: spec,
      ar: specsAr[index] || spec
    }));

    const noteEn = $('pNoteEn').value.trim() || t('noteDefault');
    const noteAr = $('pNoteAr').value.trim() || t('noteDefault');

    const form = event.currentTarget;
    const usedAI = form.dataset.aiAssisted === '1';
    const aiModel = form.dataset.aiModel || '';
    const submit = form.querySelector('[type="submit"]');

    submit.disabled = true;
    try {
      await MM.addProduct({
        id: 'p_' + Date.now(),
        type: type,
        brand: brand,
        condition: condition,
        storage: isPhone ? Number($('pStorage').value) : 0,
        price: price,
        battery: isPhone && condition === 'used' ? Number($('pBattery').value) || 0 : 0,
        warranty: Number($('pWarranty').value) || 0,
        color: isPhone ? ($('pColor').value || '#a9c0dd') : '#c9d7f0',
        name: { en: nameEn, ar: nameAr },
        note: { en: noteEn, ar: noteAr },
        specs: specs,
        photos: pendingPhotos.map((photo) => photo.data),
        aiAssisted: usedAI,
        aiModel: aiModel
      });

      if (usedAI) MM.trackAI('savedWithAI', { model: aiModel });
      delete form.dataset.aiAssisted;
      delete form.dataset.aiModel;

      clearPhotos();
      form.reset();
      applyProductType('phone');
      renderList();
      MM.toast(t('savedToast'));
    } catch (error) {
      console.error('MM add product failed', error);
      MM.toast(t('saveFailed') || 'Could not save the product.');
    } finally {
      submit.disabled = false;
    }
  });

  $('phoneForm').addEventListener('reset', () => {
    clearPhotos();
    window.setTimeout(() => applyProductType($('pType').value || 'phone'), 0);
  });

  $('pType').addEventListener('change', (event) => applyProductType(event.target.value));
  $('pPhotos').addEventListener('change', handlePhotoSelection);
  $('photoPreview').addEventListener('click', (event) => {
    const button = event.target.closest('[data-remove-photo]');
    if (!button) return;
    pendingPhotos.splice(Number(button.dataset.removePhoto), 1);
    renderPhotoPreview();
  });

  $('customList').addEventListener('click', async (event) => {
    const button = event.target.closest('[data-delete]');
    if (!button) return;
    button.disabled = true;
    try {
      await MM.deleteProduct(button.dataset.delete);
      renderList();
      MM.toast(t('deletedToast'));
    } catch (error) {
      console.error('MM delete product failed', error);
      MM.toast(t('deleteFailed') || 'Could not delete the product.');
    } finally {
      button.disabled = false;
    }
  });

  $('resetStatsBtn').addEventListener('click', () => {
    MM.resetAIStats();
    MM.toast(t('statsResetToast'));
  });

  window.addEventListener('mm:catalogue-changed', () => {
    renderList();
    renderStats();
  });
  window.addEventListener('mm:ai-stats-changed', renderStats);
  window.addEventListener('mm:brands-changed', renderBrandOptions);
  window.addEventListener('mm:language-changed', () => {
    if (lang !== MM.getLang()) {
      lang = MM.getLang();
      applyLanguage();
    }
  });

  MM.applyProductType = applyProductType;

  async function unlockAdmin() {
    $('loginGate').hidden = true;
    $('adminArea').hidden = false;
    $('signOutBtn').hidden = !backend || !backend.enabled;
    applyLanguage();
    if (MM.refreshProducts) await MM.refreshProducts();
  }

  function lockAdmin(message) {
    $('adminArea').hidden = true;
    $('loginGate').hidden = false;
    $('loginStatus').textContent = message || '';
  }

  async function checkAuth() {
    if (!backend || !backend.enabled) {
      $('loginStatus').textContent = t('localModeNote');
      await unlockAdmin();
      return;
    }
    if (await backend.isAdmin()) await unlockAdmin();
    else lockAdmin('');
  }

  $('loginForm').addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!backend || !backend.enabled) {
      $('loginStatus').textContent = t('loginUnavailable');
      return;
    }
    const button = $('loginSubmit');
    button.disabled = true;
    button.textContent = t('signingIn');
    $('loginStatus').textContent = '';
    try {
      await backend.signIn($('adminEmail').value.trim(), $('adminPassword').value);
      if (await backend.isAdmin()) await unlockAdmin();
      else {
        await backend.signOut();
        lockAdmin(t('accessDenied'));
      }
    } catch (error) {
      console.error('MM admin sign in failed', error);
      lockAdmin(t('loginError'));
    } finally {
      button.disabled = false;
      button.textContent = t('signIn');
      $('adminPassword').value = '';
    }
  });

  $('signOutBtn').addEventListener('click', async () => {
    if (!backend || !backend.enabled) return;
    await backend.signOut().catch(() => {});
    lockAdmin('');
  });

  if (backend && backend.onAuthStateChange) {
    backend.onAuthStateChange(() => { checkAuth(); });
  }

  checkAuth();
})();
