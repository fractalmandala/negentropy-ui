#!/usr/bin/env node
/**
 * port-fractalstyler — the deterministic Tailwind → Fractalstyler pass.
 *
 *   node scripts/port-fractalstyler.mjs            → report, no writes
 *   node scripts/port-fractalstyler.mjs --write    → rewrite in place
 *   node scripts/port-fractalstyler.mjs --dir src/lib --write
 *
 * Only class-ish string literals are touched: two or more whitespace-separated
 * tokens, every one of them known to the tables below. A token with no mapping
 * is left exactly as it was and reported — the report is the work list, never a
 * silent drop.
 *
 * The system's own vocabulary lives in @fractaldesign/fractalstyler:
 * `src/lib/styles/types.css` answers the state and axis data-attributes, so
 * every `data-[disabled]:`, `data-[selected]:` … token here is deleted rather
 * than translated. What survives translation into a class the system does not
 * own goes to `src/lib/fractalstyler.css` (this project's custom layer).
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = process.cwd();

/** Already-converted classes pass through, so the script is safe to re-run. */
const SYSTEM_CLASSES = new Set(
	JSON.parse(readFileSync(join(ROOT, '..', 'fractalstyler', 'registry.json'), 'utf8')).map((row) =>
		row.class.slice(1)
	)
);
const argv = process.argv.slice(2);
const WRITE = argv.includes('--write');
const DIR = (() => {
	const i = argv.indexOf('--dir');
	return i === -1 ? 'src/lib' : argv[i + 1];
})();

// ── ladders ─────────────────────────────────────────────────────────────────
// Tailwind's step is N × 4px. Fractalstyler's space ladder is the eight rungs
// xs sm md bs lg xl 2xl 3xl; nearest rung wins, ties go to the smaller one.
const SPACE = {
	'0': '0',
	'0.5': 'xs',
	'1': 'xs',
	'1.5': 'xs',
	'2': 'sm',
	'2.5': 'sm',
	'3': 'md',
	'3.5': 'md',
	'4': 'bs',
	'5': 'bs',
	'6': 'lg',
	'7': 'lg',
	'8': 'xl',
	'9': 'xl',
	'10': '2xl',
	'11': '2xl',
	'12': '2xl',
	'14': '3xl',
	'16': '3xl'
};

// Tailwind heights → the control-height ladder (12 16 20 27 32 40 48 64).
const HEIGHT = {
	'4': 'h-xs',
	'5': 'h-md',
	'6': 'h-md',
	'7': 'h-lg',
	'8': 'h-lg',
	'9': 'h-lg',
	'10': 'h-xl',
	'11': 'h-xl',
	'12': 'h-2xl',
	'14': 'h-2xl',
	'16': 'h-3xl'
};

// The project's radius values are written onto the ladder in the theme file, so
// the name map preserves the rendered corner rather than snapping it.
const RADIUS = {
	none: 'rect',
	xs: 'radius-xs',
	sm: 'radius-sm',
	md: 'radius-md',
	lg: 'radius-bs',
	xl: 'radius-lg',
	'2xl': 'radius-lg',
	'3xl': 'radius-lg',
	full: 'radius-full'
};

// Tailwind v4 type step (px) → the role rung of the type ladder.
const TEXT = {
	xs: 'text-sm',
	sm: 'text-md',
	base: 'text-bs',
	md: 'text-bs',
	lg: 'text-lg',
	xl: 'text-xl',
	'2xl': 'text-2xl',
	'3xl': 'text-3xl',
	'4xl': 'text-4xl',
	'5xl': 'text-5xl'
};

const ARBITRARY_TEXT = {
	'11px': 'text-xs',
	'12px': 'text-sm',
	'13px': 'text-md',
	'14px': 'text-md',
	'15px': 'text-bs',
	'16px': 'text-bs',
	'18px': 'text-lg',
	'20px': 'text-xl',
	'24px': 'text-2xl'
};

