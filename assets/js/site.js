/* Hỷ Thư — tương tác chung */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  // header shadow
  const hd = $('.site-header');
  if (hd) {
    const onScroll = () => hd.classList.toggle('scrolled', window.scrollY > 12);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  }

  // mobile menu
  const burger = $('.burger');
  if (burger) {
    burger.addEventListener('click', () => {
      let m = $('.mobile-menu');
      if (!m) {
        m = document.createElement('div');
        m.className = 'mobile-menu';
        m.style.cssText = 'position:fixed;inset:72px 0 auto;background:#FBF7F2;border-bottom:1px solid rgba(43,36,51,.1);padding:18px 24px 24px;z-index:59;display:grid;gap:4px;box-shadow:0 20px 40px -30px rgba(0,0,0,.4)';
        m.innerHTML = `
          <a href="mau.html" style="padding:12px 0;font-weight:500">Mẫu thiệp</a>
          <a href="index.html#features" style="padding:12px 0;font-weight:500">Tính năng</a>
          <a href="index.html#pricing" style="padding:12px 0;font-weight:500">Bảng giá</a>
          <a href="trinh-chieu.html" style="padding:12px 0;font-weight:500">Trình chiếu</a>
          <a href="dang-nhap.html" style="padding:12px 0;font-weight:500">Đăng nhập</a>
          <a href="tao-thiep.html" class="btn btn-primary" style="margin-top:10px">Tạo thiệp miễn phí</a>`;
        document.body.appendChild(m);
        m.addEventListener('click', e => { if (e.target.tagName === 'A') m.remove(); });
      } else { m.remove(); }
    });
  }

  // reveal on scroll
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: .12, rootMargin: '0px 0px -40px' }) : null;
  $$('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));

  // faq
  $$('.qa button').forEach(btn => {
    btn.addEventListener('click', () => {
      const qa = btn.closest('.qa');
      const wasOpen = qa.classList.contains('open');
      $$('.qa.open').forEach(x => x.classList.remove('open'));
      if (!wasOpen) qa.classList.add('open');
    });
  });

  // steps
  const steps = $$('.step');
  if (steps.length) {
    steps.forEach(s => s.addEventListener('click', () => {
      steps.forEach(x => x.classList.remove('active'));
      s.classList.add('active');
      const img = $('.steps-visual img');
      if (img && s.dataset.shot) img.src = s.dataset.shot;
    }));
  }

  // template rail drag scroll
  $$('.rail').forEach(rail => {
    let down = false, startX = 0, startLeft = 0;
    rail.addEventListener('mousedown', e => { down = true; startX = e.pageX; startLeft = rail.scrollLeft; });
    ['mouseup', 'mouseleave'].forEach(ev => rail.addEventListener(ev, () => down = false));
    rail.addEventListener('mousemove', e => {
      if (!down) return;
      rail.scrollLeft = startLeft - (e.pageX - startX);
    });
  });

  // user state in header
  const user = HYTHU.store.current && HYTHU.store.current();
  const loginLink = $('.hd-actions .login');
  if (loginLink && user) {
    loginLink.textContent = user.name || 'Tài khoản';
    loginLink.href = 'quan-ly.html';
  }
})();
