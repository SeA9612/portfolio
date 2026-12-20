import { serviceData } from './content.js';
import { initMotion } from './motion.js';

const { service, scenarios, tracks, categories, cases, career, credentials, commitments, privacyNote } = serviceData;
const motion = initMotion();

const byId = (id) => document.getElementById(id);
const setText = (id, value) => { byId(id).textContent = value; };

function element(tag, attributes, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  node.append(...children);
  return node;
}

function button(className, label, action, attributes = {}) {
  const node = element('button', { type: 'button', class: className, ...attributes }, label);
  node.addEventListener('click', action);
  return node;
}

function setExternalLink(link, url) {
  const valid = typeof url === 'string' && URL.canParse(url) && ['https:', 'http:'].includes(new URL(url).protocol);
  link.hidden = !valid;
  link.style.display = valid ? '' : 'none';
  if (valid) link.href = url;
  else link.removeAttribute('href');
}

const listItems = (items) => items.map((item) => element('li', {}, item));
const caseById = new Map(cases.map((project) => [project.id, project]));
const selectedRefs = new Set();
const trackPills = new Map();
const refPills = new Map();
const caseRefButtons = new Map();
let activeScenario = scenarios[0];
let activeTrack = tracks[0];

function updateBrief(animate = true) {
  const references = [...selectedRefs].map((id) => caseById.get(id).title);
  const note = byId('builder-note').value.trim();
  byId('scope-brief').value = [
    `${service.handle} 서비스 도입 요청서`,
    `도입 트랙 · ${activeTrack.name}`,
    '희망 산출물',
    ...activeTrack.deliverables.map((item) => `- ${item}`),
    '',
    `참고 사례 · ${references.join(', ') || '선택 없음'}`,
    `해결하고 싶은 상황 · ${note || '추후 협의'}`,
  ].join('\n');
  setText('output-meta', `${activeTrack.name} · 참고 ${references.length}건`);
  setText('brief-feedback', '');
  if (animate) motion.flashBrief(byId('builder-output'));
}

function selectTrack(track) {
  activeTrack = track;
  for (const [id, pill] of trackPills) pill.setAttribute('aria-pressed', id === track.id);
  updateBrief();
}

function selectReference(id, selected = !selectedRefs.has(id)) {
  if (!caseById.has(id)) return;
  if (selected) selectedRefs.add(id);
  else selectedRefs.delete(id);
  refPills.get(id).setAttribute('aria-pressed', selected);
  caseRefButtons.get(id)?.setAttribute('aria-pressed', selected);
  updateBrief();
}

function goToBuilder() {
  if (location.hash === '#builder') byId('builder').scrollIntoView();
  else location.hash = '#builder';
  byId('builder-title').focus({ preventScroll: true });
}

setText('hero-kicker', service.kicker || service.badge);
setText('hero-headline', service.headline);
setText('hero-subheadline', service.subheadline);
setText('nav-status', service.statusLine);
byId('hero-metrics').append(...service.metrics.map(({ label, value }) => (
  element('div', { class: 'metric-pill' }, element('dt', {}, label), element('dd', {}, value))
)));

const stage = byId('console-stage');
const scenarioTabs = scenarios.map((scenario, index) => button('scenario-tab', scenario.painShort || scenario.painLabel, () => {
  showScenario(index);
}, {
  id: `scenario-tab-${scenario.id}`,
  role: 'tab',
  'aria-controls': stage.id,
  'aria-label': scenario.painShort ? `${scenario.painShort} · ${scenario.painLabel}` : scenario.painLabel,
}));

function showScenario(index, animate = true) {
  activeScenario = scenarios[index];
  scenarioTabs.forEach((tab, tabIndex) => {
    tab.setAttribute('aria-selected', tabIndex === index);
    tab.tabIndex = tabIndex === index ? 0 : -1;
  });
  stage.setAttribute('aria-labelledby', scenarioTabs[index].id);
  setText('stage-title', activeScenario.solutionTitle);
  setText('stage-summary', activeScenario.solutionSummary);
  byId('stage-evidence').replaceChildren(...listItems(activeScenario.evidence));
  const image = byId('stage-img');
  image.src = activeScenario.preview;
  image.alt = `${activeScenario.solutionTitle} 실제 화면`;
  setText('stage-caption', activeScenario.caption);
  setExternalLink(byId('stage-live-link'), activeScenario.liveUrl);
  if (animate) motion.transitionStage(stage);
}

byId('scenario-tabs').append(...scenarioTabs);
byId('scenario-tabs').addEventListener('keydown', (event) => {
  const index = scenarioTabs.indexOf(event.target);
  if (index < 0) return;
  const nextIndex = {
    ArrowLeft: (index + scenarioTabs.length - 1) % scenarioTabs.length,
    ArrowRight: (index + 1) % scenarioTabs.length,
    Home: 0,
    End: scenarioTabs.length - 1,
  }[event.key];
  if (!Number.isInteger(nextIndex)) return;
  event.preventDefault();
  showScenario(nextIndex);
  scenarioTabs[nextIndex].focus();
});
showScenario(0, false);

byId('builder-title').tabIndex = -1;
byId('stage-to-builder').addEventListener('click', (event) => {
  event.preventDefault();
  selectReference(activeScenario.projectId, true);
  goToBuilder();
});

byId('tracks-grid').append(...tracks.map((track) => element('article', { class: 'track-card' },
  element('span', { class: 'track-code' }, track.code),
  element('h3', { class: 'track-name' }, track.name),
  element('p', { class: 'track-tagline' }, track.tagline),
  element('p', { class: 'track-tagline' }, track.description),
  element('ul', { class: 'track-deliverables' }, ...listItems(track.deliverables)),
  button('btn-ghost track-cta', '이 트랙으로 도입 설계', () => {
    selectTrack(track);
    goToBuilder();
  }, { 'aria-label': `${track.name} 트랙으로 도입 설계` }),
)));