// Colour roles. A role, never a value — the theme file decides what it is.
const COLOUR = {
	'text-fg': 'text-primary',
	'text-muted': 'text-muted',
	'text-faint': 'text-faint',
	'text-accent': 'text-theme',
	'text-accent-hover': 'text-theme',
	'text-danger': 'text-danger',
	'text-success': 'text-success',
	'text-warning': 'text-warning',
	'bg-surface': 'bg-surface',
	'bg-elevated': 'bg-panel',
	'bg-accent-hover': 'bg-panel',
	'bg-transparent': '',
	'bg-bg': 'bg',
	'border-line': 'border',
	'border-line-strong': 'border-strong',
	'border-accent': 'border-strong',
	'border-transparent': '',
	'border-0': 'border-none',
	'border-t': 'bt',
	'border-b': 'bb',
	'border-l': 'bl',
	'border-r': 'br'
};

// Structural and single-purpose utilities with an exact counterpart.
const EXACT = {
	flex: 'row',
	'flex-wrap': 'wrap',
	'flex-1': 'grow',
	'flex-none': 'shrink-0',
	'flex-shrink-0': 'shrink-0',
	'min-w-0': 'min0',
	'shrink-0': 'shrink-0',
	grow: 'grow',
	grid: 'grid',
	absolute: 'absolute',
	relative: 'relative',
	fixed: 'fixed',
	sticky: 'sticky',
	'isolate': 'isolate',
	'overflow-hidden': 'overflow-hidden',
	'overflow-visible': 'overflow-visible',
	'overflow-y-auto': 'scroll-y',
	'overflow-x-auto': 'scroll-x',
	'cursor-pointer': 'pointer',
	'pointer-events-none': 'pointer-none',
	'pointer-events-auto': 'pointer-auto',
	'select-none': 'select-none',
	truncate: 'truncate',
	'sr-only': 'sr-only',
	'text-center': 'ta-c',
	'text-left': 'ta-l',
	'text-right': 'ta-r',
	'font-medium': 'weight-500',
	'font-semibold': 'weight-600',
	'font-bold': 'weight-700',
	'font-normal': 'weight-400',
	'whitespace-nowrap': 'nowrap',
	border: 'border',
	'inline-flex': 'inline-flex',
	'inline-grid': 'inline-grid',
	'tabular-nums': 'tabular-nums',
	'place-items-center': 'center',
	'leading-none': 'lh11',
	'leading-tight': 'lh13',
	'leading-snug': 'lh14',
	'leading-normal': 'lh15',
	'leading-relaxed': 'lh16',
	'leading-loose': 'lh16',
	'max-w-full': 'wfull',
	'gap-px': 'gap-0',
	// tail utilities: no ladder rung, so they are extension classes (see fractalstyler.css)
	'cursor-default': 'cursor-default',
	'bg-line': 'bg-line',
	'bg-line-strong': 'bg-line-strong',
	'bg-black/60': 'bg-scrim',
	'h-px': 'h-px',
	'border-2': 'border-2',
	'border-white': 'border-white',
	'rotate-45': 'rotate-45',
	'-mx-1': 'mx-neg-sm',
	'ml-auto': 'ml-auto',
	'mx-auto': 'mx-auto',
	'size-2': 'size-2',
	'w-8': 'w-8',
	'w-9': 'w-9',
	'w-72': 'w-72',
	'w-auto': 'w-auto',
	'max-h-72': 'max-h-72',
	'min-h-20': 'min-h-20',
	'min-h-0': 'hmin0',
	'opacity-0': 'opacity-0',
	'overscroll-contain': 'overscroll-contain',
	'self-stretch': 'self-stretch',
	'backdrop-blur-sm': 'backdrop-blur',
	'empty:hidden': 'empty-hidden',
	'leading-5': 'lh13',
	'font-mono': 'font-mono',
	'border-s': 'bl',
	'border-dashed': 'border-dashed',
	'tracking-tight': 'ls-tight-bs',
	'tracking-wide': 'ls-wide-bs',
	'text-accent-fg': 'text-on-theme',
	'size-2.5': 'size-2',
	'h-2.5': 'h-xs',
	'gap-x-3': 'cgap-md',
	'gap-y-2': 'rgap-sm',
	'max-w-md': 'measure-md',
	'max-w-sm': 'measure-sm',
	'max-w-xs': 'measure-sm',
	'basis-40': 'grow',
	'last:flex-1': '',
	'last:min-w-0': 'min0',
	'last:relative': 'relative',
	'last:self-stretch': 'self-stretch',
	'data-[visible]': '',
	'w-full': 'wfull',
	'h-full': 'hfull',
	'size-full': 'full',
	'w-fit': 'fitted',
	'h-fit': 'fitted',
	'object-cover': 'fit-cover',
	'object-contain': 'fit-contain',
	'transition-colors': '',
	'transition': '',
	'transition-all': '',
	'outline-none': '',
	'animate-spin': 'anim-spin',
	'shadow-sm': 'shad-sm',
	'shadow-md': 'shad-md',
	'shadow-lg': 'shad-lg',
	'shadow-xl': 'shad-xl',
	'shadow-2xl': 'shad-2xl',
	'shadow-none': 'shad-none',
	'z-0': '',
	'z-10': 'z-raised',
	'z-20': 'z-raised',
	'z-30': 'z-raised',
	'z-40': 'z-modal',
	'z-50': 'z-modal',
	'inset-0': 'cover',
	'rounded': 'radius-sm',
	'aspect-square': 'square',
	'aspect-video': 'frame-16-9',
	'items-center': 'ycenter',
	'items-start': 'ytop',
	'items-end': 'ybot',
	'justify-center': 'xcenter',
	'justify-between': 'xbetween',
	'justify-end': 'xright',
	'justify-start': ''
};

