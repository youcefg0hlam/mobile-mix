/* ============================================================
   Shared comparison engine — used by admin.html and index.html.
   The "AI" verdict is generated locally from saved product data
   (MM.getProducts()), so it works for admin-typed and AI-filled
   phones alike. No API call, no guessed facts.
   ============================================================ */

(function () {
  'use strict';

  const MM = window.MM;
  let lang = MM.getLang();

  const t = (key) => (MM.i18n[lang] && MM.i18n[lang][key]) || key;
  const pick = (value) => (typeof value === 'string' ? value : (value && (value[lang] || value.en)) || '');
  const esc = MM.esc;

  function productType(product) {
    return MM.productType ? MM.productType(product) : (product.type || 'phone');
  }

  function typeName(product) {
    const type = productType(product);
    return t(type === 'accessory' ? 'typeAccessory' : 'typePhone');
  }

  function optionLabel(product) {
    const type = productType(product);
    const badge = type === 'phone'
      ? (product.condition === 'new' ? t('badgeNew') : t('badgeUsed'))
      : typeName(product) + (product.brand ? ' · ' + product.brand : '');
    return pick(product.name) + ' — ' + badge + ' · ' + MM.formatDA(product.price);
  }

  function specText(product) {
    const list = (product.specs || []).map(pick).filter(Boolean);
    return list.length ? list.join(' · ') : t('notProvided');
  }

  function numeric(key, value) {
    return t(key) + ' (' + value + ')';
  }

  function versus() {
    return ' ' + t('vs') + ' ';
  }

  /* 0-100 score from the numbers saved on the two products.
     Weights: price 40, storage 20, battery 20, warranty 20.
     Storage/battery only count when both sides are phones with a value;
     warranty counts for anything with a saved value. Missing factors are
     skipped and the remaining weights are re-normalised. */
  function scorePair(a, b) {
    const bothPhones = productType(a) === 'phone' && productType(b) === 'phone';
    const factors = [
      { name: 'price', weight: 40, av: a.price, bv: b.price, cheaperWins: true },
      { name: 'storage', weight: 20, av: bothPhones ? a.storage : 0, bv: bothPhones ? b.storage : 0 },
      { name: 'battery', weight: 20, av: bothPhones ? a.battery : 0, bv: bothPhones ? b.battery : 0 },
      { name: 'warranty', weight: 20, av: a.warranty, bv: b.warranty }
    ].filter((f) => Number(f.av) > 0 && Number(f.bv) > 0);

    const total = factors.reduce((sum, f) => sum + f.weight, 0) || 1;
    let pointsA = 0;
    let pointsB = 0;

    factors.forEach((f) => {
      const av = Number(f.av);
      const bv = Number(f.bv);
      if (av === bv) {
        pointsA += f.weight;
        pointsB += f.weight;
      } else if (f.cheaperWins) {
        const low = Math.min(av, bv);
        pointsA += f.weight * low / av;
        pointsB += f.weight * low / bv;
      } else {
        const high = Math.max(av, bv);
        pointsA += f.weight * av / high;
        pointsB += f.weight * bv / high;
      }
    });

    return {
      a: Math.round(pointsA / total * 100),
      b: Math.round(pointsB / total * 100),
      used: factors.map((f) => f.name)
    };
  }

  /* Returns the reason lines for the AI verdict, using only saved fields. */
  function verdictLines(a, b) {
    if (!a || !b || String(a.id) === String(b.id)) return null;

    const found = { a: [], b: [] };
    const add = (side, text) => found[side].push(text);

    if (a.price !== b.price) {
      add(a.price < b.price ? 'a' : 'b',
        numeric(t('lowerPrice'), MM.formatDA(Math.min(a.price, b.price)) + versus() + MM.formatDA(Math.max(a.price, b.price))));
    }

    if (a.battery && b.battery && a.battery !== b.battery) {
      add(a.battery > b.battery ? 'a' : 'b',
        numeric(t('betterBattery'), Math.max(a.battery, b.battery) + '%' + versus() + Math.min(a.battery, b.battery) + '%'));
    }

    if (a.warranty && b.warranty && a.warranty !== b.warranty) {
      add(a.warranty > b.warranty ? 'a' : 'b',
        numeric(t('longerWarranty'), Math.max(a.warranty, b.warranty) + ' ' + t('months') + versus() + Math.min(a.warranty, b.warranty) + ' ' + t('months')));
    }

    if (a.storage && b.storage && a.storage !== b.storage) {
      add(a.storage > b.storage ? 'a' : 'b',
        numeric(t('moreStorage'), Math.max(a.storage, b.storage) + 'GB' + versus() + Math.min(a.storage, b.storage) + 'GB'));
    }

    const lines = [];
    if (found.a.length) lines.push(t('verdictLine').replace('{name}', pick(a.name)).replace('{reasons}', found.a.join(', ')));
    if (found.b.length) lines.push(t('verdictLine').replace('{name}', pick(b.name)).replace('{reasons}', found.b.join(', ')));
    if (!lines.length) lines.push(t('sameSpecs'));
    return lines;
  }

  function cell(value, winner, side) {
    const mark = winner === side ? '<span class="win-mark" aria-hidden="true">✓</span>' : '';
    return '<td class="' + (winner === side ? 'win-' + side : '') + '">' + esc(value) + mark + '</td>';
  }

  function bestFor(a, b) {
    if (!a || !b || a === b) return null;
    return a > b ? 'a' : b > a ? 'b' : null;
  }

  function render(result, a, b) {
    if (!a || !b || String(a.id) === String(b.id)) {
      result.innerHTML = '<p class="empty-state">' + esc(t('samePhone')) + '</p>';
      return;
    }

    const scores = scorePair(a, b);
    const winner = scores.a === scores.b ? null : (scores.a > scores.b ? 'a' : 'b');
    const winnerProduct = winner === 'a' ? a : b;
    const missing = t('notProvided');
    const condition = (p) => productType(p) === 'phone'
      ? (p.condition === 'new' ? t('badgeNew') : t('badgeUsed'))
      : missing;

    const rows = [
      [t('productType'), typeName(a), typeName(b), null]
    ];
    if (a.brand || b.brand) {
      rows.push([t('brand'), a.brand || missing, b.brand || missing, null]);
    }
    rows.push([t('condition'), condition(a), condition(b), null]);
    rows.push([t('priceDA'), MM.formatDA(a.price), MM.formatDA(b.price), bestFor(-a.price, -b.price)]);
    if (a.storage || b.storage) {
      rows.push([t('storage'), a.storage ? a.storage + 'GB' : missing, b.storage ? b.storage + 'GB' : missing,
        a.storage && b.storage ? bestFor(a.storage, b.storage) : null]);
    }
    if (a.battery || b.battery) {
      rows.push([t('battery'), a.battery ? a.battery + '%' : missing, b.battery ? b.battery + '%' : missing,
        a.battery && b.battery ? bestFor(a.battery, b.battery) : null]);
    }
    if (a.warranty || b.warranty) {
      rows.push([t('warranty'), a.warranty ? a.warranty + ' ' + t('months') : missing,
        b.warranty ? b.warranty + ' ' + t('months') : missing,
        a.warranty && b.warranty ? bestFor(a.warranty, b.warranty) : null]);
    }
    rows.push([t('specs'), specText(a), specText(b), null]);
    rows.push([t('noteLabel'), pick(a.note) || missing, pick(b.note) || missing, null]);

    const lines = verdictLines(a, b) || [t('sameSpecs')];

    const banner = winner
      ? '<div class="compare-winner">' +
          '<span class="winner-icon" aria-hidden="true">🏆</span>' +
          '<div><strong>' + esc(pick(winnerProduct.name)) + '</strong><span>' + esc(t('betterChoice')) + '</span></div>' +
          '<span class="winner-score">' + scores[winner] + ' / 100</span>' +
        '</div>'
      : '<div class="compare-winner is-tie">' +
          '<span class="winner-icon" aria-hidden="true">⚖️</span>' +
          '<div><strong>' + esc(t('sameSpecs')) + '</strong></div>' +
        '</div>';

    function head(product, side) {
      const isWinner = winner === side;
      const score = scores[side];
      return '<th class="' + (isWinner ? 'col-winner' : '') + '">' +
        '<span class="score-head"><span class="phone-name">' + esc(pick(product.name)) + '</span>' +
        '<span class="score-pill">' + score + ' / 100</span></span>' +
        (isWinner ? '<span class="winner-crown">🏆 ' + esc(t('betterChoice')) + '</span>' : '') +
        '<span class="score-track"><span class="score-fill" style="width:' + score + '%"></span></span>' +
        '</th>';
    }

    result.innerHTML =
      banner +
      '<div class="table-wrap"><table class="compare-table compare-result-table">' +
        '<thead><tr><th>' + esc(t('colItem')) + '</th>' + head(a, 'a') + head(b, 'b') + '</tr></thead>' +
        '<tbody>' + rows.map((row) =>
          '<tr><th>' + esc(row[0]) + '</th>' + cell(row[1], row[3], 'a') + cell(row[2], row[3], 'b') + '</tr>'
        ).join('') + '</tbody>' +
      '</table></div>' +
      '<div class="verdict">' +
        '<h3>🤖 ' + esc(t('aiVerdictTitle')) + '</h3>' +
        '<ul class="verdict-list">' + lines.map((line) => '<li>' + esc(line) + '</li>').join('') + '</ul>' +
        '<p class="verdict-explain">' + esc(t('verdictExplain')) + '</p>' +
      '</div>';
  }

  function mount(config) {
    const aSel = document.getElementById(config.aId);
    const bSel = document.getElementById(config.bId);
    const result = document.getElementById(config.resultId);
    if (!aSel || !bSel || !result) return null;

    const instance = {
      select: function (id, side) {
        const products = MM.getProducts();
        if (!products.some((p) => String(p.id) === String(id))) return false;
        const other = side === 'b' ? aSel : bSel;
        if (String(other.value) === String(id)) {
          const alternative = products.find((p) => String(p.id) !== String(id));
          if (alternative) other.value = String(alternative.id);
        }
        (side === 'b' ? bSel : aSel).value = String(id);
        renderResult();
        if (MM.trackAI) MM.trackAI('comparison');
        return true;
      },
      refresh: refresh
    };

    function current() {
      const products = MM.getProducts();
      return {
        a: products.find((p) => String(p.id) === aSel.value),
        b: products.find((p) => String(p.id) === bSel.value)
      };
    }

    function renderResult() {
      const pair = current();
      render(result, pair.a, pair.b);
    }

    function refresh() {
      const products = MM.getProducts();
      [aSel, bSel].forEach((select, index) => {
        const previous = select.value;
        select.innerHTML = products.map((p) =>
          '<option value="' + esc(p.id) + '">' + esc(optionLabel(p)) + '</option>'
        ).join('');
        const stillThere = products.some((p) => String(p.id) === previous);
        select.value = stillThere ? previous : (products[index] ? String(products[index].id) : '');
      });
      renderResult();
    }

    function userChanged() {
      renderResult();
      if (MM.trackAI) MM.trackAI('comparison');
    }

    aSel.addEventListener('change', userChanged);
    bSel.addEventListener('change', userChanged);
    window.addEventListener('mm:catalogue-changed', refresh);
    window.addEventListener('mm:language-changed', () => {
      lang = MM.getLang();
      refresh();
    });

    refresh();
    return instance;
  }

  const instances = [];
  const mounted = mount({ aId: 'compareA', bId: 'compareB', resultId: 'compareResult' });
  const client = mount({ aId: 'clientCompareA', bId: 'clientCompareB', resultId: 'clientCompareResult' });
  if (mounted) instances.push(mounted);
  if (client) instances.push(client);

  MM.compare = {
    mount: mount,
    verdictLines: verdictLines,
    scorePair: scorePair,
    select: function (id, side) {
      return instances.length ? instances[0].select(id, side || 'a') : false;
    }
  };
})();
