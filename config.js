/* ============================================================
   Public Supabase configuration.

   The anon key is SAFE to publish: Row Level Security in Supabase
   decides what anonymous visitors may read/write. Never put the
   service_role key or database password in this file.
   ============================================================ */

(function () {
  'use strict';

  window.MM_CONFIG = {
    url: '',
    anonKey: '',
    bucket: 'product-photos'
  };
})();