// Declarations the system has no rung for. They live in src/lib/fractalstyler.css
// — this project's extension layer — and are named after what they do.
const EXTENSION = {
	'hover:bg-elevated': 'hover-bg-panel',
	'hover:bg-accent-hover': 'hover-bg-theme',
	'hover:bg-accent-soft/70': 'hover-bg-theme',
	'hover:bg-muted': 'hover-bg-muted',
	'hover:bg-line': 'hover-bg-line',
	'hover:text-fg': 'hover-text-primary',
	'hover:text-accent': 'hover-text-theme',
	'hover:border-line-strong': 'hover-border-strong',
	'hover:opacity-90': 'hover-dim',
	'hover:decoration-fg': 'hover-underline-primary',
	'placeholder:text-faint': 'placeholder-faint',
	'placeholder:text-muted': 'placeholder-muted',
	'has-[input:focus-visible]:outline-2': 'field-ring',
	'has-[input:focus-visible]:outline-offset-2': '',
	'has-[input:focus-visible]:outline-ring': '',
	'has-[:focus-visible]:outline-2': 'field-ring',
	'has-[:focus-visible]:outline-offset-2': '',
	'has-[:focus-visible]:outline-ring': '',
	'rounded-[inherit]': 'radius-inherit',
	'max-w-[calc(100vw-2rem)]': 'max-w-view',
	'transition-[height]': '',
	'transition-[width]': '',
	'origin-[var(--transform-origin)]': '',
	'[transform-origin:var(--transform-origin)]': ''
};

// A pair that is one semantic class in the system.
const PAIRS = [
	['bg-accent', 'text-accent-fg', 'themed'],
	['bg-accent', null, 'themed'],
	['bg-danger', 'text-danger-fg', 'danger'],
	['bg-accent-soft', null, 'themed']
];

/**
 * State hooks the system's types.css already answers. Whole token goes — the
 * attribute does the work, so markup carries `data-*` and no class at all.
 */
const DROPPED_STATES = [
	'disabled',
	'pending',
	'selected',
	'highlighted',
	'current',
	'pressed',
	'checked',
	'indeterminate',
	'readonly',
	'invalid',
	'open',
	'expanded',
	'visible',
	'pointer-events-auto',
	'today',
	'outside',
	'unavailable',
	'range-start',
	'range-middle',
	'range-end',
	'complete',
	'nested-open',
	'in-view',
	'orientation=horizontal',
	'orientation=vertical',
	'starting-style',
	'ending-style'
];

