/* 소식 데이터. 새 소식은 맨 위에 한 항목만 추가하면 됨(최신순 유지).
   필드: date(표시용), type(award·talk·paper·event, 필터·색), label(날짜 옆 문구), title,
   sub(강조 한 줄, 선택), body(HTML, 선택), imgs([[파일, 대체텍스트], ...]),
   link({href, qr, label, aria}, 선택).
   날짜 규칙: 학회·행사·수상은 개최일, 논문 출간은 홈페이지 게시일.
   캐러셀에는 전부 들어가고(오른쪽으로 넘기면 과거까지), '모든 소식' 목록은 연도별로 한눈에 보기용. */
window.LAB_NEWS = [
  { date: '2026.12.12', type: 'talk', label: '학술대회 발표',
    title: '수도권 마약 범죄의 결정요인:|약물 유형별 GeoShapley 분석',
    body: '2026년 한국지도학회 추계학술대회|(12.12, 고려대학교)<br>석사과정 이재은 학생 발표 ·|공동저자 임창민',
    imgs: [['img/news_carto_2612_1.jpg', '2026년 한국지도학회 추계학술대회 발표, 마약류 사범 단속인원 추이 슬라이드'],
           ['img/news_carto_2612_2.jpg', '2026년 한국지도학회 추계학술대회 발표, 발생 핫스팟 분석 방법 슬라이드']] },
  { date: '2026.12.03', type: 'award', label: '수상',
    title: '2026년 2학기 국립공주대학교|캡스톤디자인 경진대회 금상',
    sub: '“은퇴 후 여기어때”',
    body: '부모님 동네가 살기 좋은지 확인하고,|더 편한 동네를 전국에서 찾아 주는 웹앱<br>지리학과 학부생 팀|(지도교수 임창민)',
    imgs: [['img/news_capstone_2612.jpg', '2026년 2학기 캡스톤디자인 경진대회 금상과 은상 수상 팀 단체 사진'],
           ['img/news_app_retire.jpg', '은퇴 후 여기어때 웹앱 첫 화면']],
    link: { href: 'https://dahye135.github.io/retire-yeogi/', qr: 'img/qr_retire.svg', label: '결과물 보기', aria: '결과물 보기, 은퇴 후 여기어때 웹앱 새 창' } },
  { date: '2026.12.03', type: 'award', label: '수상',
    title: '2026년 2학기 국립공주대학교|캡스톤디자인 경진대회 은상',
    sub: '“닿는 날:|공주시 보건지소 진료일 배분 시뮬레이션”',
    body: '실제 공주시 자료로 만든 교육 프로그램<br>지리학과 학부생 팀|(지도교수 임창민)',
    imgs: [['img/news_capstone_2612.jpg', '2026년 2학기 캡스톤디자인 경진대회 금상과 은상 수상 팀 단체 사진'],
           ['img/news_app_geoleobom.jpg', '닿는 날 교육 프로그램 첫 화면, 공주시 3D 지도']],
    link: { href: 'https://geoleobom.kr/', qr: 'img/qr_geoleobom.svg', label: '결과물 보기', aria: '결과물 보기, 닿는 날 교육 프로그램 새 창' } },
  { date: '2026.12.03', type: 'award', label: '수상',
    title: '2026 학생 연구동아리 밀알두레|연구결과 발표회|우수 포스터상',
    sub: '연구 주제 ·|교통약자의 이동권 보장을 위한|신관캠퍼스 배리어프리 환경 조성',
    body: '지리학과 연구동아리 ‘따뜻한 사람들’<br>조수민, 김영웅, 곽성민, 임민혁, 이재은|(지도교수 임창민)',
    imgs: [['img/news_milal_2612_1.jpg', '2026 밀알두레 연구결과 발표회 우수 포스터상 시상'],
           ['img/news_milal_2612_2.jpg', '우수 포스터상 시상 무대 전경']] },
  { date: '2026.11.14', type: 'talk', label: '학술대회 발표',
    title: '캠퍼스는 누구에게나 열려 있는가:|포용도시 지표의 대학 캠퍼스 적용 및 분석',
    body: '2026년 한국도시지리학회 추계학술대회|(11.14, 경북대학교)<br>학부 4학년 조수민 학생 발표 ·|공동저자 김영웅, 곽성민, 임창민',
    imgs: [['img/news_urbanf_2611_1.jpg', '2026년 한국도시지리학회 추계학술대회 발표, 격자별 캠퍼스 핫스팟 분석 슬라이드'],
           ['img/news_urbanf_2611_2.jpg', '2026년 한국도시지리학회 추계학술대회 발표, 보행로 포용성 평가기준 슬라이드']] },
  { date: '2026.11.12', type: 'talk', label: '학술대회 발표',
    title: '코로나19 전후 우울감의 공간 분포 변화:|공간패널모형과|다중 스케일 지리가중회귀의 적용',
    body: '2026년 한국지리정보학회 추계학술대회|(11.12, 제주대학교)<br>석사과정 이재은 학생 발표 ·|공동저자 임민혁, 임창민',
    imgs: [['img/news_kagis_2611_1.jpg', '2026년 한국지리정보학회 추계학술대회 발표, 제목 슬라이드'],
           ['img/news_kagis_2611_2.jpg', '2026년 한국지리정보학회 추계학술대회 발표, 시기별 핫스팟과 콜드스팟 지도 슬라이드']] },
  { date: '2026.10.12', type: 'paper', label: '첫 논문 출간',
    title: '코로나19 전후 우울감의 공간 분포 변화:|공간패널모형과|다중 스케일 지리가중회귀의 적용',
    sub: '석사과정 이재은 학생의 첫 학술지 논문입니다.|축하합니다.',
    body: '한국지리학회지 15(3), 477-497<br>제1저자 이재은 ·|제2저자 임창민 ·|교신저자 김영호',
    imgs: [['img/news_jakg_2609_2.jpg', '한국지리학회지 15권 3호 게재 논문 첫 페이지'],
           ['img/news_jakg_2609_1.jpg', '한국지리학회지 게재 논문의 그림, 코로나19 전후 시기별 우울감경험률 분포']],
    link: { href: 'https://journal.koreangeography.or.kr/articles/article/KeBe/', qr: 'img/qr_jakg.svg', label: '논문 보기', aria: '논문 보기, 한국지리학회지 논문 페이지 새 창' } },
  { date: '2026.09.03', type: 'award', label: '수상',
    title: '2026 국립공주대학교|캡스톤디자인 경진대회 금상',
    sub: '“모두를 위한 이동환경 구축:|공주대 신관캠퍼스 배리어 프리 지도 제작”',
    body: '지리학과 학부생|김영웅, 곽성민, 조수민, 이소현, 임민혁<br>(지도교수 임창민)',
    imgs: [['img/news_capstone_1.jpg', '2026 국립공주대학교 캡스톤디자인 경진대회 금상 수상, 시상식'],
           ['img/news_capstone_2.jpg', '2026 국립공주대학교 캡스톤디자인 경진대회 금상, 포스터와 상장']],
    link: { href: 'https://knu-bfmap.com/', qr: 'img/qr_bfmap.svg', label: '결과물 보기', aria: '결과물 보기, 공주대 신관캠퍼스 배리어프리맵 새 창' } },
  { date: '2026.06.24 - 27', type: 'event', label: '하계 워크샵',
    title: '2026 하계 워크샵 ·|중국 다롄',
    body: '고려대학교 지리교육과|김영호 교수 연구팀과 공동 진행',
    imgs: [['img/news_dalian_1.jpg', '2026 하계 워크샵, 중국 다롄'],
           ['img/news_dalian_2.jpg', '2026 하계 워크샵, 고려대 연구팀과 공동 진행']] },
  { date: '2026.05.30', type: 'talk', label: '학술대회 발표',
    title: '코로나19로 인한 우울감 경험률의|시공간적 구조 변화:|공간패널모형과 MGTWR의 연계 적용',
    body: '2026년 한국지도학회 춘계학술대회<br>제1저자 이재은 ·|교신저자 임창민',
    imgs: [['img/news_carto_2605.jpg', '2026년 한국지도학회 춘계학술대회 발표']] },
  { date: '2026.04.25', type: 'talk', label: '학술대회 발표',
    title: '우울감의 시공간적 패턴과|도시지역 구조 요인 분석:|공간패널모형 분석',
    body: '2026년 한국도시지리학회 춘계학술대회<br>제1저자 이재은 ·|교신저자 임창민',
    imgs: [['img/news_urban_2604.jpg', '2026년 한국도시지리학회 춘계학술대회 발표']] },
];

