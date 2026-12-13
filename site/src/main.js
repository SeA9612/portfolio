import './base.css';
import './design.css';
import { portfolio } from './content.js';
import { initMotion, refreshMotion } from './motion.js';

const escape = (value = '') => String(value).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl = (value) => { try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) ? escape(url.href) : ''; } catch { return ''; } };
const projects = [...(portfolio.projects ?? [])].sort((a,b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
const categories = [...new Set(projects.map((p) => p.category))];
const categoryName = (id) => portfolio.categories?.find((category) => category.id === id)?.name ?? id;
const external = (url, text, cls = '') => safeUrl(url) ? `<a class="${cls}" href="${safeUrl(url)}" target="_blank" rel="noopener noreferrer">${text}<span class="sr-only"> (새 탭)</span></a>` : '';
const tags = (items, cls = 'tag-list') => `<ul class="${cls}" aria-label="사용 기술">${(items ?? []).map((t) => `<li>${escape(t)}</li>`).join('')}</ul>`;
const visualNumber = (p) => {
  if (/^[1-6]$/.test(String(p.visual))) return Number(p.visual);
  const text = `${p.id} ${p.title} ${p.category} ${(p.tags ?? []).join(' ')}`;
  if (/live2d|3d|캐릭터|게임|mahjong/i.test(text)) return 6;
  if (/android|kotlin|모바일|백업|backup/i.test(text)) return 4;
  if (/wpf|windows|screenpen|dock|top.bar|데스크톱/i.test(text)) return 2;
  if (/확장|extension|chrome|카드|hider/i.test(text)) return 5;
  if (/agent|에이전트|orca|orchestrat/i.test(text)) return 1;
  return 3;
};
const visual = (p) => `<div class="project-visual" data-visual="${visualNumber(p)}" aria-hidden="true"></div>`;
const projectCard = (p) => {
  const index = projects.indexOf(p);
  const featured = Boolean(p.featured);
  return `<article class="project-card${featured ? '' : ' project-card--compact'}" data-category="${escape(p.category)}" data-visual="${visualNumber(p)}" data-featured="${featured}" data-private="${p.visibility === 'private'}" data-reveal><button class="project-open" data-project="${index}" aria-label="${escape(p.title)} 프로젝트 상세 보기">${featured ? visual(p) : ''}<div class="project-body"><div class="project-meta"><p class="project-category">${escape(categoryName(p.category))}</p>${p.visibility === 'private' ? '<span class="project-badge">비공개 프로젝트</span>' : featured ? '<span class="project-badge featured-badge">대표 작업</span>' : '<span class="project-arrow" aria-hidden="true">↗</span>'}</div><h4 class="project-title">${escape(p.title)}</h4><p class="project-summary">${escape(p.summary)}</p>${tags(featured ? p.tags : p.tags?.slice(0, 3))}</div></button></article>`;
};
const projectGroup = (featured, title, id) => {
  const items = projects.filter((p) => Boolean(p.featured) === featured);
  return `<section class="project-group" aria-labelledby="${id}"><h3 id="${id}" class="project-group-title">${title} <span class="project-group-count">${items.length}</span></h3><div class="project-grid project-grid--${featured ? 'featured' : 'compact'}">${items.map(projectCard).join('')}</div></section>`;
};
const career = portfolio.career ?? [];
const careerNav = career.length ? '<a href="#career">경력</a>' : '';
const careerSection = career.length ? `
    <section id="career" class="section career-section" aria-labelledby="career-title">
      <div class="section-heading" data-reveal><div><p class="section-kicker">03 / EXPERIENCE</p><h2 id="career-title" class="section-title">걸어온 길<span>.</span></h2></div></div>
      <ol class="career-list">${career.map((item) => `<li class="career-item" data-reveal><p class="career-period">${escape(item.period)}</p><div class="career-body"><h3 class="career-role">${escape(item.role)}</h3><p class="career-org">${escape(item.org)}</p>${item.summary ? `<p class="career-summary">${escape(item.summary)}</p>` : ''}</div></li>`).join('')}</ol>
      <div class="career-extras">
        ${(portfolio.education ?? []).length ? `<div class="career-extra" data-reveal><h3 class="section-kicker">EDUCATION</h3>${portfolio.education.map((item) => `<div class="career-extra-item"><p class="career-period">${escape(item.period)}</p><h4 class="career-org">${escape(item.org)}</h4><p class="career-summary">${escape(item.detail)}</p></div>`).join('')}</div>` : ''}
        ${(portfolio.certifications ?? []).length ? `<div class="career-extra" data-reveal><h3 class="section-kicker">CERTIFICATION</h3>${portfolio.certifications.map((item) => `<div class="career-extra-item"><p class="career-period">${escape(item.date)}</p><h4 class="career-role">${escape(item.title)}</h4><p class="career-org">${escape(item.issuer)}</p></div>`).join('')}</div>` : ''}
      </div>
    </section>` : '';

document.querySelector('#app').innerHTML = `
  <header class="site-header">
    <a class="brand" href="#" aria-label="SeA9612 처음으로">SeA<span>9612</span><span class="brand-dot" aria-hidden="true">.</span></a>
    <nav class="desktop-nav" aria-label="주 메뉴"><a href="#work">프로젝트</a><a href="#about">소개</a>${careerNav}<a href="#contact">연결하기 <span aria-hidden="true">↗</span></a></nav>
    <button class="menu-toggle" aria-label="메뉴 열기" aria-controls="mobile-nav" aria-expanded="false"><span aria-hidden="true">☰</span></button>
    <nav id="mobile-nav" class="mobile-nav" aria-label="모바일 메뉴" hidden><a href="#work">프로젝트</a><a href="#about">소개</a>${careerNav}<a href="#contact">연결하기</a></nav>
  </header>
  <main id="main" tabindex="-1">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-copy" data-reveal><p class="hero-eyebrow"><span class="status-dot"></span> INDEPENDENT MAKER · SeA9612</p>
        <h1 id="hero-title" class="hero-title"><span>아이디어를</span><span>작동하는 것으로<span class="hero-period">.</span></span></h1>
        <p class="hero-description">${escape(portfolio.intro ?? portfolio.headline)}</p>
        <div class="hero-actions"><a class="button button-primary btn btn-primary" href="#work">만든 것들 보기 <span aria-hidden="true">↘</span></a>${external(portfolio.githubUrl,'GitHub <span aria-hidden="true">↗</span>','button button-secondary btn btn-secondary')}</div>
      </div>
      <div class="hero-art" aria-hidden="true" data-reveal></div>
      <div class="hero-meta"><span>생각하고, 만들고, 계속 고칩니다.</span><a href="#work" aria-label="프로젝트로 스크롤">SCROLL TO EXPLORE ↓</a></div>
    </section>
    <section id="work" class="section work-section" aria-labelledby="work-title">
      <div class="section-heading" data-reveal><div><p class="section-kicker">01 / SELECTED WORK</p><h2 class="section-title" id="work-title">호기심의 결과물<span>.</span></h2></div><p class="section-intro">작은 불편에서 시작한 도구부터<br>새로운 가능성을 탐색하는 실험까지.</p></div>
      <div class="work-toolbar"><div class="filter-list" role="group" aria-label="프로젝트 분야 필터"><button class="filter-button" data-filter="all" aria-pressed="true">전체 <span>${projects.length.toString().padStart(2,'0')}</span></button>${categories.map((c) => `<button class="filter-button" data-filter="${escape(c)}" aria-pressed="false">${escape(categoryName(c))}</button>`).join('')}</div><p class="section-count"><span class="project-count-live">${projects.length}</span> PROJECTS</p></div>
      <p class="sr-only" id="filter-status" role="status" aria-live="polite"></p>
      ${projectGroup(true, '대표 작업', 'featured-work-title')}
      ${projectGroup(false, '더 많은 작업', 'more-work-title')}
    </section>
    <section id="about" class="section about-section" aria-labelledby="about-title"><div class="section-heading" data-reveal><div><p class="section-kicker">02 / THE PERSON BEHIND</p><h2 id="about-title" class="section-title">만드는 사람<span>.</span></h2></div></div><div class="about-grid"><div class="about-copy" data-reveal><p class="about-lead">흥미가 생기면,<br>일단 만들어 봅니다.</p>${(portfolio.about ?? []).map((p) => `<p>${escape(p)}</p>`).join('')}<p class="about-signature">${escape(portfolio.handle ?? 'SeA9612')} <span> / MAKER</span></p></div><div class="about-toolbox" data-reveal><p class="section-kicker">TOOLS I BUILD WITH</p><div class="skills-grid">${(portfolio.skills ?? []).map((s,i) => `<div class="skill-chip"><span class="skill-index">${String(i+1).padStart(2,'0')}</span>${escape(s)}</div>`).join('')}</div><p class="toolbox-note">프로젝트에서 실제로 사용한 기술과 도구입니다.</p></div></div></section>
    ${careerSection}
    <section id="contact" class="section contact-section" aria-labelledby="contact-title" data-reveal><p class="section-kicker">04 / LET’S CONNECT</p><h2 id="contact-title" class="contact-title">다음 아이디어는<br>어디에서 시작될까요<span>?</span></h2><p class="contact-note">프로젝트의 코드와 최근 실험은 GitHub에서, 경력은 LinkedIn에서 만나볼 수 있습니다.<br>궁금한 점이나 함께 나누고 싶은 아이디어가 있다면 연결해 주세요.</p><div class="contact-links">${external(portfolio.githubUrl,'GitHub에서 만나기 <span aria-hidden="true">↗</span>','button button-primary btn btn-primary')}${portfolio.linkedinUrl ? external(portfolio.linkedinUrl,'LinkedIn ↗','button button-secondary btn btn-secondary') : ''}${portfolio.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(portfolio.email) ? `<a class="button button-secondary btn btn-secondary" href="mailto:${escape(portfolio.email)}">이메일 보내기 ↗</a>` : ''}</div></section>
  </main>
  <footer class="site-footer"><p>© ${new Date().getFullYear()} ${escape(portfolio.handle ?? 'SeA9612')}. Built with curiosity.</p><div class="footer-links"><a href="./privacy.html">개인정보 안내</a><a class="back-to-top" href="#">맨 위로 ↑</a></div></footer>
  <dialog class="project-dialog" aria-labelledby="dialog-title" aria-describedby="dialog-summary"><div class="dialog-content"><button class="dialog-close" aria-label="프로젝트 상세 닫기" autofocus>×</button><p class="section-kicker" id="dialog-category"></p><h2 id="dialog-title"></h2><p id="dialog-summary" class="dialog-summary"></p><p class="dialog-description"></p><div class="dialog-tags-container"></div><div class="project-links"></div></div></dialog>`;

const menuButton = document.querySelector('.menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
function closeMenu() { menuButton.setAttribute('aria-expanded','false'); menuButton.setAttribute('aria-label','메뉴 열기'); mobileNav.hidden = true; }
menuButton.addEventListener('click', () => { const open = menuButton.getAttribute('aria-expanded') !== 'true'; menuButton.setAttribute('aria-expanded',String(open)); menuButton.setAttribute('aria-label',open ? '메뉴 닫기' : '메뉴 열기'); mobileNav.hidden = !open; });
mobileNav.addEventListener('click', (event) => { if(event.target.closest('a')) closeMenu(); });
const header = document.querySelector('.site-header');
document.addEventListener('pointerdown', (event) => { if (!mobileNav.hidden && !header.contains(event.target)) closeMenu(); });
document.addEventListener('focusin', (event) => { if (!mobileNav.hidden && !header.contains(event.target)) closeMenu(); });
document.addEventListener('keydown',(event) => { if(event.key === 'Escape' && !mobileNav.hidden) { closeMenu(); menuButton.focus(); } });
matchMedia('(min-width: 769px)').addEventListener('change',(event) => { if(event.matches) closeMenu(); });
document.querySelectorAll('.filter-button').forEach((button) => button.addEventListener('click', () => {
  document.querySelectorAll('.filter-button').forEach((b) => b.setAttribute('aria-pressed',String(b === button)));
  let count = 0;
  document.querySelectorAll('.project-card').forEach((card) => { card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter; if(!card.hidden) count++; });
  document.querySelectorAll('.project-group').forEach((group) => {
    const visibleCount = group.querySelectorAll('.project-card:not([hidden])').length;
    group.hidden = visibleCount === 0;
    group.querySelector('.project-group-count').textContent = visibleCount;
  });
  document.querySelector('.project-count-live').textContent = count;
  document.querySelector('#filter-status').textContent = `${button.dataset.filter === 'all' ? '전체' : categoryName(button.dataset.filter)} 프로젝트 ${count}개 표시`;
  refreshMotion();
}));
const dialog = document.querySelector('.project-dialog');
let dialogTrigger = null;
let previousOverflow = '';
document.querySelectorAll('.project-open').forEach((button) => button.addEventListener('click', () => {
  const project = projects[Number(button.dataset.project)];
  document.querySelector('#dialog-category').textContent = `${categoryName(project.category)} / ${project.year ?? ''}`;
  document.querySelector('#dialog-title').textContent = project.title;
  document.querySelector('#dialog-summary').textContent = project.summary;
  document.querySelector('.dialog-description').textContent = project.description ?? project.summary;
  document.querySelector('.dialog-tags-container').innerHTML = `${project.highlights?.length ? `<h3 class="dialog-section-title">핵심 기능</h3><ul class="dialog-highlights">${project.highlights.map((item) => `<li>${escape(item)}</li>`).join('')}</ul>` : ''}<h3 class="dialog-section-title">사용 기술</h3>${tags(project.tags,'dialog-tags')}`;
  document.querySelector('.project-links').innerHTML = project.visibility === 'private' ? '<p class="project-private-note">개인 프로젝트의 공개 가능한 개요만 소개합니다. 저장소와 내부 자료는 공개하지 않습니다.</p>' : external(project.url,'GitHub 저장소 보기 ↗') + external(project.liveUrl,'사이트 열기 ↗');
  dialogTrigger = button;
  previousOverflow = document.body.style.overflow;
  dialog.showModal();
  dialog.scrollTop = 0;
  document.body.style.overflow = 'hidden';
}));
document.querySelector('.dialog-close').addEventListener('click',() => dialog.close());
dialog.addEventListener('click',(event) => { if(event.target === dialog) { const rect = dialog.getBoundingClientRect(); if(event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
dialog.addEventListener('close',() => {
  document.body.style.overflow = previousOverflow;
  if (dialogTrigger?.isConnected) dialogTrigger.focus({ preventScroll: true });
});
initMotion();
