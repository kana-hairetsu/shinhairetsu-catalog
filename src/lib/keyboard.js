/**
 * 物理キーボードの定義。typing-distance の「使えるキーID」に対応する。
 *   指キー   1234567890-= qwertyuiop[] asdfghjkl;' zxcvbnm,./
 *   親指キー henkan / kana / lthumb / muhenkan / rthumb / space
 *   シフト   lshift / rshift
 */
const FINGER = [
  { row: 0, x: 0.00, keys: [...'1234567890-='] },
  { row: 1, x: 0.38, keys: [...'qwertyuiop[]'] },
  { row: 2, x: 0.66, keys: [...'asdfghjkl;\''] },
  { row: 3, x: 1.04, keys: [...'zxcvbnm,./'] },
];

/** 既定の刻印。配列側で割り当てがなければ、これを薄い色で出す */
/* シフトと親指キーは文字段の下に1段まとめる。
   文字段の並びを崩さないため、また使わない配列では段ごと省くため。 */
const EXTRA_KEYS = [
  { id: 'lshift',   row: 4, x: 0.00,  w: 2.2, cap: 'Shift' },
  { id: 'lthumb',   row: 4, x: 2.40,  w: 1.4, cap: '親指左' },
  { id: 'muhenkan', row: 4, x: 3.80,  w: 1.4, cap: '無変換' },
  { id: 'space',    row: 4, x: 5.20,  w: 2.6, cap: '空白' },
  { id: 'henkan',   row: 4, x: 7.80,  w: 1.4, cap: '変換' },
  { id: 'kana',     row: 4, x: 9.20,  w: 1.4, cap: 'かな' },
  { id: 'rthumb',   row: 4, x: 10.60, w: 1.4, cap: '親指右' },
  { id: 'rshift',   row: 4, x: 12.00, w: 2.2, cap: 'Shift' },
];

/** カラムスタッガード：列ごとに縦へずらす量。中指列が最も高く、小指列が低い */
const COL_Y = [0.16, 0, -0.20, -0.06, 0.10, 0.10, -0.06, -0.20, 0, 0.16, 0.24, 0.30];

/**
 * グリップ（左右5キーずつの専用機）。左は外側から、右は内側から並べるので、
 * 画面上は左右とも「外側＝小指、内側＝親指」になる。
 * 親指のキーは最も内側にあるため、1段下げて描く。
 */
const GRIP_KEYS = [
  { id: 'l1', x: 0.0, y: 0, finger: '小指',   hand: 'L' },
  { id: 'l2', x: 1.0, y: 0, finger: '薬指',   hand: 'L' },
  { id: 'l3', x: 2.0, y: 0, finger: '中指',   hand: 'L' },
  { id: 'l4', x: 3.0, y: 0, finger: '人差指', hand: 'L' },
  { id: 'l5', x: 4.0, y: 1, finger: '親指',   hand: 'L' },
  { id: 'r1', x: 5.4, y: 1, finger: '親指',   hand: 'R' },
  { id: 'r2', x: 6.4, y: 0, finger: '人差指', hand: 'R' },
  { id: 'r3', x: 7.4, y: 0, finger: '中指',   hand: 'R' },
  { id: 'r4', x: 8.4, y: 0, finger: '薬指',   hand: 'R' },
  { id: 'r5', x: 9.4, y: 0, finger: '小指',   hand: 'R' },
];

/**
 * 速記（メジロ式）。左右とも「# S T/K Y/N I/A U」を2段に並べ、親指に n・t・k の3キー。
 * #・S・U（右は *・S・U）は2段ぶんの縦長キー。右手は左右対称に、内側の U から並ぶ。
 * キーIDは手（L/R）＋キー名。Ploverのストローク表記（TAk-SAn など）の文字と同じ。
 * 親指キーは指キーの下にまとめ、n（横2u）を上段、t・k を下段に置く。
 */
