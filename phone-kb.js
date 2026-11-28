/* ============================================================
   Local product knowledge base — no API, no key, works offline.
   Fuzzy-matches phones and accessories and suggests general specs.
   The type-aware match keeps each section separate.
   ============================================================ */

(function () {
  'use strict';

  const NOTE = {
    en: 'Official distributor warranty',
    ar: 'ضمان الموزع الرسمي'
  };
  const NOTE_ACCESSORY = {
    en: 'Tested before shipping',
    ar: 'مفحوص قبل الشحن'
  };

  function brandFromKey(key) {
    const k = key.toLowerCase();
    if (k.indexOf('iphone') === 0 || k.indexOf('i phone') === 0) return 'iPhone';
    if (k.indexOf('galaxy') !== -1 || k.indexOf('s2') === 0 || k.indexOf('s3') === 0 || k.indexOf('z flip') !== -1 || k.indexOf('a5') === 0 || k.indexOf('a3') === 0) return 'Samsung Galaxy';
    if (k.indexOf('pixel') !== -1) return 'Google Pixel';
    if (k.indexOf('redmi') !== -1 || k.indexOf('poco') !== -1 || k.indexOf('xiaomi') !== -1 || k.indexOf('mi ') === 0) return 'Xiaomi';
    if (k.indexOf('oppo') !== -1 || k.indexOf('reno') !== -1 || k.indexOf('find x') !== -1 || k.indexOf('a78') !== -1) return 'OPPO';
    if (k.indexOf('vivo') !== -1 || k.indexOf('x9') === 0 || k.indexOf('x8') === 0 || k.indexOf('v2') === 0 || k.indexOf('y7') === 0) return 'Vivo';
    if (k.indexOf('honor') !== -1 || k.indexOf('magic') !== -1 || k.indexOf('x9b') !== -1) return 'Honor';
    if (k.indexOf('huawei') !== -1 || k.indexOf('p60') !== -1 || k.indexOf('mate ') !== -1 || k.indexOf('p50') !== -1 || k.indexOf('nova') !== -1) return 'Huawei';
    if (k.indexOf('oneplus') !== -1 || k.indexOf('nord') !== -1) return 'OnePlus';
    return '';
  }

  function entry(keys, storage, en, ar, type, brand, nameAr, note) {
    const kind = type || 'phone';
    return {
      keys: keys,
      storage: storage,
      specs: { en: en, ar: ar },
      note: note || (kind === 'accessory' ? NOTE_ACCESSORY : NOTE),
      type: kind,
      brand: brand || brandFromKey(keys[0]),
      nameAr: nameAr || ''
    };
  }

  const catalogue = [
    /* ---------------- iPhone ---------------- */
    entry(['iphone 16 pro', 'iphone 16 pro max'], [256, 512, 1024],
      ['6.3" Super Retina XDR ProMotion display', 'A18 Pro chip', '48MP main camera'],
      ['شاشة 6.3 بوصة Super Retina XDR ProMotion', 'معالج A18 Pro', 'كاميرا رئيسية 48 ميجابكسل']),
    entry(['iphone 16'], [128, 256, 512],
      ['6.1" Super Retina XDR display', 'A18 chip', '48MP main camera'],
      ['شاشة 6.1 بوصة Super Retina XDR', 'معالج A18', 'كاميرا رئيسية 48 ميجابكسل']),
    entry(['iphone 15 pro', 'iphone 15 pro max'], [256, 512, 1024],
      ['6.1" Super Retina XDR ProMotion display', 'A17 Pro chip', '48MP main camera'],
      ['شاشة 6.1 بوصة Super Retina XDR ProMotion', 'معالج A17 Pro', 'كاميرا رئيسية 48 ميجابكسل']),
    entry(['iphone 15'], [128, 256, 512],
      ['6.1" Super Retina XDR display', 'A16 chip', '48MP main camera'],
      ['شاشة 6.1 بوصة Super Retina XDR', 'معالج A16', 'كاميرا رئيسية 48 ميجابكسل']),
    entry(['iphone 14'], [128, 256, 512],
      ['6.1" Super Retina XDR display', 'A15 chip', '12MP dual camera'],
      ['شاشة 6.1 بوصة Super Retina XDR', 'معالج A15', 'كاميرا مزدوجة 12 ميجابكسل']),
    entry(['iphone 13'], [128, 256, 512],
      ['6.1" Super Retina XDR display', 'A15 chip', '12MP dual camera'],
      ['شاشة 6.1 بوصة Super Retina XDR', 'معالج A15', 'كاميرا مزدوجة 12 ميجابكسل']),
    entry(['iphone 12'], [64, 128, 256],
      ['6.1" OLED Super Retina display', 'A14 chip', '12MP dual camera'],
      ['شاشة OLED 6.1 بوصة Super Retina', 'معالج A14', 'كاميرا مزدوجة 12 ميجابكسل']),
    entry(['iphone 11'], [64, 128, 256],
      ['6.1" Liquid Retina display', 'A13 chip', '12MP dual camera'],
      ['شاشة Liquid Retina 6.1 بوصة', 'معالج A13', 'كاميرا مزدوجة 12 ميجابكسل']),

    /* ---------------- Galaxy ---------------- */
    entry(['galaxy s24 ultra', 's24 ultra'], [256, 512, 1024],
      ['6.8" AMOLED 120Hz display', 'Snapdragon 8 Gen 3 for Galaxy', '200MP camera with S Pen'],
      ['شاشة AMOLED 6.8 بوصة 120Hz', 'معالج Snapdragon 8 Gen 3', 'كاميرا 200 ميجابكسل مع قلم S Pen']),
    entry(['galaxy s24', 's24'], [256, 512],
      ['6.2" AMOLED 120Hz display', 'Snapdragon 8 Gen 3', '200MP main camera'],
      ['شاشة AMOLED 6.2 بوصة 120Hz', 'معالج Snapdragon 8 Gen 3', 'كاميرا رئيسية 200 ميجابكسل']),
    entry(['galaxy s23 ultra', 's23 ultra'], [256, 512, 1024],
      ['6.8" AMOLED 120Hz display', 'Snapdragon 8 Gen 2', '200MP camera with S Pen'],
      ['شاشة AMOLED 6.8 بوصة 120Hz', 'معالج Snapdragon 8 Gen 2', 'كاميرا 200 ميجابكسل مع قلم S Pen']),
    entry(['galaxy s23', 's23'], [128, 256],
      ['6.1" AMOLED 120Hz display', 'Snapdragon 8 Gen 2', '50MP main camera'],
      ['شاشة AMOLED 6.1 بوصة 120Hz', 'معالج Snapdragon 8 Gen 2', 'كاميرا رئيسية 50 ميجابكسل']),
    entry(['galaxy z flip 4', 'z flip 4'], [128, 256],
      ['6.7" foldable AMOLED display', 'Snapdragon 8+ Gen 1', '12MP dual camera'],
      ['شاشة AMOLED قابلة للطي 6.7 بوصة', 'معالج Snapdragon 8+ Gen 1', 'كاميرا مزدوجة 12 ميجابكسل']),
    entry(['galaxy a54', 'a54'], [128, 256],
      ['6.4" AMOLED 120Hz display', 'Exynos 1380 chip', '50MP main camera'],
      ['شاشة AMOLED 6.4 بوصة 120Hz', 'معالج Exynos 1380', 'كاميرا رئيسية 50 ميجابكسل']),
    entry(['galaxy a34', 'a34'], [128, 256],
      ['6.5" AMOLED 120Hz display', 'Dimensity 1080 chip', '48MP main camera'],
      ['شاشة AMOLED 6.5 بوصة 120Hz', 'معالج Dimensity 1080', 'كاميرا رئيسية 48 ميجابكسل']),

    /* ---------------- Pixel ---------------- */
    entry(['pixel 9'], [128, 256],
      ['6.3" OLED 120Hz display', 'Tensor G4 chip', '50MP main camera'],
      ['شاشة OLED 6.3 بوصة 120Hz', 'معالج Tensor G4', 'كاميرا رئيسية 50 ميجابكسل']),
    entry(['pixel 8 pro'], [128, 256, 512],
      ['6.7" OLED 120Hz display', 'Tensor G3 chip', '50MP main camera'],
      ['شاشة OLED 6.7 بوصة 120Hz', 'معالج Tensor G3', 'كاميرا رئيسية 50 ميجابكسل']),
    entry(['pixel 8'], [128, 256],
      ['6.2" OLED 120Hz display', 'Tensor G3 chip', '50MP main camera'],
      ['شاشة OLED 6.2 بوصة 120Hz', 'معالج Tensor G3', 'كاميرا رئيسية 50 ميجابكسل']),
    entry(['pixel 7 pro'], [128, 256, 512],
      ['6.7" OLED 120Hz display', 'Tensor G2 chip', '50MP main camera'],
      ['شاشة OLED 6.7 بوصة 120Hz', 'معالج Tensor G2', 'كاميرا رئيسية 50 ميجابكسل']),
    entry(['pixel 7'], [128, 256],
      ['6.3" OLED 90Hz display', 'Tensor G2 chip', '50MP main camera'],
      ['شاشة OLED 6.3 بوصة 90Hz', 'معالج Tensor G2', 'كاميرا رئيسية 50 ميجابكسل']),
    entry(['pixel 7a'], [128],
      ['6.1" OLED 90Hz display', 'Tensor G2 chip', '64MP main camera'],
      ['شاشة OLED 6.1 بوصة 90Hz', 'معالج Tensor G2', 'كاميرا رئيسية 64 ميجابكسل']),

    /* ---------------- Xiaomi ---------------- */
    entry(['xiaomi 14 pro', 'mi 14 pro'], [256, 512],
      ['6.73" AMOLED 120Hz display', 'Snapdragon 8 Gen 3', 'Leica 50MP camera'],
      ['شاشة AMOLED 6.73 بوصة 120Hz', 'معالج Snapdragon 8 Gen 3', 'كاميرا Leica 50 ميجابكسل']),
    entry(['xiaomi 14', 'mi 14'], [256, 512],
      ['6.36" AMOLED 120Hz display', 'Snapdragon 8 Gen 3', 'Leica 50MP camera'],
      ['شاشة AMOLED 6.36 بوصة 120Hz', 'معالج Snapdragon 8 Gen 3', 'كاميرا Leica 50 ميجابكسل']),
    entry(['xiaomi 13', 'mi 13'], [128, 256, 512],
      ['6.36" AMOLED 120Hz display', 'Snapdragon 8 Gen 2', 'Leica 50MP camera'],
      ['شاشة AMOLED 6.36 بوصة 120Hz', 'معالج Snapdragon 8 Gen 2', 'كاميرا Leica 50 ميجابكسل']),
    entry(['redmi note 13 pro'], [128, 256, 512],
      ['6.67" AMOLED 120Hz display', 'Snapdragon 7s Gen 2', '200MP main camera'],
      ['شاشة AMOLED 6.67 بوصة 120Hz', 'معالج Snapdragon 7s Gen 2', 'كاميرا رئيسية 200 ميجابكسل']),
    entry(['redmi note 12'], [64, 128, 256],
      ['6.67" AMOLED 120Hz display', 'Snapdragon 685 chip', '50MP main camera'],
      ['شاشة AMOLED 6.67 بوصة 120Hz', 'معالج Snapdragon 685', 'كاميرا رئيسية 50 ميجابكسل']),
    entry(['poco x5 pro'], [128, 256],
      ['6.67" AMOLED 120Hz display', 'Snapdragon 778G chip', '108MP main camera'],
      ['شاشة AMOLED 6.67 بوصة 120Hz', 'معالج Snapdragon 778G', 'كاميرا رئيسية 108 ميجابكسل']),

    /* ---------------- OPPO ---------------- */
    entry(['oppo find x6 pro', 'find x6 pro'], [256, 512],
      ['6.82" AMOLED 120Hz display', 'Snapdragon 8 Gen 2', '50MP main camera'],
      ['شاشة AMOLED 6.82 بوصة 120Hz', 'معالج Snapdragon 8 Gen 2', 'كاميرا رئيسية 50 ميجابكسل']),
    entry(['oppo find x5 pro', 'find x5 pro'], [128, 256],
      ['6.7" AMOLED 120Hz display', 'Snapdragon 8 Gen 1', '50MP main camera'],
      ['شاشة AMOLED 6.7 بوصة 120Hz', 'معالج Snapdragon 8 Gen 1', 'كاميرا رئيسية 50 ميجابكسل']),
    entry(['oppo reno 10 pro', 'reno 10 pro'], [256],
      ['6.7" AMOLED 120Hz display', 'Snapdragon 778G chip', '50MP main camera'],
      ['شاشة AMOLED 6.7 بوصة 120Hz', 'معالج Snapdragon 778G', 'كاميرا رئيسية 50 ميجابكسل']),
    entry(['oppo reno 8', 'reno 8'], [128, 256],
      ['6.4" AMOLED 90Hz display', 'Dimensity 1300 chip', '50MP main camera'],
      ['شاشة AMOLED 6.4 بوصة 90Hz', 'معالج Dimensity 1300', 'كاميرا رئيسية 50 ميجابكسل']),
    entry(['oppo a78', 'a78'], [128],
      ['6.56" LCD 90Hz display', 'Dimensity 700 chip', '50MP main camera'],
      ['شاشة LCD 6.56 بوصة 90Hz', 'معالج Dimensity 700', 'كاميرا رئيسية 50 ميجابكسل']),

    /* ---------------- Vivo ---------------- */
    entry(['vivo x90 pro', 'x90 pro'], [256],
      ['6.78" AMOLED 120Hz display', 'Dimensity 9200 chip', '50MP main camera'],
      ['شاشة AMOLED 6.78 بوصة 120Hz', 'معالج Dimensity 9200', 'كاميرا رئيسية 50 ميجابكسل']),
    entry(['vivo x80 pro', 'x80 pro'], [256, 512],
      ['6.78" AMOLED 120Hz display', 'Snapdragon 8 Gen 1', '50MP main camera'],
      ['شاشة AMOLED 6.78 بوصة 120Hz', 'معالج Snapdragon 8 Gen 1', 'كاميرا رئيسية 50 ميجابكسل']),
    entry(['vivo v27 pro', 'v27 pro'], [128, 256],
      ['6.78" AMOLED 120Hz display', 'Dimensity 8200 chip', '50MP main camera'],
      ['شاشة AMOLED 6.78 بوصة 120Hz', 'معالج Dimensity 8200', 'كاميرا رئيسية 50 ميجابكسل']),
    entry(['vivo v25', 'v25'], [128, 256],
      ['6.44" AMOLED 90Hz display', 'Dimensity 930 chip', '64MP main camera'],
      ['شاشة AMOLED 6.44 بوصة 90Hz', 'معالج Dimensity 930', 'كاميرا رئيسية 64 ميجابكسل']),
    entry(['vivo y72', 'y72'], [128],
      ['6.58" LCD 90Hz display', 'Dimensity 700 chip', '64MP main camera'],
      ['شاشة LCD 6.58 بوصة 90Hz', 'معالج Dimensity 700', 'كاميرا رئيسية 64 ميجابكسل']),

    /* ---------------- Honor ---------------- */
    entry(['honor magic5 pro', 'magic5 pro'], [256, 512],
      ['6.81" OLED 120Hz display', 'Snapdragon 8 Gen 2', '50MP main camera'],
      ['شاشة OLED 6.81 بوصة 120Hz', 'معالج Snapdragon 8 Gen 2', 'كاميرا رئيسية 50 ميجابكسل']),
    entry(['honor magic4 pro', 'magic4 pro'], [256, 512],
      ['6.81" OLED 120Hz display', 'Snapdragon 8 Gen 1', '50MP main camera'],
      ['شاشة OLED 6.81 بوصة 120Hz', 'معالج Snapdragon 8 Gen 1', 'كاميرا رئيسية 50 ميجابكسل']),
    entry(['honor 70 pro'], [256],
      ['6.78" OLED 120Hz display', 'Dimensity 8000 chip', '54MP main camera'],
      ['شاشة OLED 6.78 بوصة 120Hz', 'معالج Dimensity 8000', 'كاميرا رئيسية 54 ميجابكسل']),
    entry(['honor x9b', 'x9b'], [128, 256],
      ['6.78" AMOLED 120Hz display', 'Snapdragon 6 Gen 1', '108MP main camera'],
      ['شاشة AMOLED 6.78 بوصة 120Hz', 'معالج Snapdragon 6 Gen 1', 'كاميرا رئيسية 108 ميجابكسل']),
    entry(['honor 50'], [128, 256],
      ['6.57" OLED 120Hz display', 'Snapdragon 778G chip', '108MP main camera'],
      ['شاشة OLED 6.57 بوصة 120Hz', 'معالج Snapdragon 778G', 'كاميرا رئيسية 108 ميجابكسل']),

    /* ---------------- Huawei ---------------- */
    entry(['huawei p60 pro', 'p60 pro'], [256, 512],
      ['6.67" OLED 120Hz display', 'Snapdragon 8+ Gen 1', '48MP main camera'],
      ['شاشة OLED 6.67 بوصة 120Hz', 'معالج Snapdragon 8+ Gen 1', 'كاميرا رئيسية 48 ميجابكسل']),
    entry(['huawei mate 60 pro', 'mate 60 pro'], [256, 512, 1024],
      ['6.82" OLED 120Hz display', 'Kirin 9000S chip', '50MP main camera'],
      ['شاشة OLED 6.82 بوصة 120Hz', 'معالج Kirin 9000S', 'كاميرا رئيسية 50 ميجابكسل']),
    entry(['huawei p50 pro', 'p50 pro'], [128, 256, 512],
      ['6.6" OLED 120Hz display', 'Snapdragon 888 chip', '50MP main camera'],
      ['شاشة OLED 6.6 بوصة 120Hz', 'معالج Snapdragon 888', 'كاميرا رئيسية 50 ميجابكسل']),
    entry(['huawei nova 11 pro', 'nova 11 pro'], [256],
      ['6.78" OLED 120Hz display', 'Snapdragon 778G chip', '50MP main camera'],
      ['شاشة OLED 6.78 بوصة 120Hz', 'معالج Snapdragon 778G', 'كاميرا رئيسية 50 ميجابكسل']),

    /* ---------------- OnePlus ---------------- */
    entry(['oneplus 12', 'one plus 12'], [256, 512],
      ['6.82" AMOLED 120Hz display', 'Snapdragon 8 Gen 3', '50MP main camera'],
      ['شاشة AMOLED 6.82 بوصة 120Hz', 'معالج Snapdragon 8 Gen 3', 'كاميرا رئيسية 50 ميجابكسل']),
    entry(['oneplus 11', 'one plus 11'], [128, 256],
      ['6.7" AMOLED 120Hz display', 'Snapdragon 8 Gen 2', '50MP main camera'],
      ['شاشة AMOLED 6.7 بوصة 120Hz', 'معالج Snapdragon 8 Gen 2', 'كاميرا رئيسية 50 ميجابكسل']),
    entry(['oneplus 10 pro', 'one plus 10 pro'], [128, 256],
      ['6.7" AMOLED 120Hz display', 'Snapdragon 8 Gen 1', '50MP main camera'],
      ['شاشة AMOLED 6.7 بوصة 120Hz', 'معالج Snapdragon 8 Gen 1', 'كاميرا رئيسية 50 ميجابكسل']),
    entry(['oneplus nord 3', 'nord 3'], [128, 256],
      ['6.74" AMOLED 120Hz display', 'Dimensity 9000 chip', '50MP main camera'],
      ['شاشة AMOLED 6.74 بوصة 120Hz', 'معالج Dimensity 9000', 'كاميرا رئيسية 50 ميجابكسل'])
  ];

  /* Accessories — mirrors brands-algeria.json (top 10 in Algeria). */
  const accessoryCatalogue = [
    entry(['anker 20w charger', 'anker charger', 'anker', 'أنكر'], 0,
      ['20W USB-C fast charger', 'GaN compact design', 'Cable ready'],
      ['شاحن سريع USB-C 20 واط', 'تصميم GaN مدمج', 'جاهز للكابل'],
      'accessory', 'Anker', 'شاحن أنكر السريع'),
    entry(['baseus 65w charger', 'baseus charger', 'baseus', 'بيسوس'], 0,
      ['65W multi-port GaN charger', 'USB-C + USB-A', 'Works with phones and laptops'],
      ['شاحن GaN متعدد المنافذ 65 واط', 'USB-C و USB-A', 'يعمل مع الهواتف والحواسيب'],
      'accessory', 'Baseus', 'شاحن بيسوس 65 واط'),
    entry(['ugreen usb c cable', 'ugreen cable', 'ugreen', 'يوغرين'], 0,
      ['Braided USB-C cable', '1.5m length', 'Fast-charge support'],
      ['كابل USB-C مضفر', 'الطول 1.5 متر', 'يدعم الشحن السريع'],
      'accessory', 'UGREEN', 'كابل يوغرين USB-C'),
    entry(['samsung 25w charger', 'samsung charger'], 0,
      ['25W super fast charging', 'USB-C adapter', 'Genuine accessory'],
      ['شحن فائق السرعة 25 واط', 'محول USB-C', 'إكسسوار أصلي'],
      'accessory', 'Samsung', 'شاحن سامسونج 25 واط'),
    entry(['apple 20w charger', 'apple charger'], 0,
      ['20W USB-C power adapter', 'Compact travel size', 'iPhone compatible'],
      ['محول طاقة USB-C 20 واط', 'حجم مناسب للسفر', 'متوافق مع آيفون'],
      'accessory', 'Apple', 'شاحن آبل 20 واط'),
    entry(['xiaomi 33w charger', 'xiaomi charger'], 0,
      ['33W turbo charging', 'USB-C output', 'Original Xiaomi accessory'],
      ['شحن توربو 33 واط', 'مخرج USB-C', 'إكسسوار شاومي أصلي'],
      'accessory', 'Xiaomi', 'شاحن شاومي 33 واط'),
    entry(['jbl earbuds', 'jbl tune', 'jbl', 'جي بي إل'], 0,
      ['Wireless in-ear earbuds', 'Up to 24h playback', 'Tested before shipping'],
      ['سماعات لاسلكية داخل الأذن', 'حتى 24 ساعة تشغيل', 'مختبرة قبل الشحن'],
      'accessory', 'JBL', 'سماعات جي بي إل'),
    entry(['sony earbuds', 'sony wireless audio', 'sony', 'سوني'], 0,
      ['Wireless earbuds', 'Clear call microphone', 'Compact charging case'],
      ['سماعات لاسلكية', 'مايكروفون مكالمات واضح', 'علبة شحن مدمجة'],
      'accessory', 'Sony', 'سماعات سوني اللاسلكية'),
    entry(['spigen case', 'spigen phone case', 'spigen', 'سبايجن'], 0,
      ['Shock-absorbing phone case', 'Raised camera edge', 'Slim fit'],
      ['حافظة هاتف ماصة للصدمات', 'حافة مرتفعة للكاميرا', 'تصميم نحيف'],
      'accessory', 'Spigen', 'حافظة سبايجن'),
    entry(['otterbox case', 'otterbox defender', 'otterbox', 'أوتر بوكس'], 0,
      ['Heavy-duty protective case', 'Drop-tested shell', 'Port covers'],
      ['حافظة حماية شديدة التحمل', 'هيكل مختبر للسقوط', 'أغطية للمنافذ'],
      'accessory', 'OtterBox', 'حافظة أوتر بوكس'),
    entry(['original charger', 'charger', 'شاحن'], 0,
      ['Genuine fast charger', 'Cable included', 'Tested before shipping'],
      ['شاحن سريع أصلي', 'الكابل مرفق', 'مفحوص قبل الشحن'],
      'accessory', '', 'شاحن أصلي'),
    entry(['cables and cases', 'cable', 'case', 'كابل', 'حافظة'], 0,
      ['Durable cable or protective case', 'Daily-use quality check', 'Multiple colours'],
      ['كابل متين أو حافظة واقية', 'فحص جودة للاستخدام اليومي', 'ألوان متعددة'],
      'accessory', '', 'كابلات وحافظات')
  ];

  function normalize(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/[\u0660-\u0669]/g, (d) => '0123456789'[d.charCodeAt(0) - 0x0660])
      .replace(/آيفون|ايفون|أيفون|\bi\s*phone\b/g, 'iphone')
      .replace(/سامسونج/g, 'samsung')
      .replace(/جالاكسي|galaxy/g, 'galaxy')
      .replace(/شاومي/g, 'xiaomi')
      .replace(/أوبو|oppo/g, 'oppo')
      .replace(/فيفو|vivo/g, 'vivo')
      .replace(/أونور|honor/g, 'honor')
      .replace(/هواوي/g, 'huawei')
      .replace(/ون بلس|one\s*plus/g, 'oneplus')
      .replace(/بيكسل|بكسل/g, 'pixel')
      .replace(/أنكر|انكر|انكور/g, 'anker')
      .replace(/بيسوس|بي\s*أسوس/g, 'baseus')
      .replace(/يوغرين|يوجرين/g, 'ugreen')
      .replace(/جي\s*بي\s*إل|جي\s*بي\s*ال/g, 'jbl')
      .replace(/سوني/g, 'sony')
      .replace(/سبايجن/g, 'spigen')
      .replace(/أوتر\s*بوكس|اوتر\s*بوكس/g, 'otterbox')
      .replace(/آبل|ابل|أبل/g, 'apple')
      .replace(/شاحن|شحن/g, 'charger')
      .replace(/كابلات|كابل/g, 'cable')
      .replace(/حافظات|حافظة/g, 'case')
      .replace(/سماعات|سماعة/g, 'earbuds')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  const pools = {
    phone: catalogue,
    accessory: accessoryCatalogue
  };

  function scoreItem(q, item) {
    const queryWords = q.split(' ');
    let score = 0;
    item.keys.forEach((key) => {
      const k = normalize(key);
      if (q === k) score = 100;
      else if (q.indexOf(k) !== -1) score = Math.max(score, 85 - Math.min(20, q.length - k.length));
      else if (k.indexOf(q) !== -1 && q.length >= 4) score = Math.max(score, 55);

      // Word overlap keeps "شاحن أنكر" with the Anker entry instead of a generic charger.
      const keyWords = k.split(' ');
      const overlap = keyWords.filter((word) => queryWords.indexOf(word) !== -1).length;
      if (overlap >= 2) score = Math.max(score, 60 + overlap * 10 + keyWords.length * 2);
    });
    return Math.min(100, score);
  }

  function brandFromQuery(q) {
    const sections = window.MM && window.MM.brands;
    if (!sections) return '';
    const all = [].concat(sections.new || [], sections.used || [], sections.accessory || []);
    for (let i = 0; i < all.length; i += 1) {
      const normalized = normalize(all[i]);
      if (normalized && (q === normalized || q.indexOf(normalized + ' ') === 0)) return all[i];
    }
    return '';
  }

  /* match(query, type) — type is optional. When omitted, all sections are
     searched so AI Assist can detect that a query is an accessory. */
  function match(query, type) {
    const q = normalize(query);
    if (!q) return null;

    const selected = type && pools[type] ? [type] : Object.keys(pools);
    let best = null;
    let bestScore = 0;

    selected.forEach((key) => {
      pools[key].forEach((item) => {
        const score = scoreItem(q, item);
        if (score > bestScore) {
          bestScore = score;
          best = item;
        }
      });
    });

    if (!best || bestScore < 55) return null;

    const isPhone = best.type === 'phone';
    const found = q.match(/(?:^|\s)(1\s*tb|1024|64|128|256|512)(?:\s*(?:gb|tb|g|t))?(?=\s|$)/);
    const parsed = found
      ? (/tb/i.test(found[1]) ? 1024 : Number(found[1].replace(/\s/g, '')))
      : null;

    // The admin form only offers 128 / 256 / 512 GB — clamp 1TB suggestions to 512.
    const supported = [128, 256, 512];
    const first = isPhone ? (best.storage.find((s) => supported.indexOf(s) !== -1) || supported[0]) : 0;
    const storage = !isPhone ? 0 : parsed && best.storage.indexOf(parsed) !== -1
      ? (supported.indexOf(parsed) !== -1 ? parsed : supported[supported.length - 1])
      : first;

    return {
      item: best,
      storage: storage,
      score: bestScore,
      type: best.type,
      brand: best.brand || brandFromQuery(q)
    };
  }

  window.MM.kb = {
    brands: ['iPhone', 'Galaxy', 'Pixel', 'Xiaomi', 'OPPO', 'Vivo', 'Honor', 'Huawei', 'OnePlus'],
    types: ['phone', 'accessory'],
    sections: function () { return (window.MM && window.MM.brands) || null; },
    count: catalogue.length + accessoryCatalogue.length,
    normalize: normalize,
    match: match
  };
})();