const statusLabels = { live: 'LIVE', public: '공개', private: '비공개' };

function caseDetail(project) {
  if (project.status === 'private') {
    return element('div', { class: 'case-detail-box' },
      element('p', { class: 'case-private-note' }, `비공개 개요 · ${project.summary}`),
    );
  }

  const detail = element('div', { class: 'case-detail-box' },
    element('dl', { class: 'case-dl' }, ...[
      ['개요', project.summary],
      ['문제', project.problem],
      ['해결', project.solution],
      ['근거', element('ul', { class: 'case-evidence-list' }, ...listItems(project.evidence))],
    ].map(([label, value]) => element('div', { class: 'case-dl-row' },
      element('dt', {}, label), element('dd', {}, value),
    ))),
  );

  const links = element('div', { class: 'case-links' });
  for (const [label, url] of [['라이브 보기 ↗', project.liveUrl], ['저장소 보기 ↗', project.repoUrl]]) {
    const link = element('a', { class: 'btn-ghost', target: '_blank', rel: 'noopener noreferrer' }, label);
    setExternalLink(link, url);
    if (!link.hidden) links.append(link);
  }
  if (links.childElementCount) detail.append(links);

  return detail;
}

function caseRow(project) {
  const drawer = element('div', { class: 'case-drawer', id: `case-detail-${project.id}`, hidden: '' }, caseDetail(project));
  const detailsButton = button('btn-ghost', '상세 보기', () => {
    drawer.hidden = !drawer.hidden;
    detailsButton.setAttribute('aria-expanded', !drawer.hidden);
    detailsButton.textContent = drawer.hidden ? '상세 보기' : '상세 닫기';
  }, { 'aria-expanded': false, 'aria-controls': drawer.id });
  const refButton = button('btn-ghost select-pill', '참고로 담기', () => selectReference(project.id), {
    'aria-pressed': selectedRefs.has(project.id),
  });
  caseRefButtons.set(project.id, refButton);
  return element('article', { class: 'case-row' },
    element('div', { class: 'case-summary-bar' },
      element('span', { class: 'case-status', 'data-status': project.status }, statusLabels[project.status]),
      element('div', { class: 'case-main' },
        element('h3', { class: 'case-title' }, project.title),
        element('p', { class: 'case-line' }, project.line),
        element('ul', { class: 'case-tags' }, ...listItems(project.tags)),
      ),
      element('div', { class: 'case-actions' }, detailsButton, refButton),
    ),
    drawer,
  );
}

const filterButtons = new Map(categories.map(({ id, label }) => [id,
  button('case-filter-btn', label, () => filterCases(id), { 'aria-pressed': false }),
]));

function filterCases(filter) {
  for (const [id, filterButton] of filterButtons) filterButton.setAttribute('aria-pressed', filter === id);
  const projects = cases.filter((project) => (
    filter === 'all' || (filter === 'live' ? project.status === 'live' : project.category === filter)
  ));
  caseRefButtons.clear();
  byId('case-list').replaceChildren(...projects.map(caseRow));
  setText('case-counter', `${projects.length} / ${cases.length}건`);
}

byId('case-filters').append(...filterButtons.values());
filterCases('all');

byId('career-rail').append(...career.map(({ period, role, org, summary }) => element('li', { class: 'career-item' },
  element('span', { class: 'career-period' }, period),
  element('div', {},
    element('strong', { class: 'career-role' }, role),
    element('span', { class: 'career-org' }, org),
    ...(summary ? [element('p', { class: 'career-summary' }, summary)] : []),
  ),
)));
byId('cred-list').append(...credentials.map(({ label, value }) => element('div', { class: 'cred-row' },
  element('dt', {}, label), element('dd', {}, value),
)));
byId('commitment-list').append(...commitments.map(({ title, body }) => element('li', { class: 'commitment-item' },
  element('strong', {}, title), body,
)));

for (const track of tracks) {
  trackPills.set(track.id, button('select-pill', track.name, () => selectTrack(track), {
    'aria-pressed': track === activeTrack,
  }));
}
byId('builder-tracks').append(...trackPills.values());

const referenceIds = new Set([
  ...scenarios.map(({ projectId }) => projectId),
  ...tracks.flatMap(({ sampleIds }) => sampleIds),
  ...caseById.keys(),
]);
for (const id of referenceIds) {
  if (!caseById.has(id)) continue;
  refPills.set(id, button('select-pill', caseById.get(id).title, () => selectReference(id), {
    'aria-pressed': false,
  }));
}
byId('builder-refs').append(...refPills.values());

byId('builder-note').addEventListener('input', () => updateBrief());
byId('copy-brief-btn').addEventListener('click', async () => {
  const brief = byId('scope-brief');
  const value = brief.value;
  try {
    await navigator.clipboard.writeText(value);
    if (value === brief.value) setText('brief-feedback', '도입 요청서를 복사했습니다.');
  } catch {
    brief.focus();
    brief.select();
    setText('brief-feedback', '요청서가 선택되었습니다. 복사 단축키나 메뉴를 사용하세요.');
  }
});

setExternalLink(byId('builder-github'), service.links.github);
setExternalLink(byId('builder-linkedin'), service.links.linkedin);
setText('footer-privacy', privacyNote);
byId('footer-nav').append(
  ...[...document.querySelectorAll('.svc-links a')].map((link) => (
    element('a', { href: link.getAttribute('href') }, link.textContent)
  )),
  element('a', { href: '#builder' }, '도입 설계'),
  element('a', { href: '#top' }, '맨 위로 ↑'),
);
updateBrief(false);