const STENO_KEYS = [
  { id: 'L#', x: 0,   y: 0, h: 2, hand: 'L' },
  { id: 'LS', x: 1,   y: 0, h: 2, hand: 'L' },
  { id: 'LT', x: 2,   y: 0, hand: 'L' }, { id: 'LK', x: 2, y: 1, hand: 'L' },
  { id: 'LY', x: 3,   y: 0, hand: 'L' }, { id: 'LN', x: 3, y: 1, hand: 'L' },
  { id: 'LI', x: 4,   y: 0, hand: 'L' }, { id: 'LA', x: 4, y: 1, hand: 'L' },
  { id: 'LU', x: 5,   y: 0, h: 2, hand: 'L' },
  { id: 'Ln', x: 4,   y: 2.25, w: 2, hand: 'L', thumb: true },
  { id: 'Lt', x: 4,   y: 3.25, hand: 'L', thumb: true },
  { id: 'Lk', x: 5,   y: 3.25, hand: 'L', thumb: true },
  { id: 'RU', x: 6.6, y: 0, h: 2, hand: 'R' },
  { id: 'RI', x: 7.6, y: 0, hand: 'R' }, { id: 'RA', x: 7.6, y: 1, hand: 'R' },
  { id: 'RY', x: 8.6, y: 0, hand: 'R' }, { id: 'RN', x: 8.6, y: 1, hand: 'R' },
  { id: 'RT', x: 9.6, y: 0, hand: 'R' }, { id: 'RK', x: 9.6, y: 1, hand: 'R' },
  { id: 'RS', x: 10.6, y: 0, h: 2, hand: 'R' },
  { id: 'R*', x: 11.6, y: 0, h: 2, hand: 'R' },
  { id: 'Rn', x: 6.6, y: 2.25, w: 2, hand: 'R', thumb: true },
  { id: 'Rk', x: 6.6, y: 3.25, hand: 'R', thumb: true },
  { id: 'Rt', x: 7.6, y: 3.25, hand: 'R', thumb: true },
];
/* 配列図の keymap に書く順。左手は「#STKNYIAUntk」、右手は「STKNYIAUntk*」で、
   Ploverのストローク表記と同じ並び */
const STENO_LEFT = ['L#', 'LS', 'LT', 'LK', 'LN', 'LY', 'LI', 'LA', 'LU', 'Ln', 'Lt', 'Lk'];
const STENO_RIGHT = ['RS', 'RT', 'RK', 'RN', 'RY', 'RI', 'RA', 'RU', 'Rn', 'Rt', 'Rk', 'R*'];

export const KEY_UNIT = 29.4;
/** ホームポジションの目印（QWERTYの F・J にある突起）。配列図・ヒートマップ・動画で共通 */
export const HOMING = new Set(['f', 'j']);
/** 目印の線の座標。キーの下端近くに短い横線を引く（x, y, w, H はキーの描画位置と大きさ） */
export const homingBar = (x, y, w, H) => ({
  x1: (x + w / 2 - 4.5).toFixed(1), x2: (x + w / 2 + 4.5).toFixed(1),
  y1: (y + H - 3).toFixed(1), y2: (y + H - 3).toFixed(1),
});
export const KEY_SIZE = 27;
/** キーの描画上の高さ。縦長キー（速記の S・U など）は h 段ぶんになる */
export const keyHeight = k => (k.h ?? 1) * KEY_UNIT - (KEY_UNIT - KEY_SIZE);
export const GEOMETRIES = ['row', 'ortho', 'column', 'grip', 'steno'];
export const STENO_IDS = STENO_KEYS.map(k => k.id);
export const GRIP_IDS = GRIP_KEYS.map(k => k.id);
export const GRIP_HAND = Object.fromEntries(GRIP_KEYS.map(k => [k.id, k.hand]));
export const GRIP_THUMBS = GRIP_KEYS.filter(k => k.finger === '親指').map(k => k.id);
export const DEFAULT_CAPS = {
  // 数字段は物理キーの刻印をそのまま薄く出す。割り当てがあればそちらが優先される
  ...Object.fromEntries(FINGER[0].keys.map(id => [id, id])),
  ...Object.fromEntries(EXTRA_KEYS.map(k => [k.id, k.cap])),
};

/**
 * 物理キーの位置を決める。配列図・ヒートマップ・動画がすべてこれを使うので、
 * geometry を変えれば3つとも同じ並びになる。
 *   row    … ロウスタッガード（一般的なJIS/USキーボード）
 *   ortho  … オーソリニア（格子状）
 *   column … カラムスタッガード（列ごとに上下がずれる）
 *
 * 指キー（文字キー）は常に全部描く。使用頻度や割り当ての有無では省かない。
 * extras … 追加で描くキーID（lshift / henkan など）。使う配列でだけ現れる
 */
