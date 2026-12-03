/* Hỷ Thư — dữ liệu mẫu thiệp & tiện ích dùng chung */
const HYTHU = (() => {
  const themes = {
    'moc-thu':      { bg:'#F3ECE3', ink:'#3B2F26', accent:'#A9713F', soft:'#E7DAC9', motif:'paper' },
    'hoai-niem':    { bg:'#F2EADF', ink:'#3A322B', accent:'#8C6A4F', soft:'#E5D8C7', motif:'paper' },
    'hong-phan':    { bg:'#F6EBE7', ink:'#4A2E31', accent:'#C25C6B', soft:'#F0D7D9', motif:'floral' },
    'sen-hac':      { bg:'#ECE7DF', ink:'#33342E', accent:'#7A8B6B', soft:'#DDD8CB', motif:'ink' },
    'huong-cang':   { bg:'#8E0C14', ink:'#FFF3E4', accent:'#E8C77A', soft:'#A81824', motif:'lantern', dark:true },
    'hy-su-vintage':{ bg:'#F7F0E3', ink:'#43392C', accent:'#A6834C', soft:'#EADFC8', motif:'gold' },
    'ky-vat':       { bg:'#FFFFFF', ink:'#2E2A28', accent:'#9C7B5A', soft:'#F1EDE7', motif:'minimal' },
    'nhung-do':     { bg:'#5C1220', ink:'#FBE9E6', accent:'#E3A96A', soft:'#74182A', motif:'velvet', dark:true },
    'nhung-hy':     { bg:'#8E1B26', ink:'#FFF1E6', accent:'#EDC98A', soft:'#A62834', motif:'lantern', dark:true },
    'o-liu':        { bg:'#F4F2E8', ink:'#3A3A2E', accent:'#7E8B62', soft:'#E7E5D6', motif:'garden' },
    'dong-co':      { bg:'#FFFFFF', ink:'#33402F', accent:'#7C9A5B', soft:'#EDF2E6', motif:'garden' },
    'vintage-1':    { bg:'#F5EAD7', ink:'#463A2A', accent:'#A67C46', soft:'#EBDCC2', motif:'gold' },
    'do-son':       { bg:'#B3262E', ink:'#FFF4EC', accent:'#F0C97F', soft:'#C63A42', motif:'lantern', dark:true },
    'tap-chi':      { bg:'#F3EFE5', ink:'#2B2823', accent:'#B04A5A', soft:'#E8E2D4', motif:'editorial' },
    'tap-chi-2':    { bg:'#F1E7D5', ink:'#2E2A24', accent:'#A9553F', soft:'#E6D9C2', motif:'editorial' },
    'ngoc-trai':    { bg:'#F6EFE4', ink:'#3A3330', accent:'#B9938B', soft:'#EFE3D8', motif:'pearl' },
    'kem-sua':      { bg:'#F5EEE3', ink:'#4A3B33', accent:'#C98F72', soft:'#EFE1D3', motif:'paper' },
    'luc-bao':      { bg:'#123D31', ink:'#F0F7EF', accent:'#DCC08A', soft:'#1B4E40', motif:'ink', dark:true },
    'bien-hen':     { bg:'#E4EEF0', ink:'#223B44', accent:'#2F7E93', soft:'#D3E5E9', motif:'beach' },
    'thuoc-phim':   { bg:'#161412', ink:'#F4EDE3', accent:'#D6B173', soft:'#241F1B', motif:'film', dark:true },
    'song-hy-kim':  { bg:'#7A1512', ink:'#FFF2E2', accent:'#E9C479', soft:'#8E1F1A', motif:'double', dark:true },
    'keo-ngot':     { bg:'#BDEDD9', ink:'#23483C', accent:'#E86A8B', soft:'#A9E3CB', motif:'candy' },
    'hoang-gia':    { bg:'#0E0D0B', ink:'#F5EEDD', accent:'#D8B25E', soft:'#1C1A15', motif:'royal', dark:true },
    'sao-bang':     { bg:'#1B1450', ink:'#F2EFFF', accent:'#B7A6FF', soft:'#2A2170', motif:'star', dark:true },
    'thien-ha':     { bg:'#090B18', ink:'#E9EEFF', accent:'#8FB6FF', soft:'#141A33', motif:'star', dark:true },
    'vang-do':      { bg:'#F6EEDF', ink:'#4A2F2A', accent:'#9E3B3B', soft:'#EDE0CB', motif:'gold' },
    'tinh-khoi':    { bg:'#FBF7F2', ink:'#3B3330', accent:'#C9A0A6', soft:'#F3E8E5', motif:'floral' },
    'hy-do':        { bg:'#8F2424', ink:'#FFF3E6', accent:'#EDCB86', soft:'#A32F2F', motif:'double', dark:true },
    'sen-hong':     { bg:'#F6E6E1', ink:'#4A2F33', accent:'#C4717F', soft:'#EFD4D0', motif:'floral' },
    'toi-gian':     { bg:'#FFFFFF', ink:'#22201F', accent:'#8A7C6A', soft:'#F2EFEA', motif:'minimal' },
    'vuon-xuan':    { bg:'#E6EBDD', ink:'#33402E', accent:'#7E9B63', soft:'#DCE4D0', motif:'garden' },
    'dem-sao':      { bg:'#141B30', ink:'#EAF0FF', accent:'#A9C0FF', soft:'#1E2743', motif:'star', dark:true },
    'giay-xua':     { bg:'#EADCC3', ink:'#453626', accent:'#9B7245', soft:'#DDCBA9', motif:'paper' },
    'anh-dao':      { bg:'#FBE4E8', ink:'#4B3038', accent:'#D7738A', soft:'#F6D3DA', motif:'floral' },
    'ngoc-bich':    { bg:'#0F4C3A', ink:'#EAF6EF', accent:'#D9C182', soft:'#175C48', motif:'ink', dark:true },
    'vom-dat':      { bg:'#F3E7DA', ink:'#43342B', accent:'#B08258', soft:'#E8D6C3', motif:'paper' },
    'nang-ha':      { bg:'#FFF3C9', ink:'#4A3E20', accent:'#D99B2B', soft:'#FBE7A8', motif:'garden' },
    'bien-ngoc':    { bg:'#D9F4F2', ink:'#1F4045', accent:'#2E8C93', soft:'#C3E9E7', motif:'beach' },
    'mau-don':      { bg:'#FFF9F7', ink:'#4A3238', accent:'#C96A85', soft:'#F7E7EC', motif:'floral' },
    'tu-dang':      { bg:'#EFE7FB', ink:'#3B2F4E', accent:'#8C6BC4', soft:'#E2D6F6', motif:'floral' },
    'macaron':      { bg:'#FFF8EE', ink:'#3E3540', accent:'#E08A9B', soft:'#FBEBDD', motif:'candy' }
  };

  const raw = [
    ['moc-thu','Mộc Thư','Hiện đại',0,276,1,'free'],
    ['hoai-niem','Hoài Niệm','Hiện đại',2,181,1,'free'],
    ['hong-phan','Hồng Phấn','Hoa lá',1,461,0,'free'],
    ['sen-hac','Sen Hạc','Truyền thống',3,363,0,'free'],
    ['huong-cang','Hương Cảng Hỷ Sự','Truyền thống',4,135,0,'free'],
    ['hy-su-vintage','Hỷ Sự Vintage','Hoa lá',8,55,0,'free'],
    ['ky-vat','Kỷ Vật','Hoa lá',26,44,0,'free'],
    ['nhung-do','Nhung Đỏ','Hoa lá',5,135,0,'free'],
    ['nhung-hy','Nhung Hỷ','Truyền thống',7,135,0,'free'],
    ['o-liu','Ô Liu','Hiện đại',25,60,0,'free'],
    ['dong-co','Đồng Cỏ','Hiện đại',11,51,0,'free'],
    ['vintage-1','Vintage 1 · Hỷ Sự Xưa','Truyền thống',12,48,0,'free'],
    ['do-son','Đỏ Son','Truyền thống',13,47,0,'free'],
    ['tap-chi','Tạp Chí','Hiện đại',9,51,0,'free'],
    ['tap-chi-2','Tạp Chí 2','Hiện đại',24,33,0,'free'],
    ['ngoc-trai','Ngọc Trai','Hiện đại',18,32,0,'free'],
    ['kem-sua','Kem Sữa','Hiện đại',14,30,0,'free'],
    ['luc-bao','Lục Bảo','Truyền thống',15,29,0,'free'],
    ['bien-hen','Biển Hẹn','Hiện đại',16,28,0,'free'],
    ['thuoc-phim','Thước Phim','Hiện đại',17,26,0,'free'],
    ['song-hy-kim','Song Hỷ Kim','Truyền thống',19,25,0,'free'],
    ['keo-ngot','Kẹo Ngọt','Hiện đại',20,24,0,'basic'],
    ['hoang-gia','Hoàng Gia','Truyền thống',21,23,0,'free'],
    ['sao-bang','Sao Băng','Hiện đại',22,22,0,'free'],
    ['thien-ha','Thiên Hà','Hiện đại',23,21,0,'free'],
    ['vang-do','Vang Đỏ','Hoa lá',6,20,0,'free'],
    ['tinh-khoi','Tinh Khôi','Hoa lá',10,19,0,'free'],
    ['hy-do','Hỷ Đỏ','Truyền thống',27,18,0,'basic'],
    ['sen-hong','Sen Hồng','Truyền thống',28,17,0,'free'],
    ['toi-gian','Tối Giản','Hiện đại',29,16,0,'free'],
    ['vuon-xuan','Vườn Xuân','Hoa lá',30,15,0,'free'],
    ['dem-sao','Đêm Sao','Hiện đại',31,14,0,'free'],
    ['giay-xua','Giấy Xưa','Truyền thống',32,13,0,'free'],
    ['anh-dao','Anh Đào','Hoa lá',33,12,0,'free'],
    ['ngoc-bich','Ngọc Bích','Truyền thống',34,11,0,'free'],
    ['vom-dat','Vòm Đất','Hiện đại',35,10,0,'free'],
    ['nang-ha','Nắng Hạ','Hoa lá',36,9,0,'free'],
    ['bien-ngoc','Biển Ngọc','Hiện đại',37,8,0,'free'],
    ['mau-don','Mẫu Đơn','Hoa lá',38,7,0,'basic'],
    ['tu-dang','Tử Đằng','Hoa lá',39,6,0,'free'],
    ['macaron','Macaron','Hiện đại',40,5,0,'free']
  ];

  const templates = raw.map(([id,name,cat,n,views,isNew,tier]) => {
    const t = themes[id] || {};
    return {
      id, name, cat, views, isNew: !!isNew, tier,
      img: n === 0 ? 'assets/img/cover.webp' : `assets/img/cover-${n}.webp`,
      bg: t.bg, ink: t.ink, accent: t.accent, soft: t.soft,
      motif: t.motif || 'paper', dark: !!t.dark
    };
  });

  const byId = id => templates.find(t => t.id === id) || templates[0];

  /* ---------- tiện ích ---------- */
  const VN = ['Giêng','Hai','Ba','Tư','Năm','Sáu','Bảy','Tám','Chín','Mười','Một','Chạp'];
  const CAN = ['Canh','Tân','Nhâm','Quý','Giáp','Ất','Bính','Đinh','Mậu','Kỷ'];
  const CHI = ['Thân','Dậu','Tuất','Hợi','Tý','Sửu','Dần','Mão','Thìn','Tỵ','Ngọ','Mùi'];

  function lunarText(iso) {
    if (!iso) return '';
    const d = new Date(iso + 'T00:00:00');
    if (isNaN(d)) return '';
    // Âm lịch gần đúng (thuật toán Jean Meeus rút gọn) — đủ để hiển thị
    const jd = Math.floor(d.getTime() / 86400000) + 2440588;
    const t = (jd - 2415021.076998695) / 29.530588853;
    const nm = Math.round(t);
    let day = jd - Math.floor(2415021.076998695 + nm * 29.530588853) + 1;
    let month = ((nm + 11) % 12) + 1;
    let year = d.getFullYear();
    if (month >= 11 && d.getMonth() < 1) year -= 1;
    const can = CAN[(year + 6) % 10], chi = CHI[(year + 8) % 12];
    return `Ngày ${day} tháng ${VN[month-1]} năm ${can} ${chi}`;
  }

  const fmtDate = iso => {
    if (!iso) return '';
    const d = new Date(iso + 'T00:00:00');
    if (isNaN(d)) return '';
    return `${String(d.getDate()).padStart(2,'0')}.${String(d.getMonth()+1).padStart(2,'0')}.${d.getFullYear()}`;
  };

  const b64e = obj => btoa(unescape(encodeURIComponent(JSON.stringify(obj)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  const b64d = str => {
    try {
      const s = str.replace(/-/g,'+').replace(/_/g,'/');
      return JSON.parse(decodeURIComponent(escape(atob(s))));
    } catch(e) { return null; }
  };

  /* ---------- kho dữ liệu (localStorage) ---------- */
  const KEY = 'hythu:v1';
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || { user:null, invites:[], wishes:{}, rsvp:{} }; }
    catch(e) { return { user:null, invites:[], wishes:{}, rsvp:{} }; }
  }
  function save(db) { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch(e){} }

  const store = {
    get db() { return load(); },
    login(email, pass) {
      const db = load();
      const users = db.users || {};
      const u = users[email];
      if (!u || u.pass !== pass) return null;
      db.user = email; save(db); return u;
    },
    register(name, email, pass) {
      const db = load();
      db.users = db.users || {};
      if (db.users[email]) return { error: 'exists' };
      db.users[email] = { name, email, pass, created: Date.now() };
      db.user = email; save(db); return db.users[email];
    },
    logout() { const db = load(); db.user = null; save(db); },
    current() { const db = load(); return db.user ? (db.users||{})[db.user] : null; },
    myInvites() {
      const db = load();
      return (db.invites||[]).filter(i => !db.user || i.owner === db.user || !i.owner);
    },
    upsert(invite) {
      const db = load();
      invite.owner = invite.owner || db.user || 'guest';
      invite.updated = Date.now();
      const i = (db.invites||[]).findIndex(x => x.id === invite.id);
      if (i >= 0) db.invites[i] = invite; else (db.invites = db.invites||[]).push(invite);
      save(db); return invite;
    },
    getInvite(id) { return (load().invites||[]).find(x => x.id === id); },
    deleteInvite(id) { const db = load(); db.invites = (db.invites||[]).filter(x => x.id !== id); save(db); },
    wishes(inviteId) {
      const db = load();
      return ((db.wishes||{})[inviteId] || []);
    },
    addWish(inviteId, wish) {
      const db = load();
      db.wishes = db.wishes || {};
      db.wishes[inviteId] = db.wishes[inviteId] || [];
      db.wishes[inviteId].unshift(wish);
      save(db);
    },
    rsvps(inviteId) {
      const db = load();
      return ((db.rsvp||{})[inviteId] || []);
    },
    addRsvp(inviteId, r) {
      const db = load();
      db.rsvp = db.rsvp || {};
      db.rsvp[inviteId] = db.rsvp[inviteId] || [];
      const idx = db.rsvp[inviteId].findIndex(x => x.name.toLowerCase() === r.name.toLowerCase());
      if (idx >= 0) db.rsvp[inviteId][idx] = r; else db.rsvp[inviteId].push(r);
      save(db);
    }
  };

  const demo = {
    id: 'demo-hoang-lan',
    template: 'tinh-khoi',
    groom: 'Minh Hoàng', bride: 'Ngọc Lan',
    groomFamily: 'Ông Nguyễn Văn Hùng', brideFamily: 'Ông Trần Văn Phúc',
    date: '2026-12-12', time: '11:00', lunar: '',
    venueName: 'Trung tâm Hội nghị Gia Định',
    venueAddress: 'Số 1 Nguyễn Văn Lượng, Gò Vấp, TP.HCM',
    mapUrl: 'https://maps.google.com/?q=Trung+tam+Hoi+nghi+Gia+Dinh',
    story: 'Chúng mình gặp nhau trong một buổi chiều mưa ở Sài Gòn, cùng trú mưa dưới mái hiên nhỏ. Bốn năm sau, vẫn dưới mái hiên ấy, anh đã trao chiếc nhẫn và hỏi một câu mà cả đời này em chỉ muốn trả lời một lần.',
    photos: ['assets/img/vo-chong-1.webp','assets/img/vo-chong-2.webp','assets/img/vo-chong-3.webp','assets/img/vo-chong-5.webp','assets/img/vo-chong-6.webp','assets/img/nhan-cuoi-1.webp'],
    cover: 'assets/img/vo-chong-1.webp',
    gift: { bank:'VCB', account:'0123456789', holder:'NGUYEN MINH HOANG', note:'Mừng cưới Hoàng & Lan' },
    guests: [],
    owners: { groom:'Nhà trai', bride:'Nhà gái' }
  };

  return { templates, themes, byId, lunarText, fmtDate, b64e, b64d, store, demo };
})();
