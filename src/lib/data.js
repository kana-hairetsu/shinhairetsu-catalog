import raw from '../data/layouts.csv?raw';
import genres from '../data/genres.json';

/** 引用符・改行・BOM を扱う最小のCSVパーサ */
function parseCsv(text) {
  const s = text.replace(/^\uFEFF/, '');
  const rows = [];
  let row = [], cell = '', q = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) {
      if (c === '"') { if (s[i + 1] === '"') { cell += '"'; i++; } else q = false; }
      else cell += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\r') { /* 読み飛ばす */ }
    else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += c;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  const head = rows.shift();
  return rows.filter(r => r.some(v => v !== ''))
             .map(r => Object.fromEntries(head.map((h, i) => [h, (r[i] ?? '').trim()])));
}

function shape(r) {
  return {
    ...r,
    year: r.year ? Number(r.year) : null,
    keymapRows: r.keymap ? r.keymap.split('|') : null,
    keymapSubRows: r.keymap_sub ? r.keymap_sub.split('|') : null,
    // 詳細ページにだけ載せる追加のレイヤー。「見出し^段|段|…」を ; で区切って並べる
    keymapMore: r.keymap_more
      ? r.keymap_more.split(';').filter(x => x.includes('^')).map(x => {
          const [title, rows] = x.split('^');
          return { title: title.trim(), rows: rows.split('|') };
        })
      : [],
    // 一覧カードに出すシフト方式。長い場合だけ shift_short に省略形を書く
    shiftShort: r.shift_short || r.shift,
    resourceList: r.resources
      ? r.resources.split(';').filter(Boolean).map(x => {
          const [title, href] = x.split('^');
          return { title: (title || '').trim(), href: (href || '').trim() };
        })
      : [],
    // status=draft の配列は詳細ページだけを作り、一覧・掲載数・前後リンクには出さない（作者確認用）
    draft: r.status === 'draft',
    aimIndex: r.q13 === '' ? null : Number(r.q13),
    learnIndex: r.q21 === '' ? null : Number(r.q21),
  };
}

export const GENRES = genres;
export const LAYOUTS = parseCsv(raw).map(shape);
/** 一覧に載せる配列（下書きを除く） */
export const LISTED = LAYOUTS.filter(l => !l.draft);

/** 掲載中の配列の「最終更新日」のうち、いちばん新しい日付（トップページの「◯◯現在」に使う） */
export const LATEST_UPDATE = (() => {
  const key = s => {
    const m = /(\d{4})年(\d{1,2})月(\d{1,2})日/.exec(s ?? '');
    return m ? +m[1] * 10000 + +m[2] * 100 + +m[3] : 0;
  };
  return LISTED.map(l => l.updated).filter(s => key(s))
    .sort((a, b) => key(b) - key(a))[0] ?? '';
})();

const collator = new Intl.Collator('ja');

/** ジャンル別・五十音順。掲載順はここだけで決まる */
export function byGenre() {
  return GENRES.map(g => ({
    ...g,
    layouts: LISTED.filter(l => l.genre === g.id).sort((a, b) => collator.compare(a.kana, b.kana)),
  }));
}

export function genreOf(id) {
  return GENRES.find(g => g.id === id) ?? { id, name: id, color: '#5E6167', desc: '' };
}

/** 同じジャンル内の前後（五十音順）。端では null */
export function neighbours(layout) {
  // 下書きのページからは前後の掲載中の配列へ進めるが、掲載中のページから下書きへは進まない
  const list = LAYOUTS.filter(l => l.genre === layout.genre && (!l.draft || l.id === layout.id))
                      .sort((a, b) => collator.compare(a.kana, b.kana));
  const i = list.findIndex(l => l.id === layout.id);
  return { prev: list[i - 1] ?? null, next: list[i + 1] ?? null };
}

/** proxy が「主催者」なら、主催者が公式資料から要約した代理掲載 */
const isOrganizer = l => l.proxy === '主催者';

/** 各設問の下に出す出典表記。代理入力なら入力者名を名乗る */
export function attribution(l) {
  if (isOrganizer(l)) return '作者の公式資料（公式ページ・マニュアル・解説記事など）の記述を、主催者が要約したものです。';
  return l.proxy
    ? `代理入力者（${l.proxy}）からの申告によります。`
    : '作者ご本人による自己申告です。';
}

/** 本文末尾の注記 */
export function respondentNote(l) {
  if (isOrganizer(l)) return 'この配列は主催者が代理で掲載しています。各設問の回答は、作者の公式資料（公式ページ・マニュアル・解説記事など）の記述を主催者が要約したもので、作者ご本人のご回答ではありません。';
  return l.proxy
    ? `この配列の情報は代理入力者（${l.proxy}）にご回答いただいたものです。`
    : 'この配列の情報は作者ご本人にご回答いただいたものです。';
}

export const scaleLabels = {
  aim: ['速度を意識している', '快適さとの両立', '快適さを重視している'],
  learn: ['短め', '普通', '長め'],
};
