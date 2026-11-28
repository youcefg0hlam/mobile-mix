/* ============================================================
   Local AI Assist — fills the admin form from phone-kb.js.
   Recognises phones and accessories; never writes to the catalogue.
   Admin reviews, then saves. Comparison lives in compare.js.
   ============================================================ */

(function () {
  'use strict';

  const MM = window.MM;
  let lang = MM.getLang();

  const $ = (id) => document.getElementById(id);
  const t = (key) => (MM.i18n[lang] && MM.i18n[lang][key]) || key;

  function setStatus(message, kind) {
    const el = $('aiStatus');
    if (!el) return;
    el.textContent = message;
    el.dataset.kind = kind || '';
  }

  function arabicName(query) {
    return String(query || '')
      .replace(/\biphone\b|\bi\s*phone\b/i, 'آيفون')
      .replace(/\bsamsung\b/i, 'سامسونج')
      .replace(/\bgalaxy\b/i, 'جالاكسي')
      .replace(/\bpixel\b/i, 'بيكسل')
      .replace(/\bxiaomi\b/i, 'شاومي')
      .replace(/\bredmi\b/i, 'ريد مي')
      .replace(/\bpoco\b/i, 'بوكو')
      .replace(/\boppo\b/i, 'أوبو')
      .replace(/\bvivo\b/i, 'فيفو')
      .replace(/\bhonor\b/i, 'أونور')
      .replace(/\bhuawei\b/i, 'هواوي')
      .replace(/\bone\s*plus\b|\boneplus\b/i, 'ون بلس')
      .replace(/\banker\b/i, 'أنكر')
      .replace(/\bbaseus\b/i, 'بيسوس')
      .replace(/\bugreen\b/i, 'يوغرين')
      .replace(/\bjbl\b/i, 'جي بي إل')
      .replace(/\bsony\b/i, 'سوني')
      .replace(/\bspigen\b/i, 'سبايجن')
      .replace(/\botterbox\b/i, 'أوتر بوكس')
      .replace(/\bapple\b/i, 'آبل');
  }

  function fillForm() {
    const nameInput = $('pNameEn');
    if (!nameInput) return;

    const query = nameInput.value.trim();
    if (!query) {
      setStatus(t('aiNotFound'), 'warn');
      MM.trackAI('miss');
      return;
    }

    setStatus(t('aiFilling'), 'busy');

    const currentType = $('pType') ? $('pType').value : 'phone';
    let result = MM.kb && MM.kb.match(query, currentType);
    let switched = false;
    if (!result) {
      const anyType = MM.kb && MM.kb.match(query);
      if (anyType && anyType.type !== currentType) {
        result = anyType;
        switched = true;
      }
    }

    if (!result) {
      setStatus(t('aiNotFound'), 'warn');
      MM.trackAI('miss');
      return;
    }

    if (switched && $('pType')) {
      $('pType').value = result.type;
      if (MM.applyProductType) MM.applyProductType(result.type);
    }

    const model = result.item.keys[0];
    const form = $('phoneForm');
    if (form) {
      form.dataset.aiAssisted = '1';
      form.dataset.aiModel = model;
    }
    MM.trackAI('assist', { model: model });

    const filled = [];
    if (switched) filled.push(t('productType'));

    if (!$('pNameAr').value.trim()) {
      $('pNameAr').value = result.item.nameAr || arabicName(query);
      filled.push(t('nameAr'));
    }

    if ($('pBrand') && !$('pBrand').value.trim() && result.brand) {
      $('pBrand').value = result.brand;
      filled.push(t('brand'));
    }

    const isPhone = result.type === 'phone';
    const storageOption = isPhone && $('pStorage')
      ? [...$('pStorage').options].find((o) => Number(o.value) === result.storage)
      : null;
    if (storageOption) {
      $('pStorage').value = storageOption.value;
      filled.push(t('storageLabel'));
    }

    if (!$('pSpecsEn').value.trim()) {
      $('pSpecsEn').value = result.item.specs.en.join('\n');
      filled.push(t('specs'));
    }
    if (!$('pSpecsAr').value.trim()) {
      $('pSpecsAr').value = result.item.specs.ar.join('\n');
    }

    if (!$('pNoteEn').value.trim()) {
      $('pNoteEn').value = result.item.note.en;
      filled.push(t('noteLabel'));
    }
    if (!$('pNoteAr').value.trim()) {
      $('pNoteAr').value = result.item.note.ar;
    }

    const found = t('aiFound').replace('{name}', query);
    const detail = filled.length
      ? t('aiFilledFields').replace('{fields}', filled.join(', '))
      : t('aiNothing');
    setStatus(found + ' · ' + detail, 'ok');
  }

  if ($('aiFillBtn')) $('aiFillBtn').addEventListener('click', fillForm);

  window.addEventListener('mm:language-changed', () => {
    lang = MM.getLang();
    if ($('aiStatus')) setStatus(t('aiBrands'), '');
  });

  if ($('aiStatus')) setStatus(t('aiBrands'), '');
})();
