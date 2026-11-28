/* ============================================================
   Top-10 brand backup for each section in Algeria.
   brands-algeria.json is the editable source of truth; this file
   carries an identical fallback so the pages also work offline
   and when opened directly from disk.
   ============================================================ */

(function () {
  'use strict';

  const fallback = {
    new: ['iPhone', 'Samsung Galaxy', 'Xiaomi', 'OPPO', 'Honor', 'Huawei', 'Vivo', 'OnePlus', 'Google Pixel', 'Realme'],
    used: ['iPhone', 'Samsung Galaxy', 'Huawei', 'Xiaomi', 'OPPO', 'Vivo', 'Honor', 'OnePlus', 'LG', 'Nokia'],
    accessory: ['Anker', 'Baseus', 'UGREEN', 'Samsung', 'Apple', 'Xiaomi', 'JBL', 'Sony', 'Spigen', 'OtterBox']
  };

  window.MM.brands = fallback;

  if (window.fetch && location.protocol !== 'file:') {
    fetch('brands-algeria.json')
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.new) && Array.isArray(data.accessory)) {
          window.MM.brands = data;
          window.dispatchEvent(new Event('mm:brands-changed'));
        }
      })
      .catch(() => { /* fallback data already in place */ });
  }
})();
