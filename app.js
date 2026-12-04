// links.json 한 파일만 고치면 화면이 바뀐다. (빌드 없음)
const $ = (sel) => document.querySelector(sel);

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
  node.append(...children.flat().filter((c) => c != null));
  return node;
}

/** 링크 주소가 http(s) 일 때만 쓴다 (잘못 적은 값 방지) */
const safeUrl = (u) => (/^https?:\/\//i.test(u || '') ? u : '#');

let data = { categories: [], links: [] };
let active = 'all';

function card(link) {
  return el(
    'li',
    { class: 'card' },
    // 비공개 저장소는 링크 없이 이름과 "비공개" 표시만 보여 준다 (눌러도 남은 열 수 없으므로)
    link.private || !link.url
      ? el('div', { class: 'card-head' },
          el('span', { class: 'card-name' }, link.name || '(이름 없음)'),
          el('span', { class: 'card-url' }, el('span', { class: 'badge' }, '비공개'), ' 저장소라 소개만 보여요'),
        )
      : el('a', { href: safeUrl(link.url), target: '_blank', rel: 'noopener' },
          el('span', { class: 'card-name' }, link.name || '(이름 없음)'),
          el('span', { class: 'card-url' }, link.url.replace(/^https?:\/\/(www\.)?/, '')),
        ),
    link.description ? el('p', { class: 'card-desc' }, link.description) : null,
    link.tags?.length ? el('ul', { class: 'tags' }, link.tags.map((t) => el('li', {}, t))) : null,
  );
}

function render() {
  const q = $('#q').value.trim().toLowerCase();
  const match = (l) => !q || [l.name, l.description, l.url, ...(l.tags || [])].join(' ').toLowerCase().includes(q);
  const cats = data.categories.filter((c) => active === 'all' || c.id === active);
  const list = $('#list');
  list.replaceChildren();
  let total = 0;
  for (const c of cats) {
    const items = data.links.filter((l) => l.category === c.id && match(l));
    total += items.length;
    if (!items.length && (q || active === 'all')) continue;
    list.append(
      el('section', { class: 'group' },
        el('h2', {}, c.name, el('span', { class: 'num' }, String(items.length))),
        items.length ? el('ul', { class: 'cards' }, items.map(card)) : el('p', { class: 'empty' }, '아직 없어요. links.json 에 추가해 보세요.'),
      ),
    );
  }
  $('#count').textContent = q ? `"${q}" ${total}개` : `${total}개`;
  if (!total && q) list.append(el('p', { class: 'empty' }, '찾는 링크가 없어요.'));
}

function tabs() {
  const all = [{ id: 'all', name: '전체' }, ...data.categories];
  $('#tabs').replaceChildren(
    ...all.map((c) =>
      el('button', { type: 'button', 'aria-pressed': String(c.id === active), onclick: () => ((active = c.id), tabs(), render()) }, c.name),
    ),
  );
}

try {
  data = await (await fetch('links.json', { cache: 'no-cache' })).json();
  if (data.title) {
    $('#title').textContent = data.title;
    document.title = data.title;
  }
  $('#intro').textContent = data.intro || '';
  tabs();
  render();
  $('#q').addEventListener('input', render);
} catch {
  $('#list').replaceChildren(el('p', { class: 'empty' }, 'links.json 을 읽지 못했어요. 쉼표·따옴표가 빠졌는지 확인해 주세요.'));
}