export function placeKeys(geometry = 'row', { extras = [] } = {}) {
  if (geometry === 'grip') {
    return GRIP_KEYS.map((k, i) => ({
      id: k.id, row: k.y, col: i, w: 1, x: k.x, y: k.y,
      finger: k.finger, hand: k.hand,
    }));
  }
  if (geometry === 'steno') {
    return STENO_KEYS.map((k, i) => ({
      id: k.id, row: Math.floor(k.y), col: i, w: k.w ?? 1, h: k.h ?? 1, x: k.x, y: k.y,
      hand: k.hand, thumb: !!k.thumb,
    }));
  }
  const stagger = geometry === 'row';
  const colY = geometry === 'column' ? COL_Y : null;
  const want = new Set(extras);
  const keys = [];

  FINGER.forEach(({ row, x: off, keys: ids }) => {
    ids.forEach((id, c) => {
      keys.push({
        id, row, col: c, w: 1,
        x: +((stagger ? off : 0) + c).toFixed(3),
        y: +(row + (colY ? (colY[c] ?? 0) : 0)).toFixed(3),
      });
    });
  });

  EXTRA_KEYS.forEach(k => {
    if (!want.has(k.id)) return;
    keys.push({ id: k.id, row: k.row, col: null, w: k.w, x: k.x, y: k.row });
  });

  // A の左（CapsLock の位置）。左右対称キーボードの左端の列に文字を置く配列で使う
  if (want.has('caps')) {
    keys.push({
      id: 'caps', row: 2, col: null, w: 1,
      x: +((stagger ? FINGER[2].x : 0) - 1).toFixed(3),
      y: +(2 + (colY ? colY[0] : 0)).toFixed(3),
    });
  }

  // 中指列やShiftが枠の外へ出るので、左上が 0 になるよう全体をずらす
  const minX = Math.min(...keys.map(k => k.x));
  const minY = Math.min(...keys.map(k => k.y));
  keys.forEach(k => {
    k.x = +(k.x - minX).toFixed(3);
    k.y = +(k.y - minY).toFixed(3);
  });
  return keys;
}

/** その配列が実際に使うキーだけを、追加分として拾う */
function extrasFrom(...maps) {
  const ids = new Set();
  if (maps.some(m => m && m.caps !== undefined)) ids.add('caps');
  EXTRA_KEYS.forEach(k => {
    if (maps.some(m => m && m[k.id] !== undefined)) ids.add(k.id);
  });
  return [...ids];
}

/** 指キーの段ごとの列数を、実際に使う範囲まで伸ばす */
function colsFrom(...maps) {
  return FINGER.map(({ row, keys: ids }) => {
    let last = [11, 10, 10, 10][row] - 1;
    ids.forEach((id, c) => {
      if (maps.some(m => m && m[id] !== undefined && m[id] !== '')) last = Math.max(last, c);
    });
    return last + 1;
  });
}

/**
 * 段ごとの印字文字列から配列図を組み立てる。
 *   rows    … 段ごとの印字（例 "1234567890/"）。段ごとに長さが違ってよい。
 *             5段目を書くとスペースキーの印字になる
 *   subRows … 裏レイヤー（シフト同時押し）の印字。省略可
 */
/**
 * 段の文字列をキーごとの印字に分ける。1文字＝1キーが基本で、
 * 2文字以上を1つのキーに刷りたいときは {ます} のように波括弧で囲む。
 */
export function cells(row) {
  const out = [];
  const chars = [...(row ?? '')];
  for (let i = 0; i < chars.length; i++) {
    if (chars[i] === '{') {
      const j = chars.indexOf('}', i + 1);
      if (j > i) { out.push(chars.slice(i + 1, j).join('')); i = j; continue; }
    }
    out.push(chars[i]);
  }
  return out;
}

export function buildBoard({ rows, subRows = null, geometry = 'row' }) {
  if (!rows || !rows.length) return null;

  // グリップは2段だけ。1段目に左手5キー、2段目に右手5キーの印字を書く
  if (geometry === 'grip') {
    const left = [...(rows[0] ?? '')];
    const right = [...(rows[1] ?? '')];
    const sub = { L: [...((subRows && subRows[0]) ?? '')], R: [...((subRows && subRows[1]) ?? '')] };
    return placeKeys('grip').map(k => {
      const n = Number(k.id[1]) - 1;
      const l = (k.hand === 'L' ? left : right)[n] ?? '';
      const s = sub[k.hand][n] ?? '';
      return { ...k, l: l === '　' ? '' : l, s: s && s !== '　' ? s : '', dim: 0 };
    });
  }

  // 速記は2段だけ。1段目に左手12キー、2段目に右手12キーの印字を書く（STENO_LEFT / STENO_RIGHT の順）
  if (geometry === 'steno') {
    const pick = (list, i) => {
      const lab = cells(list?.[i] ?? '');
      return Object.fromEntries([...STENO_LEFT, ...STENO_RIGHT].map((id, j) => {
        const v = j < 12 ? (i === 0 ? lab[j] : '') : (i === 1 ? lab[j - 12] : '');
        return [id, v && v !== '　' ? v : ''];
      }));
    };
    const L = { ...pick(rows, 0) }, S = { ...pick(subRows, 0) };
    Object.entries(pick(rows, 1)).forEach(([k, v]) => { if (v) L[k] = v; });
    Object.entries(pick(subRows, 1)).forEach(([k, v]) => { if (v) S[k] = v; });
    return placeKeys('steno').map(k => ({ ...k, l: L[k.id] ?? '', s: S[k.id] ?? '', dim: 0 }));
  }

  const withSpace = rows.length >= 5 && rows[4].trim() !== '';
  // 中段の先頭に <：> のように書くと、A の左（caps）の印字になる
  const outer = { l: '', s: '' };
  const takeOuter = (row, key) => {
    const m = /^<([^>]*)>/.exec(row ?? '');
    if (!m) return row;
    outer[key] = m[1] === '　' ? '' : m[1];
    return row.slice(m[0].length);
  };
  rows = rows.map((r, i) => (i === 2 ? takeOuter(r, 'l') : r));
  if (subRows) subRows = subRows.map((r, i) => (i === 2 ? takeOuter(r, 's') : r));
  const extras = [...(withSpace ? ['space'] : []), ...(outer.l || outer.s ? ['caps'] : [])];
  const keys = placeKeys(geometry, { extras }).map(k => {
    if (k.id === 'caps') return { ...k, l: outer.l, s: outer.s, dim: 0 };
    if (k.col === null) return { ...k, l: rows[4].trim(), s: '', dim: 0 };
    const l = cells(rows[k.row])[k.col] ?? '';
    const s = cells(subRows && subRows[k.row])[k.col] ?? '';
    return {
      ...k,
      l: l === '　' ? '' : l,
      s: s && s !== '　' ? s : '',
      dim: k.row === 0 && /[0-9]/.test(l) ? 1 : 0,
    };
  });
  return tidy(keys, k => !!(k.l || k.s));
}

