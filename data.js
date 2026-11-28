/* ============================================================
   Shared data + helpers for the storefront and the admin page.
   Loaded before app.js / admin.js as a classic script.
   ============================================================ */

(function () {
  'use strict';

  const i18n = {
    en: {
      pageTitle: 'Mobile Mix — New & Used Phones',
      pageDesc: 'Bilingual phone store: new and used phones with clear prices in Algerian dinar.',
      announce: 'Free technical inspection + clear warranty on every used phone',
      brandName: 'Mobile Mix',
      brandTag: 'New · Used · Accessories',
      navNew: 'New',
      navUsed: 'Used',
      navAccessories: 'Accessories',
      navCompare: 'Compare',
      cart: 'Cart',
      heroPill: 'A smarter way to buy phones',
      heroTitle: 'New phones. Honest deals. One clear choice.',
      heroText: 'Browse new arrivals and carefully checked used phones — each with a clear condition, battery health and warranty, priced in Algerian dinar.',
      heroBtnNew: 'Shop new phones',
      heroBtnUsed: 'See used phones',
      heroStat1: '1,200+',
      heroStat1Label: 'phones checked',
      heroStat2: '92%',
      heroStat2Label: 'avg. battery health',
      heroStat3: '6 months',
      heroStat3Label: 'warranty on used',
      heroBadge: 'Battery tested',
      filterTitle: 'Find your phone',
      filterSub: 'Add a target price and we show phones within 5,000 DA above or below it.',
      condition: 'Condition',
      fAll: 'All',
      fNew: 'New',
      fUsed: 'Used',
      storage: 'Storage',
      targetPrice: 'Target price (DA)',
      targetPricePh: 'e.g. 70000',
      rangeAll: 'Enter a target price to narrow the results (±5,000 DA)',
      rangeSet: 'Showing phones from {min} to {max}',
      noResults: 'No phones match these filters.',
      newTitle: 'New',
      usedTitle: 'Used',
      viewUsed: 'See used phones',
      badgeNew: 'New',
      badgeUsed: 'Used',
      battery: 'Battery',
      warranty: 'Warranty',
      months: 'months',
      noteDefault: 'Seller warranty',
      addToCart: 'Add to cart',
      addedToast: 'Added to cart',
      accEyebrow: 'Complete your setup',
      accTitle: 'Accessories',
      accText: 'Original chargers, cables, cases and audio — tested before shipping.',
      acc1Title: 'Original chargers',
      acc1Desc: 'Fast, genuine and cable-ready.',
      acc2Title: 'Cables & cases',
      acc2Desc: 'Protect your phone.',
      acc3Title: 'Wireless audio',
      acc3Desc: 'Earbuds tested before shipping.',
      compareEyebrow: 'Clear differences',
      compareTitle: 'New vs used',
      colItem: 'Item',
      colNew: 'New phone',
      colUsed: 'Used phone',
      rowBadge: 'Badge',
      rowBadgeNew: 'New',
      rowBadgeUsed: 'Used',
      rowExtra: 'Extra info',
      rowExtraNew: 'Official warranty',
      rowExtraUsed: 'Battery health + full inspection',
      rowPrice: 'Price',
      rowPriceNew: 'Higher, fixed',
      rowPriceUsed: 'Lower, more flexible',
      trustEyebrow: 'Why customers trust us',
      trustTitle: 'Confidence built in',
      trust1Title: 'Technical inspection',
      trust1Desc: 'Every device is tested before listing.',
      trust2Title: 'Clear warranty',
      trust2Desc: 'Warranty period shown on each product card.',
      trust3Title: 'Reliable delivery',
      trust3Desc: 'Carefully packed and tracked.',
      trust4Title: 'Direct contact',
      trust4Desc: 'Chat with us before you decide.',
      ctaTitle: 'Still deciding between new and used?',
      ctaText: 'Message us and we will help you compare battery health, condition and price.',
      ctaBtn: 'Contact us',
      footerText: 'Mobile Mix — new and used phones with clear condition labels.',
      footerRights: 'All rights reserved.',
      adminLink: 'Admin',

      adminPageTitle: 'Admin — Mobile Mix',
      adminTitle: 'Product manager',
      adminSubtitle: 'Add phones and accessories to the shared catalogue with their full details.',
      backToStore: 'Back to store',
      adminNote: 'Changes are saved to the shared database and appear for every visitor.',
      localModeNote: 'Local demo mode — products are saved in this browser only.',
      adminLoginTitle: 'Admin sign in',
      adminLoginText: 'Sign in with your Mobile Mix admin account to manage the catalogue.',
      emailLabel: 'Email',
      passwordLabel: 'Password',
      signIn: 'Sign in',
      signingIn: 'Signing in…',
      signOut: 'Sign out',
      loginError: 'Sign in failed. Check your email and password.',
      accessDenied: 'This account is not an admin. Ask the owner to enable admin access.',
      loginUnavailable: 'Admin access needs Supabase. Fill in config.js first.',
      formTitle: 'Add a product',
      productType: 'Product type',
      typePhone: 'Phone',
      typeAccessory: 'Accessory',
      brand: 'Brand',
      popularBrands: 'Popular brands in Algeria',
      nameEn: 'Name (English)',
      nameAr: 'Name (Arabic)',
      conditionNew: 'New',
      conditionUsed: 'Used',
      storageLabel: 'Storage',
      priceDA: 'Price (DA)',
      batteryHealth: 'Battery health (%) — used only',
      warrantyMonths: 'Warranty (months)',
      color: 'Phone color',
      specsEn: 'Specs (English, one per line)',
      specsAr: 'Specs (Arabic, one per line)',
      noteEn: 'Note (English)',
      noteAr: 'Note (Arabic)',
      addPhone: 'Add product',
      resetForm: 'Clear form',
      listTitle: 'Catalogue',
      emptyList: 'No custom products yet.',
      delete: 'Delete',
      savedToast: 'Phone added',
      saveFailed: 'Could not save the product.',
      deletedToast: 'Phone removed',
      deleteFailed: 'Could not delete the product.',
      requiredToast: 'Fill the name and price first.',
      adminHintSpecs: 'One specification per line.',
      customBadge: 'Custom',
      aiAssist: 'AI Assist',
      aiBrands: 'Knows phones and accessories from the top Algerian brands in brands-algeria.json.',
      aiFilling: 'Looking up...',
      aiFound: 'Found {name}. General specs filled — review before saving.',
      aiNotFound: 'No local match. Try "iPhone 13", "Anker charger" or "UGREEN cable".',
      aiFilledFields: 'Filled: {fields}',
      aiNothing: 'Nothing needed filling.',
      compareToolTitle: 'Compare two products',
      compareToolSub: 'Uses saved details — typed by admin or filled by AI Assist.',
      phoneA: 'Product A',
      phoneB: 'Product B',
      specs: 'Specs',
      noteLabel: 'Note',
      notProvided: 'Not provided',
      verdictTitle: 'Quick verdict',
      lowerPrice: 'lower price',
      betterBattery: 'better battery health',
      longerWarranty: 'longer warranty',
      moreStorage: 'more storage',
      samePhone: 'Pick two different phones.',
      sameSpecs: 'No clear advantage from the available data.',
      verdictLine: '{name}: {reasons}',
      aiVerdictTitle: 'AI verdict',
      compareClientSub: 'Pick any two products — the local AI compares them side by side.',
      betterChoice: 'Better choice',
      verdictExplain: 'The AI weighs price (40) and, when both products have them, storage (20), battery (20) and warranty (20), then rounds each product to a score out of 100. Missing factors are skipped and the rest are re-weighted. This is a quick guide, not a guarantee.',
      viewDetails: 'View details',
      compareThis: 'Add to comparison',
      close: 'Close',
      vs: 'vs',
      aiPerformance: 'AI performance',
      statsTitle: 'How the AI is doing',
      statsSub: 'Live counters shared with the customer store in this browser.',
      assistsStat: 'Successful fills',
      missesStat: 'No match',
      comparisonsStat: 'Comparisons run',
      aiPhonesStat: 'AI-filled products',
      savedStat: 'AI-assisted saves',
      topModels: 'Most filled models',
      lastAssist: 'Last assist',
      noStats: 'No AI activity yet — try AI Assist or compare two products.',
      resetStats: 'Reset stats',
      statsResetToast: 'AI stats cleared',
      aiFilledBadge: 'AI-filled',
      noAccessories: 'No accessories yet.',
      productPhotos: 'Product photos',
      photosHint: 'Add up to 6 images. They are resized and saved in this browser.',
      noPhotosYet: 'No photos selected — the card will use the default artwork.',
      photosCount: '{n} photos',
      photosCountOne: '1 photo',
      photosLimit: 'Maximum {n} photos',
      photoTooLarge: 'Image too large — please use a smaller file.',
      removePhoto: 'Remove photo',
      productPhotoAlt: 'Photo of {name}',
      viewPhotos: 'View photos',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo'
    },

    ar: {
      pageTitle: 'موبايل ميكس — هواتف جديدة ومستعملة',
      pageDesc: 'متجر هواتف ثنائي اللغة: هواتف جديدة ومستعملة بأسعار واضحة بالدينار الجزائري.',
      announce: 'فحص تقني مجاني + ضمان واضح على كل هاتف مستعمل',
      brandName: 'موبايل ميكس',
      brandTag: 'جديد · مستعمل · إكسسوارات',
      navNew: 'الجديد',
      navUsed: 'المستعمل',
      navAccessories: 'الإكسسوارات',
      navCompare: 'مقارنة',
      cart: 'السلة',
      heroPill: 'طريقة أذكى لشراء الهاتف',
      heroTitle: 'هواتف جديدة، صفقات صادقة، واختيار واضح.',
      heroText: 'تصفح أحدث الهواتف والهواتف المستعملة المفحوصة بعناية — كل جهاز بحالة واضحة وصحة البطارية وضمان، بأسعار بالدينار الجزائري.',
      heroBtnNew: 'تسوق الجديد',
      heroBtnUsed: 'شاهد المستعمل',
      heroStat1: '1,200+',
      heroStat1Label: 'هاتف تم فحصه',
      heroStat2: '92%',
      heroStat2Label: 'متوسط صحة البطارية',
      heroStat3: '6 أشهر',
      heroStat3Label: 'ضمان على المستعمل',
      heroBadge: 'البطارية مفحوصة',
      filterTitle: 'اعثر على هاتفك',
      filterSub: 'أدخل سعراً مستهدفاً وسنعرض الهواتف بفارق 5,000 د.ج فوقه أو تحته.',
      condition: 'الحالة',
      fAll: 'الكل',
      fNew: 'جديد',
      fUsed: 'مستعمل',
      storage: 'السعة',
      targetPrice: 'السعر المستهدف (د.ج)',
      targetPricePh: 'مثال 70000',
      rangeAll: 'أدخل سعراً مستهدفاً لتضييق النتائج (±5,000 د.ج)',
      rangeSet: 'عرض هواتف من {min} إلى {max}',
      noResults: 'لا توجد هواتف مطابقة.',
      newTitle: 'جديد',
      usedTitle: 'مستعمل',
      viewUsed: 'شاهد المستعمل',
      badgeNew: 'جديد',
      badgeUsed: 'مستعمل',
      battery: 'صحة البطارية',
      warranty: 'الضمان',
      months: 'أشهر',
      noteDefault: 'ضمان البائع',
      addToCart: 'أضف للسلة',
      addedToast: 'تمت الإضافة للسلة',
      accEyebrow: 'أكمل جهازك',
      accTitle: 'الإكسسوارات',
      accText: 'شواحن أصلية، كابلات، حافظات وسماعات — مفحوصة قبل الشحن.',
      acc1Title: 'شواحن أصلية',
      acc1Desc: 'شحن سريع وأصلي مع كابل جاهز.',
      acc2Title: 'كابلات وحافظات',
      acc2Desc: 'احمِ هاتفك.',
      acc3Title: 'سماعات لاسلكية',
      acc3Desc: 'مختبرة قبل الشحن.',
      compareEyebrow: 'فروق واضحة',
      compareTitle: 'جديد مقابل مستعمل',
      colItem: 'العنصر',
      colNew: 'هاتف جديد',
      colUsed: 'هاتف مستعمل',
      rowBadge: 'الوسم',
      rowBadgeNew: 'جديد',
      rowBadgeUsed: 'مستعمل',
      rowExtra: 'معلومة إضافية',
      rowExtraNew: 'ضمان الموزع',
      rowExtraUsed: 'صحة البطارية + فحص كامل',
      rowPrice: 'السعر',
      rowPriceNew: 'أعلى وثابت',
      rowPriceUsed: 'أقل وأكثر مرونة',
      trustEyebrow: 'لماذا يثق بنا الزبائن',
      trustTitle: 'ثقة مدمجة في كل طلب',
      trust1Title: 'فحص تقني',
      trust1Desc: 'كل جهاز يُختبر قبل عرضه.',
      trust2Title: 'ضمان واضح',
      trust2Desc: 'مدة الضمان موضحة على كل بطاقة.',
      trust3Title: 'توصيل موثوق',
      trust3Desc: 'تغليف دقيق وتتبع الطلب.',
      trust4Title: 'تواصل مباشر',
      trust4Desc: 'تحدث معنا قبل أن تقرر.',
      ctaTitle: 'ما زلت تتردد بين الجديد والمستعمل؟',
      ctaText: 'راسلنا وسنساعدك في مقارنة البطارية والحالة والسعر.',
      ctaBtn: 'تواصل معنا',
      footerText: 'موبايل ميكس — هواتف جديدة ومستعملة بحالة واضحة.',
      footerRights: 'جميع الحقوق محفوظة.',
      adminLink: 'لوحة التحكم',

      adminPageTitle: 'لوحة التحكم — موبايل ميكس',
      adminTitle: 'إدارة المنتجات',
      adminSubtitle: 'أضف هواتف وإكسسوارات إلى الكتالوج المشترك بكل تفاصيلها.',
      backToStore: 'العودة للمتجر',
      adminNote: 'التغييرات تُحفظ في قاعدة البيانات المشتركة وتظهر لكل زائر.',
      localModeNote: 'وضع تجريبي محلي — تُحفظ المنتجات في هذا المتصفح فقط.',
      adminLoginTitle: 'تسجيل دخول الإدارة',
      adminLoginText: 'سجّل الدخول بحساب الإدارة الخاص بموبايل ميكس لإدارة الكتالوج.',
      emailLabel: 'البريد الإلكتروني',
      passwordLabel: 'كلمة المرور',
      signIn: 'تسجيل الدخول',
      signingIn: 'جارٍ تسجيل الدخول…',
      signOut: 'تسجيل الخروج',
      loginError: 'فشل تسجيل الدخول. تحقق من البريد الإلكتروني وكلمة المرور.',
      accessDenied: 'هذا الحساب ليس مسؤولاً. اطلب من المالك تفعيل صلاحية الإدارة.',
      loginUnavailable: 'تحتاج لوحة الإدارة إلى Supabase. املأ ملف config.js أولاً.',
      formTitle: 'إضافة منتج',
      productType: 'نوع المنتج',
      typePhone: 'هاتف',
      typeAccessory: 'إكسسوار',
      brand: 'العلامة التجارية',
      popularBrands: 'أشهر العلامات في الجزائر',
      nameEn: 'الاسم (إنجليزي)',
      nameAr: 'الاسم (عربي)',
      conditionNew: 'جديد',
      conditionUsed: 'مستعمل',
      storageLabel: 'السعة',
      priceDA: 'السعر (د.ج)',
      batteryHealth: 'صحة البطارية (%) — للمستعمل فقط',
      warrantyMonths: 'الضمان (أشهر)',
      color: 'لون الهاتف',
      specsEn: 'المواصفات (إنجليزي، سطر لكل مواصفة)',
      specsAr: 'المواصفات (عربي، سطر لكل مواصفة)',
      noteEn: 'ملاحظة (إنجليزي)',
      noteAr: 'ملاحظة (عربي)',
      addPhone: 'إضافة المنتج',
      resetForm: 'مسح النموذج',
      listTitle: 'الكتالوج',
      emptyList: 'لا توجد منتجات مضافة بعد.',
      delete: 'حذف',
      savedToast: 'تمت إضافة الهاتف',
      saveFailed: 'تعذر حفظ المنتج.',
      deletedToast: 'تم حذف الهاتف',
      deleteFailed: 'تعذر حذف المنتج.',
      requiredToast: 'أدخل الاسم والسعر أولاً.',
      adminHintSpecs: 'مواصفة واحدة في كل سطر.',
      customBadge: 'مضاف',
      aiAssist: 'مساعدة ذكية',
      aiBrands: 'يعرف الهواتف والإكسسوارات من أشهر العلامات في الجزائر داخل brands-algeria.json.',
      aiFilling: 'جارٍ البحث...',
      aiFound: 'تم العثور على {name}. تم تعبئة المواصفات العامة — راجعها قبل الحفظ.',
      aiNotFound: 'لا يوجد تطابق محلي. جرّب "آيفون 13" أو "شاحن أنكر" أو "كابل يوغرين".',
      aiFilledFields: 'تم تعبئة: {fields}',
      aiNothing: 'لا شيء يحتاج تعبئة.',
      compareToolTitle: 'قارن بين منتجين',
      compareToolSub: 'يستخدم البيانات المحفوظة — أدخلها المدير أو ملأها المساعد الذكي.',
      phoneA: 'المنتج الأول',
      phoneB: 'المنتج الثاني',
      specs: 'المواصفات',
      noteLabel: 'ملاحظة',
      notProvided: 'غير متوفر',
      verdictTitle: 'خلاصة سريعة',
      lowerPrice: 'سعر أقل',
      betterBattery: 'بطارية أفضل',
      longerWarranty: 'ضمان أطول',
      moreStorage: 'سعة أكبر',
      samePhone: 'اختر هاتفين مختلفين.',
      sameSpecs: 'لا يوجد تفوق واضح من البيانات المتاحة.',
      verdictLine: '{name}: {reasons}',
      aiVerdictTitle: 'خلاصة ذكية',
      compareClientSub: 'اختر أي منتجين — يقارن الذكاء المحلي بينهما جنباً إلى جنب.',
      betterChoice: 'الخيار الأفضل',
      verdictExplain: 'يُرجّح الذكاء السعر (40) وإذا توفرت لدى المنتجين السعة (20) والبطارية (20) والضمان (20)، ثم يمنح كل منتج درجة من 100. تُستبعد العوامل غير المتوفرة ويُعاد توزيع الأوزان. هذا دليل سريع وليس ضماناً.',
      viewDetails: 'عرض التفاصيل',
      compareThis: 'أضف للمقارنة',
      close: 'إغلاق',
      vs: 'مقابل',
      aiPerformance: 'أداء الذكاء الاصطناعي',
      statsTitle: 'كيف أداء الذكاء؟',
      statsSub: 'عدّادات مباشرة تُشارك مع متجر العملاء في هذا المتصفح.',
      assistsStat: 'تعبئات ناجحة',
      missesStat: 'بدون تطابق',
      comparisonsStat: 'مقارنات تمت',
      aiPhonesStat: 'منتجات معبأة بالذكاء',
      savedStat: 'حفظ بمساعدة الذكاء',
      topModels: 'أكثر الموديلات تعبئة',
      lastAssist: 'آخر تعبئة',
      noStats: 'لا يوجد نشاط للذكاء بعد — جرّب المساعدة الذكية أو قارن منتجين.',
      resetStats: 'تصفير العدّادات',
      statsResetToast: 'تم تصفير إحصائيات الذكاء',
      aiFilledBadge: 'معبأ بالذكاء',
      noAccessories: 'لا توجد إكسسوارات بعد.',
      productPhotos: 'صور المنتج',
      photosHint: 'أضف حتى 6 صور. يتم تصغيرها وحفظها في هذا المتصفح.',
      noPhotosYet: 'لم تُختر صور — ستستخدم البطاقة الرسم الافتراضي.',
      photosCount: '{n} صور',
      photosCountOne: 'صورة واحدة',
      photosLimit: 'الحد الأقصى {n} صور',
      photoTooLarge: 'الصورة كبيرة جداً — استخدم ملفاً أصغر.',
      removePhoto: 'إزالة الصورة',
      productPhotoAlt: 'صورة لـ {name}',
      viewPhotos: 'عرض الصور',
      prevPhoto: 'الصورة السابقة',
      nextPhoto: 'الصورة التالية'
    }
  };

  const defaultProducts = [
    {
      id: 'd1', condition: 'new', storage: 128, price: 145000, color: '#a9c0dd',
      name: { en: 'iPhone 15 — 128GB', ar: 'آيفون 15 — 128GB' },
      note: { en: 'Official distributor warranty', ar: 'ضمان الموزع الرسمي' },
      specs: [
        { en: '6.1" Super Retina display', ar: 'شاشة Super Retina 6.1 بوصة' },
        { en: 'A16 chip', ar: 'معالج A16' },
        { en: '48MP main camera', ar: 'كاميرا رئيسية 48 ميجابكسل' }
      ]
    },
    {
      id: 'd2', condition: 'new', storage: 256, price: 130000, color: '#c5b6dd',
      name: { en: 'Samsung Galaxy S24 — 256GB', ar: 'سامسونج جالاكسي S24 — 256GB' },
      note: { en: 'Official distributor warranty', ar: 'ضمان الموزع الرسمي' },
      specs: [
        { en: '6.2" AMOLED display', ar: 'شاشة AMOLED 6.2 بوصة' },
        { en: '200MP camera', ar: 'كاميرا 200 ميجابكسل' },
        { en: '256GB storage', ar: 'سعة 256GB' }
      ]
    },
    {
      id: 'd3', condition: 'new', storage: 512, price: 99000, color: '#a9d8c2',
      name: { en: 'Xiaomi 14 — 512GB', ar: 'شاومي 14 — 512GB' },
      note: { en: 'Official distributor warranty', ar: 'ضمان الموزع الرسمي' },
      specs: [
        { en: '120Hz AMOLED', ar: 'شاشة AMOLED 120Hz' },
        { en: 'Leica-tuned camera', ar: 'كاميرا بتوقيع Leica' },
        { en: '512GB storage', ar: 'سعة 512GB' }
      ]
    },
    {
      id: 'd4', condition: 'new', storage: 128, price: 85000, color: '#ddc5ad',
      name: { en: 'Google Pixel 8 — 128GB', ar: 'جوجل بيكسل 8 — 128GB' },
      note: { en: 'Official distributor warranty', ar: 'ضمان الموزع الرسمي' },
      specs: [
        { en: '6.2" OLED display', ar: 'شاشة OLED 6.2 بوصة' },
        { en: 'Google AI camera', ar: 'كاميرا بذكاء جوجل' },
        { en: '7 years updates', ar: 'تحديثات لمدة 7 سنوات' }
      ]
    },
    {
      id: 'd5', condition: 'used', storage: 128, price: 72000, battery: 92, warranty: 6, color: '#b9c9e8',
      name: { en: 'iPhone 13 — 128GB', ar: 'آيفون 13 — 128GB' },
      specs: [
        { en: '6.1" Super Retina', ar: 'شاشة Super Retina 6.1 بوصة' },
        { en: 'A15 chip', ar: 'معالج A15' },
        { en: 'Fully tested', ar: 'مفحوص بالكامل' }
      ]
    },
    {
      id: 'd6', condition: 'used', storage: 256, price: 68000, battery: 89, warranty: 3, color: '#d9b9c7',
      name: { en: 'Samsung Galaxy S23 — 256GB', ar: 'سامسونج جالاكسي S23 — 256GB' },
      specs: [
        { en: '6.1" AMOLED', ar: 'شاشة AMOLED 6.1 بوصة' },
        { en: '256GB storage', ar: 'سعة 256GB' },
        { en: 'Screen inspected', ar: 'الشاشة مفحوصة' }
      ]
    },
    {
      id: 'd7', condition: 'used', storage: 128, price: 52000, battery: 90, warranty: 6, color: '#c9d7b9',
      name: { en: 'iPhone 12 — 128GB', ar: 'آيفون 12 — 128GB' },
      specs: [
        { en: '6.1" OLED', ar: 'شاشة OLED 6.1 بوصة' },
        { en: '5G ready', ar: 'يدعم 5G' },
        { en: 'Battery replacement option', ar: 'خيار استبدال البطارية' }
      ]
    },
    {
      id: 'd8', condition: 'used', storage: 256, price: 58000, battery: 94, warranty: 3, color: '#b9d9d4',
      name: { en: 'Xiaomi 13 — 256GB', ar: 'شاومي 13 — 256GB' },
      specs: [
        { en: '120Hz AMOLED', ar: 'شاشة AMOLED 120Hz' },
        { en: '256GB storage', ar: 'سعة 256GB' },
        { en: 'Fast charging tested', ar: 'الشحن السريع مفحوص' }
      ]
    },
    {
      id: 'd9', condition: 'used', storage: 128, price: 95000, battery: 88, warranty: 6, color: '#d7c4e8',
      name: { en: 'Galaxy Z Flip 4 — 128GB', ar: 'جالاكسي Z Flip 4 — 128GB' },
      specs: [
        { en: 'Foldable AMOLED', ar: 'شاشة AMOLED قابلة للطي' },
        { en: 'Hinge checked', ar: 'المفصلة مفحوصة' },
        { en: '128GB storage', ar: 'سعة 128GB' }
      ]
    },
    {
      id: 'a1', type: 'accessory', brand: 'Anker', storage: 0, price: 4500, color: '#f1c98b',
      name: { en: 'Anker 20W fast charger', ar: 'شاحن أنكر السريع 20 واط' },
      note: { en: 'Tested before shipping', ar: 'مفحوص قبل الشحن' },
      specs: [
        { en: '20W USB-C fast charger', ar: 'شاحن سريع USB-C 20 واط' },
        { en: 'Compact GaN design', ar: 'تصميم GaN مدمج' },
        { en: 'Cable ready', ar: 'جاهز للكابل' }
      ]
    },
    {
      id: 'a2', type: 'accessory', brand: 'UGREEN', storage: 0, price: 2500, color: '#b8d0ef',
      name: { en: 'UGREEN USB-C cable', ar: 'كابل يوغرين USB-C' },
      note: { en: 'Tested before shipping', ar: 'مفحوص قبل الشحن' },
      specs: [
        { en: 'Braided 1.5m cable', ar: 'كابل مضفر بطول 1.5 متر' },
        { en: 'Fast-charge support', ar: 'يدعم الشحن السريع' },
        { en: 'Durable connectors', ar: 'موصلات متينة' }
      ]
    },
    {
      id: 'a3', type: 'accessory', brand: 'Spigen', storage: 0, price: 3900, color: '#d7c3ea',
      name: { en: 'Spigen protective case', ar: 'حافظة سبايجن الواقية' },
      note: { en: 'Tested before shipping', ar: 'مفحوص قبل الشحن' },
      specs: [
        { en: 'Shock-absorbing shell', ar: 'هيكل ماص للصدمات' },
        { en: 'Raised camera edge', ar: 'حافة مرتفعة للكاميرا' },
        { en: 'Slim fit', ar: 'تصميم نحيف' }
      ]
    }
  ];

  const LANG_KEY = 'mm-lang';
  const PRODUCTS_KEY = 'mm-products';
  const AI_STATS_KEY = 'mm-ai-stats';

  function getLang() {
    try {
      return localStorage.getItem(LANG_KEY) === 'ar' ? 'ar' : 'en';
    } catch (e) {
      return 'en';
    }
  }

  function setLang(lang) {
    try {
      localStorage.setItem(LANG_KEY, lang === 'ar' ? 'ar' : 'en');
    } catch (e) { /* storage unavailable */ }
  }

  /* When Supabase is configured, dbProducts is the shared catalogue and
     localStorage is only an offline fallback / migration source. */
  const backend = window.MMBackend && window.MMBackend.enabled ? window.MMBackend : null;
  let dbProducts = null;

  function getCustomProducts() {
    if (dbProducts) return dbProducts.slice();
    try {
      const raw = localStorage.getItem(PRODUCTS_KEY);
      const list = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(list)) return [];
      /* Drop legacy items saved with a type this store no longer supports. */
      const kept = list.filter((p) => !p || p.type === undefined || p.type === 'phone' || p.type === 'accessory');
      if (kept.length !== list.length) saveCustomProducts(kept);
      return kept;
    } catch (e) {
      return [];
    }
  }

  function saveCustomProducts(list) {
    try {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(list));
    } catch (e) { /* storage unavailable */ }
  }

  function productType(product) {
    return product && product.type === 'accessory' ? 'accessory' : 'phone';
  }

  function normalizeProduct(product) {
    return Object.assign({}, product, { type: productType(product) });
  }

  function getProducts() {
    if (dbProducts) return dbProducts.map(normalizeProduct);
    return defaultProducts.concat(getCustomProducts()).map(normalizeProduct);
  }

  /* Kept synchronous so all existing renderers work unchanged. Realtime
     and writes call refreshProducts(), which fires mm:catalogue-changed. */
  async function refreshProducts() {
    if (!backend) return [];
    try {
      const list = await backend.loadProducts();
      dbProducts = Array.isArray(list) ? list : [];
      window.dispatchEvent(new Event('mm:catalogue-changed'));
      return dbProducts;
    } catch (error) {
      console.error('MM catalogue refresh failed', error);
      return dbProducts || [];
    }
  }

  function ready() {
    return backend ? backend.ready.then(() => true) : Promise.resolve(false);
  }

  if (backend) backend.ready.then(() => refreshProducts());

  async function addProduct(product) {
    if (backend) {
      const created = await backend.addProduct(product);
      if (created) {
        dbProducts = [created].concat((dbProducts || []).filter((p) => String(p.id) !== String(created.id)));
        window.dispatchEvent(new Event('mm:catalogue-changed'));
      }
      return created;
    }
    const list = getCustomProducts();
    list.push(product);
    saveCustomProducts(list);
    return product;
  }

  async function deleteProduct(id) {
    if (backend) {
      await backend.deleteProduct(id);
      dbProducts = (dbProducts || []).filter((p) => String(p.id) !== String(id));
      window.dispatchEvent(new Event('mm:catalogue-changed'));
      return;
    }
    saveCustomProducts(getCustomProducts().filter((p) => String(p.id) !== String(id)));
  }

  /* ---- AI usage counters, shared across admin + storefront tabs ---- */
  function freshAIStats() {
    return {
      assists: 0,
      misses: 0,
      comparisons: 0,
      savedWithAI: 0,
      assistsByModel: {},
      lastAssist: null,
      lastComparison: null
    };
  }

  function getAIStats() {
    try {
      const raw = localStorage.getItem(AI_STATS_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      return Object.assign(freshAIStats(), parsed && typeof parsed === 'object' ? parsed : {});
    } catch (e) {
      return freshAIStats();
    }
  }

  function saveAIStats(stats) {
    try {
      localStorage.setItem(AI_STATS_KEY, JSON.stringify(stats));
    } catch (e) { /* storage unavailable */ }
  }

  function trackAI(kind, meta) {
    const stats = getAIStats();
    const model = meta && meta.model;

    if (kind === 'assist') {
      stats.assists += 1;
      if (model) stats.assistsByModel[model] = (stats.assistsByModel[model] || 0) + 1;
      stats.lastAssist = Date.now();
    } else if (kind === 'miss') {
      stats.misses += 1;
    } else if (kind === 'comparison') {
      stats.comparisons += 1;
      stats.lastComparison = Date.now();
    } else if (kind === 'savedWithAI') {
      stats.savedWithAI += 1;
    }

    saveAIStats(stats);
    window.dispatchEvent(new Event('mm:ai-stats-changed'));
    return stats;
  }

  function resetAIStats() {
    saveAIStats(freshAIStats());
    window.dispatchEvent(new Event('mm:ai-stats-changed'));
  }

  /* Storage events fire in the OTHER tabs of this browser — this is what
     keeps the customer store and the admin panel in sync live. */
  window.addEventListener('storage', (event) => {
    if (event.key === PRODUCTS_KEY) window.dispatchEvent(new Event('mm:catalogue-changed'));
    else if (event.key === LANG_KEY) window.dispatchEvent(new Event('mm:language-changed'));
    else if (event.key === AI_STATS_KEY) window.dispatchEvent(new Event('mm:ai-stats-changed'));
  });

  function number(n) {
    return Number(n || 0).toLocaleString('en-US');
  }

  function formatDA(n) {
    return number(n) + ' DA';
  }

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function applyStatic(lang) {
    const dict = i18n[lang] || i18n.en;
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
      const key = el.dataset.i18nPh;
      if (dict[key] !== undefined) el.setAttribute('placeholder', dict[key]);
    });

    const meta = document.querySelector('meta[name="description"]');
    if (meta && dict.pageDesc) meta.setAttribute('content', dict.pageDesc);
  }

  function toast(message) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    document.body.appendChild(el);
    window.setTimeout(() => el.remove(), 2200);
  }

  window.MM = {
    i18n: i18n,
    defaultProducts: defaultProducts,
    getLang: getLang,
    setLang: setLang,
    getProducts: getProducts,
    getCustomProducts: getCustomProducts,
    productType: productType,
    backendEnabled: !!backend,
    ready: ready,
    refreshProducts: refreshProducts,
    addProduct: addProduct,
    deleteProduct: deleteProduct,
    number: number,
    formatDA: formatDA,
    esc: esc,
    applyStatic: applyStatic,
    toast: toast,
    getAIStats: getAIStats,
    trackAI: trackAI,
    resetAIStats: resetAIStats
  };
})();
