/* Bloom — UI kit: icons, escaping, modal forms, toasts */
(function () {
  const P = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    focus: '<circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 2M10 2.5h4M12 2.5v3"/>',
    sprout: '<path d="M12 21v-9"/><path d="M12 12c0-4 3-6.5 7.5-6.5 0 4.5-3 6.5-7.5 6.5z"/><path d="M12 14.5c0-3.2-2.4-5.2-6.5-5.2 0 3.6 2.4 5.2 6.5 5.2z"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    journal: '<path d="M6 3.5h11a1.5 1.5 0 0 1 1.5 1.5v14a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 19V5A1.5 1.5 0 0 1 6 3.5z"/><path d="M8.5 3.5v17M11.5 8h4M11.5 11.5h4"/>',
    chart: '<path d="M4 20h16"/><rect x="5.5" y="11" width="3" height="6" rx="1"/><rect x="10.5" y="6" width="3" height="11" rx="1"/><rect x="15.5" y="9" width="3" height="8" rx="1"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    hanger: '<path d="M10 6.5a2 2 0 1 1 2.8 1.8c-.5.3-.8.7-.8 1.3v.9"/><path d="M12 10.5 3.5 16.4c-.9.6-.5 2.1.6 2.1h15.8c1.1 0 1.5-1.5.6-2.1z"/>',
    note: '<path d="M5 3.5h10l4 4V19a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 4 19V5a1.5 1.5 0 0 1 1-1.5z"/><path d="M14.5 3.5V8H19M8 12.5h8M8 16h5"/>',
    gift: '<rect x="4" y="9" width="16" height="11" rx="2"/><path d="M3.5 9h17M12 9v11M12 9S10.5 4 8 4.5 7 9 12 9zm0 0s1.5-5 4-4.5S17 9 12 9z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2 5.5 5.5"/>',
    moon: '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    trash: '<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    left: '<path d="m15 5-7 7 7 7"/>',
    right: '<path d="m9 5 7 7-7 7"/>',
    drop: '<path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5z"/>',
    bed: '<path d="M3 19v-8M21 19v-5a3 3 0 0 0-3-3h-7v6H3"/><circle cx="7" cy="12.5" r="1.8"/>',
    walk: '<circle cx="13" cy="4.5" r="1.8"/><path d="m9 21 2.5-6 2.5 2.5V21M8 11l3-3.5 3 1.5 2 3M11.5 7.5 10.5 13"/>',
    pulse: '<path d="M3 12h4l2.5-6 4 12 2.5-6H21"/>',
    pin: '<path d="M9 4h6l-1 6 3 3H7l3-3zM12 13v7"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
    grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/>',
    star: '<path d="m12 4 2.4 5 5.4.7-4 3.7 1 5.4L12 16.2 7.2 18.8l1-5.4-4-3.7 5.4-.7z"/>',
    camera: '<path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2l1.5-2.5h6L16.5 7h2A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.5"/>',
    download: '<path d="M12 4v11M7 10.5l5 5 5-5M5 19.5h14"/>',
    upload: '<path d="M12 15.5V4.5M7 9l5-5 5 5M5 19.5h14"/>',
    flower: '<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8c-1-2.6.2-4.3 0-4.3s1 1.7 0 4.3zM14.1 8.3c2.2-1.6 4.2-1 4.2-1.2s-1.4 1.8-4.2 1.2zM13.3 10.8c1.5 2.3.6 4.2.8 4.1s-1.9-1.2-.8-4.1zM10.7 10.8c-1.1 2.9-2.9 4-2.8 4.1s-.7-1.8.8-4.1zM9.9 8.3C7.1 8.9 5.7 7.1 5.7 7.1s2-.4 4.2 1.2z"/><path d="M12 11.2V21M12 17c-2.5-.2-4-1.8-4-3.5 2.3.2 4 1.6 4 3.5zM12 18.5c2.5-.2 4-1.8 4-3.5-2.3.2-4 1.6-4 3.5z"/>',
    tulip: '<path d="M12 21v-8"/><path d="M7 5.5c0 4.5 2 7.5 5 7.5s5-3 5-7.5l-2.5 2L12 4 9.5 7.5z"/><path d="M12 18c-1.5-2-4-2.5-5.5-2 .6 2 3 3 5.5 2zM12 18c1.5-2 4-2.5 5.5-2-.6 2-3 3-5.5 2z"/>'
  };
  const icon = (n, cls = '') => '<svg class="ic ' + cls + '" viewBox="0 0 24 24" aria-hidden="true">' + (P[n] || '') + '</svg>';

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- toast ---------- */
  let tt;
  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg; el.classList.add('on');
    clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), 2600);
  }

  /* ---------- modal ---------- */
  const back = () => document.getElementById('modalBack');
  const box = () => document.getElementById('modal');
  let onClose = null, lastFocus = null;
  function openModal(html, opts = {}) {
    lastFocus = document.activeElement;
    box().innerHTML = html;
    box().className = 'modal ' + (opts.wide ? 'wide' : '');
    back().hidden = false;
    requestAnimationFrame(() => back().classList.add('on'));
    onClose = opts.onClose || null;
    const f = box().querySelector('input:not([type=hidden]):not([type=checkbox]),textarea,select');
    if (f && !opts.noFocus) setTimeout(() => f.focus(), 60);
  }
  function closeModal() {
    back().classList.remove('on');
    setTimeout(() => { back().hidden = true; box().innerHTML = ''; }, 180);
    if (onClose) { const c = onClose; onClose = null; c(); }
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function confirmBox(msg, label = t('delete')) {
    return new Promise(res => {
      openModal('<h2 class="m-title">' + esc(msg) + '</h2><div class="m-actions"><button class="btn ghost" data-c="0">' + t('cancel') + '</button><button class="btn danger" data-c="1">' + esc(label) + '</button></div>', { noFocus: true, onClose: () => res(false) });
      box().querySelectorAll('[data-c]').forEach(b => b.onclick = () => { onClose = null; closeModal(); res(b.dataset.c === '1'); });
    });
  }

  /* Generic form: fields = [{name,label,type,value,options:[[v,l]],required,full,rows,accept}] */
  function form({ title, fields, submit = t('save'), onSubmit, onDelete, wide }) {
    const f = fields.map(fd => {
      const id = 'f_' + fd.name, v = fd.value == null ? '' : fd.value;
      let inp;
      if (fd.type === 'select') inp = '<select id="' + id + '" name="' + fd.name + '">' + fd.options.map(([ov, ol]) => '<option value="' + esc(ov) + '"' + (String(ov) === String(v) ? ' selected' : '') + '>' + esc(ol) + '</option>').join('') + '</select>';
      else if (fd.type === 'textarea') inp = '<textarea id="' + id + '" name="' + fd.name + '" rows="' + (fd.rows || 4) + '" placeholder="' + esc(fd.placeholder || '') + '">' + esc(v) + '</textarea>';
      else if (fd.type === 'days') inp = '<div class="days" role="group">' + t('wDays').map((d, i) => '<label class="chip-check"><input type="checkbox" name="' + fd.name + '" value="' + i + '"' + ((v || []).includes(i) ? ' checked' : '') + '><span>' + esc(d) + '</span></label>').join('') + '</div>';
      else if (fd.type === 'colors') inp = '<div class="swatches" role="radiogroup">' + COLORS.map(c => '<label class="sw"><input type="radio" name="' + fd.name + '" value="' + c + '"' + (c === (v || COLORS[0]) ? ' checked' : '') + '><span style="--c:var(--' + c + ')"></span></label>').join('') + '</div>';
      else if (fd.type === 'checkbox') inp = '<label class="switch"><input type="checkbox" id="' + id + '" name="' + fd.name + '"' + (v ? ' checked' : '') + '><span></span>' + esc(fd.text || '') + '</label>';
      else if (fd.type === 'html') inp = fd.html;
      else inp = '<input id="' + id + '" name="' + fd.name + '" type="' + (fd.type || 'text') + '" value="' + esc(v) + '"' + (fd.required ? ' required' : '') + (fd.min != null ? ' min="' + fd.min + '"' : '') + (fd.step ? ' step="' + fd.step + '"' : '') + (fd.accept ? ' accept="' + fd.accept + '"' : '') + ' placeholder="' + esc(fd.placeholder || '') + '">';
      return '<div class="field' + (fd.full ? ' full' : '') + '"><label for="' + id + '">' + esc(fd.label || '') + '</label>' + inp + '</div>';
    }).join('');
    openModal('<form class="m-form" novalidate><div class="m-head"><h2 class="m-title">' + esc(title) + '</h2><button type="button" class="icon-btn" data-x aria-label="' + t('close') + '">' + icon('x') + '</button></div><div class="grid-form">' + f + '</div><div class="m-actions">' + (onDelete ? '<button type="button" class="btn ghost danger-t" data-del>' + icon('trash') + t('delete') + '</button>' : '') + '<span class="sp"></span><button type="button" class="btn ghost" data-x>' + t('cancel') + '</button><button class="btn primary">' + esc(submit) + '</button></div></form>', { wide });
    const fm = box().querySelector('form');
    fm.querySelectorAll('[data-x]').forEach(b => b.onclick = closeModal);
    if (onDelete) fm.querySelector('[data-del]').onclick = async () => { if (await confirmBox(t('confirmDelete'))) { onDelete(); } };
    fm.onsubmit = async e => {
      e.preventDefault();
      const out = {};
      fields.forEach(fd => {
        if (fd.type === 'days') out[fd.name] = [...fm.querySelectorAll('input[name="' + fd.name + '"]:checked')].map(i => +i.value);
        else if (fd.type === 'colors') { const c = fm.querySelector('input[name="' + fd.name + '"]:checked'); out[fd.name] = c ? c.value : COLORS[0]; }
        else if (fd.type === 'checkbox') out[fd.name] = fm.querySelector('[name="' + fd.name + '"]').checked;
        else if (fd.type === 'file') out[fd.name] = fm.querySelector('[name="' + fd.name + '"]').files[0] || null;
        else if (fd.type === 'html') { }
        else { const el = fm.querySelector('[name="' + fd.name + '"]'); out[fd.name] = el ? el.value.trim() : ''; }
      });
      const bad = fields.find(fd => fd.required && !out[fd.name]);
      if (bad) { const el = fm.querySelector('[name="' + bad.name + '"]'); el.classList.add('err'); el.focus(); return; }
      const r = await onSubmit(out, fm);
      if (r !== false) closeModal();
    };
    return fm;
  }

  const COLORS = ['rose', 'sage', 'lavender', 'butter', 'sky', 'peach'];

  /* progress ring */
  function ring(pct, size = 120, stroke = 10, label = '', cls = '') {
    const r = (size - stroke) / 2, c = 2 * Math.PI * r, p = Math.max(0, Math.min(1, pct));
    return '<svg class="ring ' + cls + '" viewBox="0 0 ' + size + ' ' + size + '" width="' + size + '" height="' + size + '" role="img" aria-label="' + Math.round(p * 100) + '%"><circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke-width="' + stroke + '" class="ring-bg"/><circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke-width="' + stroke + '" class="ring-fg" stroke-dasharray="' + c + '" stroke-dashoffset="' + c * (1 - p) + '" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')"/>' + (label ? '<text x="50%" y="50%" dy=".35em" text-anchor="middle">' + label + '</text>' : '') + '</svg>';
  }

  /* shrink an image file to a small JPEG data URL */
  function compress(file, max = 520, q = 0.8) {
    return new Promise((res, rej) => {
      const fr = new FileReader();
      fr.onload = () => {
        const img = new Image();
        img.onload = () => {
          const s = Math.min(1, max / Math.max(img.width, img.height));
          const c = document.createElement('canvas');
          c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
          const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
          x.drawImage(img, 0, 0, c.width, c.height);
          res(c.toDataURL('image/jpeg', q));
        };
        img.onerror = rej; img.src = fr.result;
      };
      fr.onerror = rej; fr.readAsDataURL(file);
    });
  }

  function empty(msg, ic = 'flower') { return '<div class="empty">' + icon(ic) + '<p>' + esc(msg) + '</p></div>'; }

  window.UI = { icon, esc, toast, openModal, closeModal, confirmBox, form, ring, compress, empty, COLORS };
})();
