/* Hỷ Thư — renderer thiệp cưới */
(function (global) {
  const ICON = {
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 21s-7-5.2-7-11a7 7 0 1 1 14 0c0 5.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-8.5-5.2-8.5-11.6A4.9 4.9 0 0 1 12 6.2a4.9 4.9 0 0 1 8.5 3.2C20.5 15.8 12 21 12 21z"/></svg>',
    music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l10-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/></svg>',
    gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M3 12h18M12 8v13M12 8S9.5 3 7 4.5 8.4 8 12 8zM12 8s2.5-5 5-3.5S15.6 8 12 8z"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>',
    mail: '<svg viewBox="0 0 30 30" viewBox="0 0 30 30"><rect x="3.5" y="7.5" width="23" height="16" rx="3.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4.5 9l10.5 8 10.5-8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>'
  };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function themeVars(t) {
    return `--bg:${t.bg};--ink:${t.ink};--accent:${t.accent};--soft:${t.soft};`;
  }

  const DEFAULT_WISHES = [
    { name: 'Minh Anh', text: 'Chúc hai bạn trăm năm hạnh phúc, sớm có tin vui nha!', t: '2 giờ trước' },
    { name: 'Gia đình cô Hoa', text: 'Chúc mừng ngày trọng đại của hai con. Hạnh phúc viên mãn nhé!', t: '5 giờ trước' },
    { name: 'Tuấn & Vy', text: 'Hai người là cặp đôi đẹp nhất tụi mình từng biết. Yêu thương nhau thật nhiều!', t: 'Hôm qua' }
  ];

  function countdownHTML(target) {
    return `<div class="countdown" data-cd="${target}">
      <div><b data-u="d">00</b><small>ngày</small></div>
      <div><b data-u="h">00</b><small>giờ</small></div>
      <div><b data-u="m">00</b><small>phút</small></div>
      <div><b data-u="s">00</b><small>giây</small></div>
    </div>`;
  }

  function tick(el) {
    const target = new Date(el.dataset.cd).getTime();
    if (isNaN(target)) return;
    const diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 86400000),
          h = Math.floor(diff % 86400000 / 3600000),
          m = Math.floor(diff % 3600000 / 60000),
          s = Math.floor(diff % 60000 / 1000);
    const q = u => el.querySelector(`[data-u="${u}"]`);
    if (q('d')) q('d').textContent = String(d).padStart(2, '0');
    if (q('h')) q('h').textContent = String(h).padStart(2, '0');
    if (q('m')) q('m').textContent = String(m).padStart(2, '0');
    if (q('s')) q('s').textContent = String(s).padStart(2, '0');
  }

  function startCountdowns(root) {
    const list = root.querySelectorAll('[data-cd]');
    list.forEach(tick);
    if (root._cdTimer) clearInterval(root._cdTimer);
    root._cdTimer = setInterval(() => list.forEach(tick), 1000);
  }

  function petals(root) {
    const layer = root.querySelector('.petal-layer');
    if (!layer || layer.dataset.done) return;
    layer.dataset.done = '1';
    for (let i = 0; i < 16; i++) {
      const p = document.createElement('i');
      p.className = 'petal';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDuration = 9 + Math.random() * 10 + 's';
      p.style.animationDelay = (-Math.random() * 12) + 's';
      p.style.transform = `scale(${.6 + Math.random() * .9})`;
      p.style.opacity = .18 + Math.random() * .35;
      layer.appendChild(p);
    }
  }

  /* ---------- nhạc nền nhẹ (WebAudio, không cần file) ---------- */
  let audioCtx = null, musicTimer = null, musicGain = null, musicOn = false;
  function toggleMusic(btn) {
    if (musicOn) {
      musicOn = false;
      btn.classList.remove('on');
      if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
      if (musicGain) { try { musicGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + .4); } catch (e) {} }
      return false;
    }
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      musicGain = audioCtx.createGain();
      musicGain.gain.value = 0.05;
      musicGain.connect(audioCtx.destination);
      const notes = [523.25, 587.33, 659.25, 783.99, 880.0, 783.99, 659.25, 587.33];
      let i = 0;
      const play = () => {
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = 'sine';
        o.frequency.value = notes[i % notes.length];
        g.gain.setValueAtTime(0, audioCtx.currentTime);
        g.gain.linearRampToValueAtTime(.9, audioCtx.currentTime + .04);
        g.gain.exponentialRampToValueAtTime(.001, audioCtx.currentTime + 2.2);
        o.connect(g); g.connect(musicGain);
        o.start(); o.stop(audioCtx.currentTime + 2.3);
        i++;
      };
      play();
      musicTimer = setInterval(play, 1100);
      musicOn = true;
      btn.classList.add('on');
      return true;
    } catch (e) { return false; }
  }

  function icsFor(inv) {
    const dt = (inv.date || '').replace(/-/g, '');
    const [hh, mm] = (inv.time || '11:00').split(':');
    const start = `${dt}T${hh}${mm}00`;
    const body = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Hy Thu//Thiep cuoi//VI', 'BEGIN:VEVENT',
      `UID:${inv.id}@hythu`, `DTSTART:${start}`, 'DURATION:PT4H',
      `SUMMARY:Lễ cưới ${inv.groom || ''} & ${inv.bride || ''}`,
      `LOCATION:${(inv.venueName || '') + ' ' + (inv.venueAddress || '')}`,
      `DESCRIPTION:${(inv.story || '').replace(/\n/g, ' ')}`,
      'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');
    return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(body);
  }

  function qrFor(inv) {
    if (!inv.gift || !inv.gift.account || !inv.gift.bank) return '';
    const note = encodeURIComponent(inv.gift.note || `Mung cuoi ${inv.groom || ''} ${inv.bride || ''}`);
    return `https://img.vietqr.io/image/${encodeURIComponent(inv.gift.bank)}-${encodeURIComponent(inv.gift.account)}-compact2.png?amount=0&addInfo=${note}&accountName=${encodeURIComponent(inv.gift.holder || '')}`;
  }

  function render(root, inv, opts = {}) {
    const t = HYTHU.byId(inv.template);
    root.style.cssText = themeVars(t);
    root.classList.add('inv');
    const photos = (inv.photos && inv.photos.length ? inv.photos : ['assets/img/vo-chong-1.webp']);
    const cover = inv.cover || photos[0];
    const guest = opts.guest || '';
    const dateTxt = HYTHU.fmtDate(inv.date);
    const lunar = inv.lunar || (inv.date ? HYTHU.lunarText(inv.date) : '');
    const target = inv.date ? `${inv.date}T${inv.time || '11:00'}:00` : '';
    const wishes = (HYTHU.store.wishes(inv.id) || []).concat(DEFAULT_WISHES).slice(0, 6);
    const rsvps = HYTHU.store.rsvps(inv.id) || [];
    const qr = qrFor(inv);

    root.innerHTML = `
    <div class="cover" data-cover>
      <div class="cover-bg"><img src="${esc(cover)}" alt="Ảnh cưới"></div>
      <div class="cover-in">
        <div class="kicker">${esc(inv.kicker || 'Wedding Invitation')}</div>
        <h1>${esc(inv.groom || 'Chú rể')}<span class="amp">&</span>${esc(inv.bride || 'Cô dâu')}</h1>
        <div class="date">${esc(dateTxt)}${inv.time ? ' · ' + esc(inv.time) : ''}</div>
        <div class="venue">${esc(inv.venueName || '')}</div>
        ${target ? countdownHTML(target) : ''}
        ${guest ? `<div class="guest-line">Kính mời ${esc(guest)}</div>` : ''}
        <button class="open-btn" data-open>Mở thiệp ${ICON.heart}</button>
      </div>
    </div>

    <section class="sect">
      <div class="narrow">
        <div class="inv-head">
          <div class="kicker">Trân trọng kính mời</div>
          <h2>Lễ <em>thành hôn</em></h2>
        </div>
        <div class="invite-text">
          <div class="fam">Ông bà<br><b>${esc(inv.groomFamily || 'Nhà trai')}</b></div>
          <div class="fam" style="font-size:13px;opacity:.7">và</div>
          <div class="fam">Ông bà<br><b>${esc(inv.brideFamily || 'Nhà gái')}</b></div>
          <div class="couple">${esc(inv.groom || '')}<em>&</em>${esc(inv.bride || '')}</div>
          <div class="when">
            ${esc(inv.ceremony || 'Hôn lễ được cử hành tại')}
            <b>${esc(inv.venueName || '')}</b>
            <span>${esc(inv.venueAddress || '')}</span>
          </div>
          <div class="when" style="margin-top:16px">
            <b>${esc(dateTxt)}${inv.time ? ' — ' + esc(inv.time) : ''}</b>
            <span style="opacity:.7">${esc(lunar)}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="sect" style="background:var(--soft)">
      <div class="narrow">
        <div class="inv-head"><div class="kicker">Album</div><h2>Chuyện <em>chúng mình</em></h2></div>
        <div class="album">
          ${photos.map(p => `<img src="${esc(p)}" alt="Ảnh cưới" loading="lazy">`).join('')}
        </div>
        ${inv.story ? `<p class="story-text" style="margin-top:28px">“${esc(inv.story)}”</p>` : ''}
      </div>
    </section>

    <section class="sect">
      <div class="narrow">
        <div class="inv-head"><div class="kicker">Thông tin</div><h2>Ngày <em>trọng đại</em></h2></div>
        <div class="event-card">
          <div class="ico">${ICON.cal}</div>
          <h3>${esc(dateTxt)}</h3>
          <div class="time">${esc(inv.time || '')}${lunar ? ' · ' + esc(lunar) : ''}</div>
          <div class="where"><b>${esc(inv.venueName || '')}</b>${esc(inv.venueAddress || '')}</div>
          <div class="actions">
            ${inv.mapUrl ? `<a class="mini-btn solid" href="${esc(inv.mapUrl)}" target="_blank" rel="noopener">${ICON.pin} Chỉ đường</a>` : ''}
            <a class="mini-btn" href="${icsFor(inv)}" download="thiep-cuoi.ics">${ICON.cal} Lưu lịch</a>
          </div>
        </div>
      </div>
    </section>

    <section class="sect" style="background:var(--soft)">
      <div class="narrow">
        <div class="inv-head"><div class="kicker">Xác nhận</div><h2>Bạn sẽ <em>đến chứ?</em></h2></div>
        <form class="rsvp-form" data-rsvp>
          <div class="row">
            <label>Tên của bạn</label>
            <input name="name" required placeholder="Nguyễn Văn A" value="${esc(guest)}">
          </div>
          <div class="row">
            <label>Bạn tham dự được không?</label>
            <div class="radio-row">
              <label><input type="radio" name="attend" value="yes" checked><span>Sẽ đến</span></label>
              <label><input type="radio" name="attend" value="no"><span>Tiếc quá, không đến</span></label>
            </div>
          </div>
          <div class="row">
            <label>Số người đi cùng</label>
            <select name="count">
              <option value="1">1 người</option><option value="2">2 người</option>
              <option value="3">3 người</option><option value="4">4 người</option><option value="5">5 người</option>
            </select>
          </div>
          <div class="row">
            <label>Lời chúc (không bắt buộc)</label>
            <textarea name="text" placeholder="Chúc hai bạn trăm năm hạnh phúc..."></textarea>
          </div>
          <button class="btn-inv" type="submit">Gửi xác nhận</button>
          <div class="rsvp-done" style="display:none;text-align:center;padding:10px 0 0;font-size:14px;color:var(--accent);font-weight:600">
            Đã gửi, cảm ơn bạn rất nhiều!
          </div>
          <div style="text-align:center;font-size:12.5px;opacity:.6;margin-top:12px">
            ${rsvps.filter(r => r.attend === 'yes').length + 23} khách sẽ đến · ${rsvps.filter(r => r.attend === 'no').length + 6} khách báo vắng
          </div>
        </form>

        <div class="wishes" data-wishes>
          ${wishes.map(w => `<div class="wish"><div class="who"><span>${esc((w.name || '?').charAt(0))}</span>${esc(w.name)}</div><p>${esc(w.text)}</p><small>${esc(w.t || 'Vừa xong')}</small></div>`).join('')}
        </div>
      </div>
    </section>

    <section class="sect">
      <div class="narrow">
        <div class="inv-head"><div class="kicker">Mừng cưới</div><h2>Hộp <em>quà</em></h2></div>
        ${qr ? `<div class="gift-card">
          <img class="qr" src="${qr}" alt="QR mừng cưới" loading="lazy">
          <div class="bank">${esc(inv.gift.bank)} · ${esc(inv.gift.holder || '')}</div>
          <div class="acc">${esc(inv.gift.account)}</div>
          <div class="holder">Quét mã bằng app ngân hàng để mừng cưới</div>
        </div>` : `<div class="gift-card"><div class="ico" style="margin:0 auto 12px;width:46px;height:46px;border-radius:50%;background:var(--soft);display:grid;place-items:center;color:var(--accent)">${ICON.gift}</div><p style="font-size:14px;opacity:.7">Sự có mặt của bạn là món quà lớn nhất.</p></div>`}
      </div>
    </section>

    <div class="inv-footer">
      <div class="mono">${esc(inv.groom || '')} & ${esc(inv.bride || '')}</div>
      <div>${esc(dateTxt)} · ${esc(inv.venueName || '')}</div>
      <div style="margin-top:10px;opacity:.6">Thiệp cưới online — Hỷ Thư</div>
    </div>

    <button class="music-btn" data-music aria-label="Bật nhạc">${ICON.music}</button>
    <div class="petal-layer"></div>
    `;

    // sự kiện
    const openBtn = root.querySelector('[data-open]');
    const coverEl = root.querySelector('[data-cover]');
    if (openBtn) {
      openBtn.addEventListener('click', () => {
        coverEl.style.transition = 'opacity .7s ease, transform .7s ease';
        coverEl.style.opacity = '0';
        coverEl.style.transform = 'translateY(-20px)';
        setTimeout(() => { coverEl.style.display = 'none'; }, 700);
        window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
        const m = root.querySelector('[data-music]');
        if (m && inv.music !== 'none') toggleMusic(m);
      });
    }

    const musicBtn = root.querySelector('[data-music]');
    if (musicBtn) musicBtn.addEventListener('click', () => toggleMusic(musicBtn));

    const form = root.querySelector('[data-rsvp]');
    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const fd = new FormData(form);
        const name = (fd.get('name') || '').toString().trim();
        if (!name) return;
        const rec = { name, attend: fd.get('attend'), count: fd.get('count'), text: fd.get('text') || '', at: Date.now() };
        HYTHU.store.addRsvp(inv.id, rec);
        if (rec.text) HYTHU.store.addWish(inv.id, { name, text: rec.text, t: 'Vừa xong' });
        form.querySelector('.rsvp-done').style.display = 'block';
        if (rec.text) {
          const list = root.querySelector('[data-wishes]');
          const d = document.createElement('div');
          d.className = 'wish';
          d.innerHTML = `<div class="who"><span>${esc(name.charAt(0))}</span>${esc(name)}</div><p>${esc(rec.text)}</p><small>Vừa xong</small>`;
          list.prepend(d);
        }
        form.querySelector('button[type=submit]').textContent = 'Đã gửi ✓';
      });
    }

    startCountdowns(root);
    petals(root);
  }

  global.Invite = { render, ICON, esc };
})(window);
