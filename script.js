(function () {
  const P = window.PROJECTS || {};
  const T = window.TIMELINE || [];

  /* 时间线 */
  const rows = document.getElementById('ganttRows');
  if (rows) {
    T.forEach(function (r) {
      const row = document.createElement('div');
      row.className = 'gantt-row';
      const name = document.createElement('div');
      name.className = 'gantt-name';
      name.textContent = r.name;
      const track = document.createElement('div');
      track.className = 'gantt-track';
      const bar = document.createElement('div');
      bar.className = 'gantt-bar tone-' + r.tone + (parseFloat(r.width) < 8 ? ' short' : '') + (parseFloat(r.left) > 85 ? ' flip' : '');
      bar.style.left = r.left;
      bar.style.width = r.width;
      bar.title = r.name + ' · ' + r.label;
      const lab = document.createElement('i');
      lab.textContent = r.label;
      bar.appendChild(lab);
      bar.addEventListener('click', function () {
        document.querySelectorAll('.gantt-bar.pick').forEach(function (x) { x.classList.remove('pick'); });
        bar.classList.add('pick');
      });
      track.appendChild(bar);
      row.appendChild(name);
      row.appendChild(track);
      rows.appendChild(row);
    });
  }

  /* 精选项目详情 */
  function galleryHTML(list) {
    if (!list || !list.length) return '';
    let s = '<div class="detail-gallery">';
    list.forEach(function (g) {
      s += '<figure>';
      if (g.phone) {
        s += '<div class="phone-box"><img src="' + g.src + '" alt="' + g.cap + '" loading="lazy"></div>';
      } else {
        s += '<a class="shot" href="' + g.src + '" target="_blank" rel="noopener" title="点击查看原图"><img src="' + g.src + '" alt="' + g.cap + '" loading="lazy"></a>';
      }
      s += '<figcaption>' + g.cap + '</figcaption></figure>';
    });
    return s + '</div>';
  }

  function detailHTML(p) {
    return '<div class="detail-block"><h4>项目背景</h4><p>' + p.back + '</p></div>' +
      '<div class="detail-block"><h4>做了什么</h4><p>' + p.actions + '</p></div>' +
      '<div class="detail-block"><h4>结果</h4><p>' + p.result + '</p></div>' +
      galleryHTML(p.gallery);
  }

  Object.keys(P).forEach(function (key) {
    const p = P[key];
    if (p.section !== 'featured') return;
    const panel = document.getElementById('detail-' + key);
    if (panel) panel.innerHTML = detailHTML(p);
  });

  /* 更多项目 */
  const moreGrid = document.getElementById('moreGrid');
  if (moreGrid) {
    Object.keys(P).filter(function (k) { return P[k].section === 'more'; }).forEach(function (k) {
      const p = P[k];
      const card = document.createElement('article');
      card.className = 'more-card';
      const img = p.gallery && p.gallery[0] ? '<div class="more-thumb"><img src="' + p.gallery[0].src + '" alt="' + p.title + '" loading="lazy"></div>' : '';
      card.innerHTML = img + '<h3>' + p.title + '</h3><p class="more-date">' + p.company + ' · ' + p.period + '</p><p>' + p.summary + '</p>';
      moreGrid.appendChild(card);
    });
  }

  /* 个人工具 */
  const toolGrid = document.getElementById('toolGrid');
  if (toolGrid) {
    Object.keys(P).filter(function (k) { return P[k].section === 'tool'; }).forEach(function (k) {
      const p = P[k];
      const g = p.gallery && p.gallery[0];
      const card = document.createElement('article');
      card.className = 'tool-card';
      const thumb = g ? '<div class="tool-thumb' + (g.phone ? ' phone' : '') + '"><img src="' + g.src + '" alt="' + p.title + '" loading="lazy"></div>' : '';
      const tags = '<div class="tag-row">' + p.tags.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>';
      card.innerHTML = thumb + '<div class="tool-body"><h3>' + p.title + '</h3>' +
        '<p class="tool-meta">' + p.company + ' · ' + p.period + '</p>' +
        '<p>' + p.summary + '</p>' + tags + '</div>';
      toolGrid.appendChild(card);
    });
  }

  /* 展开 / 收起 */
  function setOpen(btn, open) {
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.firstChild.textContent = open ? '收起 ' : '查看详情 ';
    const sign = btn.querySelector('.toggle-sign');
    if (sign) sign.textContent = open ? '−' : '+';
    panel.hidden = !open;
  }

  document.querySelectorAll('.detail-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setOpen(btn, btn.getAttribute('aria-expanded') !== 'true');
    });
  });

  /* 导航 */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      const open = navMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { navMenu.classList.remove('open'); });
    });
  }

  /* 深链接：只展开，位置交给浏览器原生 hash 定位 */
  const hash = location.hash.slice(1);
  if (hash && P[hash] && P[hash].section === 'featured') {
    const card = document.getElementById(hash);
    const btn = card && card.querySelector('.detail-toggle');
    if (btn) setOpen(btn, true);
  }
})();