/* 親指キーの並び順（左から）。シフトキーは左右の端に置く */
const THUMB_ORDER = ['lthumb', 'muhenkan', 'space', 'henkan', 'kana', 'rthumb'];

/**
 * 配列図・ヒートマップ・動画で共通の仕上げ。
 *   ・文字キーは10列までを基本とし、11列目より右は印字か打鍵があるときだけ描く
 *   ・親指キーは使うものだけを1組にまとめ、文字キーの左右中央に置く。
 *     スペースキーは刻印が収まる幅まで広げる
 */
function tidy(keys, keep) {
  const out = keys.filter(k => k.col === null || k.col < 10 || keep(k));
  const finger = out.filter(k => k.col !== null);
  if (!finger.length) return out;
  const left = Math.min(...finger.map(k => k.x));
  const right = Math.max(...finger.map(k => k.x + k.w));
  const thumbs = THUMB_ORDER.map(id => out.find(k => k.id === id)).filter(Boolean);
  const sp = thumbs.find(k => k.id === 'space');
  if (sp) sp.w = Math.max(2.6, Math.min(5, [...(sp.l || '')].length * 0.45 + 0.6));
  if (thumbs.length) {
    const GAP = 0.1;
    const total = thumbs.reduce((a, k) => a + k.w, 0) + GAP * (thumbs.length - 1);
    let x = (left + right - total) / 2;
    thumbs.forEach(k => { k.x = +x.toFixed(3); x += k.w + GAP; });
  }
  const rs = out.find(k => k.id === 'rshift');
  if (rs) rs.x = +(right - rs.w).toFixed(3);
  const ls = out.find(k => k.id === 'lshift');
  if (ls) ls.x = +left.toFixed(3);
  return out;
}

/**
 * 印字の対応表（物理キーID -> 文字）から組み立てる。ヒートマップと動画で使う。
 * used には打鍵のあったキーIDを渡すと、割り当てが無くても盤面に含める。
 */
export function boardFromLabels(labels, subs = {}, geometry = 'row', used = null) {
  if (geometry === 'steno') {
    return placeKeys('steno').map(k => ({
      ...k, l: labels[k.id] ?? '', s: subs[k.id] ?? '', dim: labels[k.id] === undefined ? 1 : 0,
    }));
  }
  const usedMap = used ? Object.fromEntries([...used].map(id => [id, ''])) : null;
  const extras = extrasFrom(labels, subs, usedMap);
  const keys = placeKeys(geometry, { extras }).map(k => {
    const assigned = labels[k.id];
    const l = assigned ?? DEFAULT_CAPS[k.id] ?? '';
    return {
      ...k,
      l,
      s: subs[k.id] ?? '',
      // 割り当てのないキー（数字や既定の刻印）は薄く出す
      dim: assigned === undefined ? 1 : (k.row === 0 && /[0-9]/.test(l) ? 1 : 0),
    };
  });
  const usedSet = new Set(used ?? []);
  return tidy(keys, k => labels[k.id] !== undefined || !!subs[k.id] || usedSet.has(k.id));
}

export function boardSize(keys) {
  return {
    w: Math.max(...keys.map(k => k.x + k.w)) * KEY_UNIT + 2,
    h: Math.max(...keys.map(k => k.y + (k.h ?? 1))) * KEY_UNIT + 2,
  };
}