(function () {
  const NEWS = window.LAB_NEWS || [];
  const EAGER = 3; /* 앞의 몇 장만 바로 로드, 나머지는 lazy */
  const TYPES = { award: '수상', talk: '학술대회', paper: '논문', event: '행사' };
  const prize = t => t.replace(/(금상|은상)/g, '<em class="prize">$1</em>'); /* 수상 등급만 빨간 글씨 */
  /* '|'로 나눈 구절은 한 덩어리로 줄바꿈(구절 중간에서 끊기지 않음). <br>은 강제 줄바꿈 */
  const ph = t => t.split('<br>').map(seg => seg.includes('|')
    ? seg.split('|').map(x => `<span class="ph">${x.trim()}</span>`).join(' ') : seg).join('<br>');
  const fmt = t => prize(ph(t));
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const media = (n, k) => {
    const lz = k < EAGER ? '' : ' loading="lazy"';
    if (n.imgs.length === 1) return `<img src="${n.imgs[0][0]}" alt="${esc(n.imgs[0][1])}"${lz}>`;
    const imgs = n.imgs.map((m, i) => `<img src="${m[0]}"${i ? '' : ' class="on"'} alt="${esc(m[1])}"${lz}>`).join('');
    const dots = n.imgs.map((_, i) => `<i${i ? '' : ' class="on"'}></i>`).join('');
    return `<div class="imgswap">${imgs}<div class="idots">${dots}</div></div>`;
  };
  const qr = l => `<a class="nqr" href="${l.href}" target="_blank" rel="noopener" aria-label="${esc(l.aria)}">` +
    `<img src="${l.qr}" alt="QR 코드, ${esc(l.label)}"><b>${l.label} ↗</b></a>`;
  const text = n => {
    const sub = n.sub ? `<p class="ptitle">${ph(n.sub)}</p>` : '';
    if (!n.body) return sub;
    return n.link ? `${sub}<div class="nrow"><p>${ph(n.body)}</p>${qr(n.link)}</div>` : `${sub}<p>${ph(n.body)}</p>`;
  };
  const card = (n, k) => `<div class="card news-card" data-type="${n.type}">${media(n, k)}<div class="nbody">` +
    `<div class="date"><i class="tdot t-${n.type}" aria-hidden="true"></i>${n.date} · ${n.label}</div>` +
    `<h4>${fmt(n.title)}</h4>${text(n)}</div></div>`;

  const track = document.querySelector('#news .car-track');
  if (track) track.innerHTML = NEWS.map(card).join('');

  /* ---- 모든 소식: 연도별 목록 + 종류 필터 ---- */
  const box = document.querySelector('#news .news-all');
  if (!box) return;
  const btn = box.querySelector('.news-more');
  const panel = box.querySelector('.news-all-body');
  const list = box.querySelector('.news-list');
  const filt = box.querySelector('.news-filter');
  btn.querySelector('.cnt').textContent = `${NEWS.length}건`;

  const row = n => {
    const link = n.link ? `<a class="nx-link" href="${n.link.href}" target="_blank" rel="noopener">${n.link.label} ↗</a>` : '';
    const sub = n.sub ? `<p class="ptitle">${ph(n.sub)}</p>` : '';
    const body = n.body ? `<p>${ph(n.body)}</p>` : '';
    return `<details class="nitem" data-type="${n.type}"><summary>` +
      `<span class="nd">${n.date}</span><span class="nt t-${n.type}">${TYPES[n.type]}</span>` +
      `<span class="nti">${fmt(n.title)}</span></summary><div class="nx">${sub}${body}${link}</div></details>`;
  };
  const years = [...new Set(NEWS.map(n => n.date.slice(0, 4)))];
  list.innerHTML = years.map(y => {
    const items = NEWS.filter(n => n.date.startsWith(y));
    return `<div class="nyear" data-year="${y}"><div class="ny">${y}</div>${items.map(row).join('')}</div>`;
  }).join('');

  const counts = Object.keys(TYPES).map(k => [k, NEWS.filter(n => n.type === k).length]).filter(([, c]) => c);
  filt.innerHTML = [['all', NEWS.length], ...counts].map(([k, c], i) =>
    `<button type="button" class="nchip${k === 'all' ? '' : ' t-' + k}" data-type="${k}" aria-pressed="${i === 0}">` +
    `${k === 'all' ? '전체' : TYPES[k]} <span>${c}</span></button>`).join('');
  filt.addEventListener('click', e => {
    const b = e.target.closest('.nchip');
    if (!b) return;
    const t = b.dataset.type;
    filt.querySelectorAll('.nchip').forEach(x => x.setAttribute('aria-pressed', x === b));
    list.querySelectorAll('.nitem').forEach(it => { it.hidden = t !== 'all' && it.dataset.type !== t; });
    list.querySelectorAll('.nyear').forEach(y => { y.hidden = !y.querySelector('.nitem:not([hidden])'); });
  });

  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', open);
    panel.hidden = !open;
  });
})();