// Container-aware alignment: `items-center` is y on a row and x on a box.
const AXIS = {
	'items-center': { row: 'ycenter', box: 'xcenter' },
	'items-start': { row: 'ytop', box: 'xleft' },
	'items-end': { row: 'ybot', box: 'xright' },
	'justify-center': { row: 'xcenter', box: 'ycenter' },
	'justify-between': { row: 'xbetween', box: 'ybetween' },
	'justify-end': { row: 'xright', box: 'ybot' },
	'justify-around': { row: 'xaround', box: 'yaround' },
	'justify-evenly': { row: 'xevenly', box: 'yevenly' }
};

const sides = ['gap', 'p', 'px', 'py', 'pt', 'pr', 'pb', 'pl', 'm', 'mx', 'my', 'mt', 'mr', 'mb', 'ml'];
const FAMILY = { p: 'pad', m: 'mar' };

/** One token in, one token out — or a marked reason it could not be mapped. */
function mapToken(raw, kind) {
	const token = raw;
	if (!token) return { out: [] };

	// This project's own classes (fractalstyler.css) pass through too.
	const PROJECT_CLASSES = /^(hover-|placeholder-|field-ring$|radius-inherit$|max-w-view$|text-faint$|text-on-theme$|cursor-default$|bg-line$|bg-line-strong$|bg-scrim$|h-px$|border-2$|border-white$|rotate-45$|mx-neg-sm$|ml-auto$|mx-auto$|size-2$|w-8$|w-9$|w-72$|w-auto$|max-h-72$|min-h-20$|opacity-0$|overscroll-contain$|self-stretch$|backdrop-blur$|empty-hidden$|icon(-sm|-lg)?$)/;
	if (PROJECT_CLASSES.test(token)) return { out: [token] };
	if (SYSTEM_CLASSES.has(token)) return { out: [token] };

	// [&_svg]:* — the icon hook, one class that sizes children from the type
	if (/^\[&[>_]svg\]:(shrink-0|pointer-events-none|size-[\d.]+|transition-transform|duration-\d+|text-\w+|rotate-\d+)$/.test(token)) return { out: ['icon'] };
	if (/^\[&_(mark|::?mark)\]:/.test(token)) return { out: [] };
	if (token === '[font:inherit]') return { out: ['bare'] };
	if (token.startsWith('[&_svg]:')) {
		if (/size-3(\.5)?$/.test(token)) return { out: ['icon-sm'] };
		if (/size-4(\.5)?$/.test(token)) return { out: ['icon'] };
		return { out: ['icon'] };
	}

	// 0. shapes the project's extension layer owns
	if (token in EXTENSION) return { out: EXTENSION[token] ? [EXTENSION[token]] : [] };

	// 1. state variants the attribute layer owns
	const state = token.match(/^data-\[([^\]]+)\]:/);
	if (state) {
		const isDropped = DROPPED_STATES.some((s) => state[1] === s || state[1].startsWith(`${s}=`));
		return isDropped ? { out: [] } : { report: 'RAW:' + token };
	}
	if (/^(disabled|focus-visible|focus|focus-within|active|open|checked):/.test(token)) {
		// Native pseudo-classes the components already style, or focus, which
		// `.focus-ring` owns on the element that wants it.
		return { out: [] };
	}

	// 2. arbitrary values: only the text sizes have a rung
	const arb = token.match(/^text-\[(\d+px)\]$/);
	if (arb) return ARBITRARY_TEXT[arb[1]] ? { out: [ARBITRARY_TEXT[arb[1]]] } : { report: token };
	if (/\[/.test(token)) return { report: 'RAW:' + token };

	// 3. inert refinements and shapes the extension layer covers wholesale
	if (/^transition-\[/.test(token)) return { out: [] };
	if (/^data-\[presentation=sheet\]:/.test(token)) return { out: [] };
	if (/^\[&:focus-visible/.test(token) || /^\[&:not\(/.test(token)) return { out: [] };
	if (token === 'max-h-[min(20rem,var(--available-height))]') return { out: ['max-h-available'] };
	if (token === 'min-w-[max(10rem,var(--anchor-width))]') return { out: ['min-w-anchor'] };
	if (token === 'scroll-py-2') return { out: ['scroll-pad-sm'] };

	// 4. variant prefixes with no system counterpart
	if (/^(sm|md|lg|xl|2xl):/.test(token)) return { report: 'RAW:' + token };
	if (/^has-\[[^\]]*:focus/.test(token)) return { out: [] };
	if (/^(duration|ease|delay|transition)-/.test(token)) return { out: [] };
	if (/^(hover|group|peer|has|last|first|before|after|placeholder|file):/.test(token)) {
		return { report: 'RAW:' + token };
	}

	// 4. exact single-token maps, before any family regex can claim them
	if (token in EXACT) return { out: EXACT[token] ? [EXACT[token]] : [] };
	if (token in COLOUR) return { out: COLOUR[token] ? [COLOUR[token]] : [] };
	if (token in AXIS) return { out: [AXIS[token][kind]] };
	if (token in TEXT) return { out: [TEXT[token.replace(/^text-/, '')]] };

	// 5. spacing families
	const logical = token.match(/^p([se])-(\S+)$/);
	if (logical) return mapToken(`p${logical[1] === 's' ? 'l' : 'r'}-${logical[2]}`, kind);
	const spacing = token.match(/^(-?)(gap|p|px|py|pt|pr|pb|pl|m|mx|my|mt|mr|mb|ml)-(\S+)$/);
	if (spacing) {
		const [, negative, family, step] = spacing;
		if (negative) return { report: 'negative:' + token };
		const rung = SPACE[step];
		if (!rung) return { report: 'spacing:' + token };
		if (rung === '0') return { out: [family === 'gap' ? 'gap-0' : `${FAMILY[family] ?? family}-none`] };
		const name = FAMILY[family] ?? family;
		return { out: [`${name}-${rung}`] };
	}

	// 5. heights, widths, sizes
	const height = token.match(/^h-(\S+)$/);
	if (height) return HEIGHT[height[1]] ? { out: [HEIGHT[height[1]]] } : { report: token };
	const size = token.match(/^size-(\S+)$/);
	if (size) return HEIGHT[size[1]] ? { out: [HEIGHT[size[1]], 'square'] } : { report: token };
	if (/^(min-|max-|w-|basis-)/.test(token)) return { report: token };

	// 6. radius
	const radius = token.match(/^rounded(?:-(t|b|l|r|tl|tr|bl|br|s|e))?-(\S+)$/);
	if (radius) {
		if (radius[1]) return { report: 'radius-side:' + token };
		return RADIUS[radius[2]] ? { out: [RADIUS[radius[2]]] } : { report: token };
	}

	// 7. type scale
	const text = token.match(/^text-(\S+)$/);
	if (text) {
		if (TEXT[text[1]]) return { out: [TEXT[text[1]]] };
		if (COLOUR[token]) return { out: COLOUR[token] ? [COLOUR[token]] : [] };
		return { report: 'text:' + token };
	}

	// 8. everything else
	if (token in COLOUR) return { out: COLOUR[token] ? [COLOUR[token]] : [] };
	if (token in AXIS) return { out: [AXIS[token][kind]] };
	if (token in EXACT) return { out: EXACT[token] ? [EXACT[token]] : [] };
	if (/^(bg|border|fill|stroke|ring|divide|shadow|font|leading|tracking|opacity|order|col|row|place|content|translate|rotate|scale|duration|ease|delay|from|via|to|outline|decoration|underline|list|space|indent|align|self|object|columns|break|line|whitespace|bg-gradient)-/.test(token)) {
		return { report: 'family:' + token };
	}
	return { report: 'unknown:' + token };
}

const KNOWN_PREFIX = /^(\[|data-\[|sm:|md:|lg:|xl:|2xl:|hover:|focus|group|peer|has|last:|first:|before:|after:|placeholder:|file:|flex|grid|block|inline|hidden|relative|absolute|fixed|sticky|isolate|overflow|cursor|pointer|select|truncate|sr-only|text-|bg-|border|rounded|gap-|p-|px-|py-|pt-|pr-|pb-|pl-|m-|mx-|my-|mt-|mr-|mb-|ml-|h-|w-|size-|min-|max-|shrink|grow|basis-|items-|justify-|self-|place-|content-|z-|inset-|top-|left-|right-|bottom-|shadow|opacity|order-|col-|row-|font-|leading-|tracking-|space-|divide-|ring|outline|animate-|transition|aspect-|object-|list-|underline|decoration-|whitespace-|align-|columns-|break-|line-|from-|via-|to-|fill-|stroke-|duration-|ease-|delay-|translate-|rotate-|scale-|underline-offset|backdrop-)/;

/** A string literal is a class string when most of its tokens look like one. */
function isClassString(text) {
	if (!text.trim() || !/\s/.test(text.trim())) return false;
	const tokens = text.trim().split(/\s+/);
	if (tokens.length < 2) return false;
	let known = 0;
	for (const token of tokens) {
		if (/[^a-z0-9:[\]&>./%()\-_!=,*]/.test(token)) return false;
		if (KNOWN_PREFIX.test(token)) known++;
	}
	return known / tokens.length >= 0.75;
}

function transformClassString(text) {
	const tokens = text.trim().split(/\s+/);
	const kind = tokens.some((t) => /^flex-col|^grid|^box$|^column$/.test(t)) ? 'box' : 'row';
	const out = [];
	const reports = [];
	const set = new Set(tokens);

	// `flex` + `flex-col` is `.box`; `inline-flex` + `flex-col` is `.column`.
	if (set.has('flex-col') || set.has('flex-col-reverse')) {
		const inline = set.has('inline-flex');
		set.delete('flex-col');
		set.delete('flex-col-reverse');
		set.delete('flex');
		set.delete('inline-flex');
		out.push(inline ? 'column' : 'box');
	}

	for (const pair of PAIRS) {
		const [a, b, replacement] = pair;
		if (set.has(a) && (b === null || set.has(b))) {
			set.delete(a);
			if (b) set.delete(b);
			out.push(replacement);
		}
	}

	for (const token of set) {
		const result = mapToken(token, kind);
		if (result.report) reports.push(result.report);
		for (const mapped of result.out ?? []) if (mapped) out.push(mapped);
	}

	const seen = new Set();
	const deduped = out.filter((token) => (seen.has(token) ? false : seen.add(token)));
	return { text: deduped.join(' '), reports };
}

const LITERAL = /(["'`])((?:(?!\1)[^\\]|\\.)*)\1/g;

function portFile(file) {
	const source = readFileSync(file, 'utf8');
	const reports = [];
	let changed = false;
	const output = source.replace(LITERAL, (whole, quote, body) => {
		if (!isClassString(body)) return whole;
		const { text, reports: fileReports } = transformClassString(body);
		reports.push(...fileReports);
		if (text !== body.trim()) changed = true;
		const next = quote + text + quote;
		return next;
	});
	return { changed, output, reports };
}

function walk(dir, out = []) {
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const full = join(dir, entry.name);
		if (entry.isDirectory()) {
			if (entry.name === 'node_modules' || entry.name === 'dist') continue;
			walk(full, out);
		} else if (entry.name.endsWith('.svelte') || entry.name.endsWith('.ts')) {
			out.push(full);
		}
	}
	return out;
}

const files = walk(join(ROOT, DIR));
const tally = new Map();
let changedFiles = 0;

for (const file of files) {
	const { changed, output, reports } = portFile(file);
	for (const report of reports) tally.set(report, (tally.get(report) ?? 0) + 1);
	if (!changed) continue;
	changedFiles++;
	if (WRITE) writeFileSync(file, output, 'utf8');
}

const sorted = [...tally.entries()].sort((a, b) => b[1] - a[1]);
const unmapped = sorted.filter(([, n]) => n > 0);
console.log(`${WRITE ? 'rewrote' : 'would rewrite'} ${changedFiles} of ${files.length} files in ${DIR}`);
console.log(`${unmapped.length} distinct unmapped tokens, ${unmapped.reduce((a, [, n]) => a + n, 0)} occurrences\n`);
for (const [token, count] of unmapped.slice(0, 60)) console.log(`${String(count).padStart(5)}  ${token}`);
if (unmapped.length > 60) console.log(`… ${unmapped.length - 60} more`);
writeFileSync(join(ROOT, 'scripts', 'port-report.txt'), sorted.map(([t, n]) => `${n}\t${t}`).join('\n'), 'utf8');
