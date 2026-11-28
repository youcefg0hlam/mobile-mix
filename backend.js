/* ============================================================
   Supabase adapter for Mobile Mix.

   Keeps the old window.MM API unchanged. When config.js is filled,
   products come from Postgres, photos from Storage, and changes
   arrive through Realtime. When config is empty, the old
   localStorage mode keeps working for local development.
   ============================================================ */

(function () {
  'use strict';

  const CFG = window.MM_CONFIG || {};
  const hasSDK = typeof window.supabase !== 'undefined' &&
    typeof window.supabase.createClient === 'function';
  const enabled = !!(hasSDK && CFG.url && CFG.anonKey);

  const client = enabled
    ? window.supabase.createClient(CFG.url, CFG.anonKey, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      })
    : null;

  const bucket = CFG.bucket || 'product-photos';
  let cache = null;
  let resolveReady;
  const ready = new Promise((resolve) => { resolveReady = resolve; });

  function uid() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return window.crypto.randomUUID();
    }
    return 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
  }

  function mapRow(row) {
    return {
      id: row.id,
      type: row.type === 'accessory' ? 'accessory' : 'phone',
      brand: row.brand || '',
      condition: row.item_condition === 'used' ? 'used' : 'new',
      storage: Number(row.storage) || 0,
      price: Number(row.price) || 0,
      battery: Number(row.battery) || 0,
      warranty: Number(row.warranty) || 0,
      color: row.color || '#a9c0dd',
      name: row.name || { en: '', ar: '' },
      note: row.note || { en: '', ar: '' },
      specs: Array.isArray(row.specs) ? row.specs : [],
      photos: Array.isArray(row.photos) ? row.photos : [],
      aiAssisted: !!row.ai_assisted,
      aiModel: row.ai_model || '',
      active: row.active !== false,
      createdAt: row.created_at || null,
      updatedAt: row.updated_at || null
    };
  }

  function toRow(product) {
    const type = product.type === 'accessory' ? 'accessory' : 'phone';
    return {
      type: type,
      brand: product.brand || '',
      item_condition: type === 'phone' && product.condition === 'used' ? 'used' : 'new',
      storage: Number(product.storage) || 0,
      price: Number(product.price) || 0,
      battery: Number(product.battery) || 0,
      warranty: Number(product.warranty) || 0,
      color: product.color || '#a9c0dd',
      name: product.name || { en: '', ar: '' },
      note: product.note || { en: '', ar: '' },
      specs: Array.isArray(product.specs) ? product.specs : [],
      photos: Array.isArray(product.photos) ? product.photos : [],
      ai_assisted: !!product.aiAssisted,
      ai_model: product.aiModel || ''
    };
  }

  function dataURLToBlob(dataURL) {
    const comma = dataURL.indexOf(',');
    if (comma === -1) throw new Error('Invalid data URL');
    const header = dataURL.slice(0, comma);
    const match = header.match(/^data:([^;]+);base64$/);
    const mime = match ? match[1] : 'image/jpeg';
    const binary = window.atob(dataURL.slice(comma + 1));
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
    return new window.Blob([bytes], { type: mime });
  }

  function pathFromPublicURL(url) {
    const marker = '/storage/v1/object/public/' + bucket + '/';
    const at = String(url || '').indexOf(marker);
    return at === -1 ? null : decodeURIComponent(String(url).slice(at + marker.length));
  }

  async function loadProducts() {
    if (!client) return null;
    const { data, error } = await client
      .from('products')
      .select('*')
      .eq('active', true)
      .order('created_at', { ascending: false });
    if (error) throw error;
    cache = (data || []).map(mapRow);
    return cache;
  }

  function notify() {
    window.dispatchEvent(new Event('mm:catalogue-changed'));
  }

  function subscribe() {
    if (!client) return;
    client
      .channel('mm-products')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, () => {
        loadProducts().then(notify).catch((error) => console.error('MM realtime refresh failed', error));
      })
      .subscribe();
  }

  async function init() {
    if (!client) {
      resolveReady(false);
      return false;
    }
    try {
      await loadProducts();
      subscribe();
    } catch (error) {
      console.error('MM backend init failed', error);
    }
    resolveReady(true);
    return true;
  }

  async function addProduct(product) {
    if (!client) return null;
    const photos = await uploadPhotos(product.photos || []);
    const { data, error } = await client
      .from('products')
      .insert(toRow(Object.assign({}, product, { photos: photos })))
      .select()
      .single();
    if (error) throw error;
    const created = mapRow(data);
    cache = [created].concat((cache || []).filter((p) => String(p.id) !== String(created.id)));
    notify();
    return created;
  }

  async function deleteProduct(id) {
    if (!client) return false;
    const existing = (cache || []).find((p) => String(p.id) === String(id));
    const { error } = await client.from('products').delete().eq('id', id);
    if (error) throw error;
    if (existing) await deletePhotos(existing.photos).catch(() => {});
    cache = (cache || []).filter((p) => String(p.id) !== String(id));
    notify();
    return true;
  }

  async function uploadPhotos(photos) {
    if (!client || !Array.isArray(photos)) return photos || [];
    const urls = [];
    for (let index = 0; index < photos.length; index += 1) {
      const src = photos[index];
      if (typeof src !== 'string' || src.indexOf('data:image/') !== 0) {
        urls.push(src);
        continue;
      }
      const path = 'products/' + uid() + '/' + (index + 1) + '.jpg';
      const { error } = await client.storage
        .from(bucket)
        .upload(path, dataURLToBlob(src), { contentType: 'image/jpeg', upsert: false });
      if (error) throw error;
      const publicURL = client.storage.from(bucket).getPublicUrl(path);
      urls.push(publicURL.data.publicUrl);
    }
    return urls;
  }

  async function deletePhotos(photos) {
    if (!client || !Array.isArray(photos) || !photos.length) return;
    const paths = photos.map(pathFromPublicURL).filter(Boolean);
    if (!paths.length) return;
    const { error } = await client.storage.from(bucket).remove(paths);
    if (error) throw error;
  }

  async function getSession() {
    if (!client) return null;
    const { data } = await client.auth.getSession();
    return data.session || null;
  }

  async function signIn(email, password) {
    if (!client) throw new Error('Supabase is not configured.');
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data.user;
  }

  async function signOut() {
    if (!client) return;
    const { error } = await client.auth.signOut();
    if (error) throw error;
  }

  async function isAdmin() {
    const session = await getSession();
    if (!session) return false;
    const { data, error } = await client
      .from('profiles')
      .select('role')
      .eq('id', session.user.id)
      .single();
    if (error || !data) return false;
    return data.role === 'admin';
  }

  function onAuthStateChange(callback) {
    if (!client || typeof callback !== 'function') return { unsubscribe() {} };
    const { data } = client.auth.onAuthStateChange(callback);
    return data.subscription;
  }

  window.MMBackend = {
    client: client,
    enabled: enabled,
    ready: ready,
    bucket: bucket,
    init: init,
    loadProducts: loadProducts,
    getCache: function () { return cache; },
    addProduct: addProduct,
    deleteProduct: deleteProduct,
    uploadPhotos: uploadPhotos,
    deletePhotos: deletePhotos,
    getSession: getSession,
    signIn: signIn,
    signOut: signOut,
    isAdmin: isAdmin,
    onAuthStateChange: onAuthStateChange
  };

  init();
})();
