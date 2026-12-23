// Built from the app repo by scripts/build-shelf-art.js. Edit it there.
const SHAPES = {
    classic: [8.5, 22, 62, 88, 29, 29, 16],
    tall: [8, 18, 66, 90, 25, 25, 14],
    broad: [9, 42, 66, 84, 36, 36, 10],
    square: [9, 34, 58, 70, 32, 32, 3],
    scotch: [8.5, 20, 56, 78, 27, 26, 9],
    teardrop: [8, 26, 66, 128, 39, 32, 30],
    slope: [8, 20, 48, 104, 30, 29, 30],
    cylinder: [10, 26, 46, 58, 26, 26, 8],
    squat: [10, 56, 78, 96, 37, 35, 12],
};
const WHISKEY = ['classic', 'broad', 'square', 'tall', 'classic'];
const MALT = ['scotch', 'scotch', 'tall', 'slope'];
const AGAVE = ['squat', 'cylinder', 'square', 'slope'];
const GRAPE = ['teardrop', 'slope', 'teardrop'];
const CLEAR = '#A9C0BE';
const STYLES = {
    bourbon: [WHISKEY, '#A9561C'],
    tennessee: [WHISKEY, '#9C4E1B'],
    whiskey: [WHISKEY, '#AD5F22'],
    rye: [WHISKEY, '#B96A24'],
    wheat: [WHISKEY, '#C27C33'],
    corn: [WHISKEY, '#D3A04A'],
    american_single_malt: [MALT, '#B4692A'],
    canadian: [WHISKEY, '#C07D34'],
    scotch_single_malt: [MALT, '#CB9038'],
    scotch_blend: [MALT, '#C48633'],
    irish: [MALT, '#D3A046'],
    japanese: [['square', 'scotch', 'broad'], '#CF9A42'],
    world_whisky: [MALT, '#C28534'],
    rum: [['slope', 'tall', 'broad', 'classic'], '#7E3A17'],
    cognac: [GRAPE, '#97471A'],
    armagnac: [GRAPE, '#8A3E17'],
    brandy: [GRAPE, '#A5541F'],
    tequila: [AGAVE, '#DDBB72'],
    mezcal: [AGAVE, CLEAR],
    gin: [['cylinder', 'square', 'classic'], CLEAR],
    vodka: [['cylinder', 'tall'], CLEAR],
    liqueur: [['slope', 'squat', 'classic'], '#8E3B2B'],
    beer: [['tall'], '#8A4A1C'],
    other: [['classic', 'slope', 'cylinder'], '#9A6434'],
};
// [paper, ink, second color]. The first, seventh and tenth read as the same cream.
const LABELS = [
    ['#EFE3C8', '#3A2418', '#8C2F26'],
    ['#1D1A19', '#D9B56C', '#D9B56C'],
    ['#22344F', '#EFE3C8', '#C99A4B'],
    ['#28452F', '#EFE3C8', '#D0A85A'],
    ['#7A2528', '#F2E6CD', '#D9B56C'],
    ['#C9A877', '#2B1C14', '#2B1C14'],
    ['#F4F0E6', '#22344F', '#22344F'],
    ['#D39A2F', '#2A1A12', '#7A2528'],
    ['#2F5E63', '#F2E6CD', '#E0C084'],
    ['#E9DCC2', '#28452F', '#28452F'],
    ['#B4532A', '#F6EBD5', '#F6EBD5'],
    ['#4A2B3F', '#EFDDC4', '#CFA45C'],
];
const CAPS = ['#2A1D16', '#8C2F26', '#B08D57', '#1D1A19', '#6B4A2E', '#3A4A3D'];
function hash(text) {
    let h = 2166136261;
    for (let i = 0; i < text.length; i++)
        h = Math.imul(h ^ text.charCodeAt(i), 16777619);
    // Mix again, or names that differ only at the end land on neighboring picks.
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    return (h ^ (h >>> 13)) >>> 0;
}
function gap(a, b) {
    const part = (hex, i) => parseInt(hex.slice(i, i + 2), 16);
    return [1, 3, 5].reduce((sum, i) => sum + Math.abs(part(a, i) - part(b, i)), 0);
}
function body([nw, nt, nb, sh, bw, base, c], inset = 0, from = nt) {
    const n = nw - inset;
    const w = bw - inset;
    const b = base - inset;
    const end = 194 - inset;
    const r = 6;
    return (`M${50 - n} ${from}V${nb}C${50 - n} ${nb + c} ${50 - w} ${sh - c} ${50 - w} ${sh}L${50 - b} ${end - r}` +
        `Q${50 - b} ${end} ${50 - b + r} ${end}H${50 + b - r}Q${50 + b} ${end} ${50 + b} ${end - r}` +
        `L${50 + w} ${sh}C${50 + w} ${sh - c} ${50 + n} ${nb + c} ${50 + n} ${nb}V${from}Z`);
}
const CREAM = [0, 6, 9];
const sameColor = (a, b) => a === b || (CREAM.includes(a) && CREAM.includes(b));
const DIGITS = { two: '2', three: '3', four: '4', five: '5', six: '6', seven: '7', eight: '8', nine: '9' };
const SMALL_WORDS = /^(the|of|and|de|la|co|company|distillery|distillers|distilling|spirits|brands|whiskey|whisky)$/;
/** What fits on the label: BT, 4R, MM, or a short name in full. */
export function initials(brand) {
    const plain = brand
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/['\u2019]s\b/gi, '')
        .replace(/['\u2019.]/g, '')
        .replace(/([a-z])([A-Z])/g, '$1 $2'); // WhistlePig is WP
    const words = plain.toLowerCase().match(/[a-z0-9]+/g) ?? [];
    const main = words.filter((w) => !SMALL_WORDS.test(w));
    const use = main.length ? main : words;
    if (use.length === 0)
        return 'PP';
    if (use.length === 1)
        return (use[0].length <= 6 ? use[0] : use[0].slice(0, 2)).toUpperCase();
    return use
        .slice(0, 3)
        .map((w) => DIGITS[w] ?? (/^\d{1,2}$/.test(w) ? w : w[0]))
        .join('')
        .slice(0, 4)
        .toUpperCase();
}
const styleOf = (style) => STYLES[style ?? ''] ?? STYLES.other;
const brandOf = ({ name, maker }) => (maker || name).trim();
function labelFor(b, taken) {
    let pick = (hash(brandOf(b).toLowerCase()) >>> 4) % LABELS.length;
    for (let i = 0; i < LABELS.length; i++, pick = (pick + 1) % LABELS.length) {
        // Skip labels that would vanish into the liquid, and the ones next to it.
        if (gap(LABELS[pick][0], styleOf(b.style)[1]) >= 95 && !taken.some((t) => sameColor(t, pick)))
            break;
    }
    return pick;
}
/** A whole shelf in order. No label color repeats within six bottles, a full row of the page. */
export function shelfArt(bottles, font) {
    const picks = [];
    for (const b of bottles)
        picks.push(labelFor(b, picks.slice(-5)));
    return bottles.map((b, i) => bottleArt(b, font, picks[i]));
}
/** One bottle in a 100 x 200 box, standing on y = 194. Drawn for a light wall. */
export function bottleArt(b, font = 'serif', label = labelFor(b, [])) {
    const own = hash(b.name.trim().toLowerCase());
    const kin = hash(brandOf(b).toLowerCase());
    const [shapes, liquid] = styleOf(b.style);
    const shape = SHAPES[shapes[kin % shapes.length]];
    const [nw, nt, nb, sh, bw, base] = shape;
    const [paper, ink, second] = LABELS[label];
    const cap = CAPS[(kin >>> 9) % CAPS.length];
    const clear = liquid === CLEAR;
    const out = [];
    // Glass, then the drink inside it up to the neck.
    out.push(`<path d="${body(shape)}" fill="#8B7A62" fill-opacity="0.2" stroke="#4A382A" stroke-opacity="0.5" stroke-width="0.9"/>`);
    out.push(`<path d="${body(shape, 2, nb - 6)}" fill="${liquid}" fill-opacity="${clear ? 0.45 : 0.96}"/>`);
    // Stopper: cork, wax or a long capsule.
    const top = (own >>> 3) % 3;
    if (top === 0) {
        out.push(`<rect x="${50 - nw - 2}" y="${nt - 12}" width="${nw * 2 + 4}" height="11" rx="2" fill="${cap}"/>`);
        out.push(`<rect x="${50 - nw + 1.5}" y="${nt - 1}" width="${nw * 2 - 3}" height="6" fill="#C59A66"/>`);
    }
    else if (top === 1) {
        const w = (nw + 1) / 4; // four drips across the neck, each two of these wide
        out.push(`<path d="M${50 + nw + 1} ${nt + 9}V${nt - 5}q0-3-3-3H${50 - nw + 2}q-3 0-3 3V${nt + 12}q${w} 6 ${w * 2} 0t${w * 2}-2t${w * 2} 1t${w * 2}-2z" fill="${cap}"/>`);
    }
    else {
        out.push(`<rect x="${50 - nw - 0.8}" y="${nt - 7}" width="${nw * 2 + 1.6}" height="${Math.min(26, nb - nt)}" rx="1.5" fill="${cap}"/>`);
        out.push(`<rect x="${50 - nw - 0.8}" y="${nt + 2}" width="${nw * 2 + 1.6}" height="1.2" fill="#F3E9D6" fill-opacity="0.45"/>`);
    }
    // Label.
    const kind = (kin >>> 13) % 4;
    const lw = Math.min(bw, base) - 3;
    const ly = Math.min(Math.max(sh + 7, 104), 118);
    const lh = 176 - ly;
    const x = 50 - lw;
    if (kind === 0)
        out.push(`<rect x="${x}" y="${ly}" width="${lw * 2}" height="${lh}" rx="1.5" fill="${paper}"/>`);
    else if (kind === 1)
        out.push(`<path d="M${x} 176V${ly + 12}Q50 ${ly - 10} ${50 + lw} ${ly + 12}V176Z" fill="${paper}"/>`);
    else if (kind === 2) {
        out.push(`<rect x="${50 - bw + 1}" y="${ly + 4}" width="${bw * 2 - 2}" height="${lh - 10}" fill="${paper}"/>`);
        out.push(`<path d="M${50 - bw + 1} ${ly + 7}H${50 + bw - 1}M${50 - bw + 1} ${ly + lh - 9}H${50 + bw - 1}" stroke="${second}" stroke-width="1.2"/>`);
    }
    else
        out.push(`<ellipse cx="50" cy="${ly + lh / 2}" rx="${lw}" ry="${lh / 2}" fill="${paper}"/>`);
    // Initials, a rule and a line that stands in for small print.
    const text = initials(brandOf(b));
    const size = Math.min([0, 18, 15, 13][text.length] ?? 13, (lw * 1.75) / (text.length * 0.8));
    const mid = ly + lh / 2;
    if (own % 2 === 0)
        out.push(`<path d="M${50 - lw * 0.3} ${mid - 18}H${50 + lw * 0.3}" stroke="${second}" stroke-width="1.6"/>`);
    out.push(`<text x="50" y="${(mid - 5 + size * 0.36).toFixed(1)}" fill="${ink}" font-family="${font}" font-size="${size.toFixed(1)}" font-weight="700" text-anchor="middle">${text}</text>`);
    out.push(`<path d="M${50 - lw * 0.55} ${mid + 13}H${50 + lw * 0.55}" stroke="${second}" stroke-width="1.6"/>`);
    out.push(`<path d="M${50 - lw * 0.4} ${mid + 18}H${50 + lw * 0.4}" stroke="${ink}" stroke-opacity="0.6" stroke-width="1"/>`);
    // Light down the left, shade down the right.
    out.push(`<path d="M${50 - bw + 5} ${sh + 4}L${50 - base + 5} 184" stroke="#FFFFFF" stroke-opacity="0.32" stroke-width="2.4" stroke-linecap="round"/>`);
    out.push(`<path d="M${50 - nw + 3} ${nt + 22}V${nb + 2}" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="1.6" stroke-linecap="round"/>`);
    const right = 50 + base - 2;
    out.push(`<path d="M${50 + bw - 2} ${sh}L${right} 186Q${right} 192 ${right - 6} 192H${right - 13}Q${right - 7} 150 ${50 + bw - 2} ${sh}Z" fill="#000000" fill-opacity="0.16"/>`);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 200">${out.join('')}</svg>`;
}
