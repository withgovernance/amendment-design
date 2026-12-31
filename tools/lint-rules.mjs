#!/usr/bin/env node
/**
 * pnpm design:lint — the mechanical half of the hard rules.
 *
 * A lint error is obeyed; a rule read three files ago is not. Every check here
 * exists because the rule it enforces was already broken in this codebase at
 * least once, usually silently and usually for weeks.
 *
 * These are greps rather than Biome rules because they also read CSS and
 * comments, which a Biome plugin over JS string literals does not. A rule
 * that only concerns a class string can live in the consumer as a Biome
 * plugin. The check runs in a second and fails with a file and a line.
 *
 * Every `why` ends with the replacement: the token, utility or component to
 * use instead.
 *
 * NOT covered here, deliberately: whether an interactive element reaches its
 * target size (`a11y.targetSize`). That is a computed box, not a class — five
 * controls reached the floor by
 * `padding + line-height` where no single line was wrong, and a grep would
 * have passed all five. It needs a render.
 */
import fs from "node:fs";
import path from "node:path";

// MOVED to the design repo 2026-08-30. Adherence is the design system's job
// to check, not the consumer's to carry.
//
//   node tools/lint-rules.mjs --target <consumer-repo>
const repoRoot = (() => {
  const i = process.argv.indexOf("--target");
  const given = i !== -1 && process.argv[i + 1] ? process.argv[i + 1] : null;
  return path.resolve(given ?? path.join(process.env.HOME ?? "", "git", "voyager"));
})();
const ROOTS = ["app", "components", "lib", "email"];

/**
 * EXEMPTIONS. Each names what it covers and why, and every run prints how many
 * hits it absorbed, so an exemption is visible rather than implied by a rule
 * quietly not firing. One that absorbs nothing is flagged for removal.
 *
 *   file    basename, or a path from the consumer root when it has a slash
 *   dir     a directory name anywhere in the path
 *   within  text => [[start, end], …], the only offsets exempted; omitted, the
 *           whole file is
 *
 * Prefer one here to a `design-lint-ignore` comment in the consumer, which
 * exempts its whole line from every rule. Those are listed on every run too.
 */
const everyMatch = (pattern) => (text) =>
  [...text.matchAll(pattern)].map((m) => [m.index, m.index + m[0].length]);

/**
 * The bodies of `@utility host-*` blocks, by matching braces. Comments and
 * strings are blanked first, at equal length, so a brace or a selector quoted
 * in one can neither open nor close a block. An unclosed block exempts nothing.
 */
function hostUtilityBlocks(text) {
  const code = text.replace(
    /\/\*[\s\S]*?\*\/|"(?:\\[\s\S]|[^"\\\n])*"|'(?:\\[\s\S]|[^'\\\n])*'/g,
    (m) => " ".repeat(m.length),
  );
  const blocks = [];
  for (const m of code.matchAll(/@utility\s+host-[\w-]+\s*\{/g)) {
    const start = m.index + m[0].length;
    let depth = 1;
    let i = start;
    for (; i < code.length && depth > 0; i++) {
      if (code[i] === "{") depth++;
      else if (code[i] === "}") depth--;
    }
    if (depth === 0) blocks.push([start, i]);
  }
  return blocks;
}

const RULES = [
  {
    // Lightning CSS (Turbopack's minifier) treats the prefixed and unprefixed
    // backdrop-filter as ONE property and keeps only the last. Written
    // standard-first, the build shipped only `-webkit-backdrop-filter`, which
    // this Chrome does not support at all — every glass material rendered as a
    // flat wash with no blur. It was invisible in Storybook, whose pipeline
    // kept both, and invisible in review, because the source looked correct.
    name: "prefixed backdrop-filter must come before the standard one",
    why: "Lightning CSS keeps only the last of the two, so standard-first ships the -webkit- form alone and the blur disappears. Use a `material-*` utility, or put `-webkit-backdrop-filter` on the line above `backdrop-filter`.",
    // A whole-file pattern: the defect is an ORDERING between two adjacent
    // lines, which a line-at-a-time scan structurally cannot see. The first
    // version of this rule was written line-based, reported clean against the
    // reintroduced bug, and would have shipped as a guard that never fires.
    filePattern: /backdrop-filter:[^\n]*\n\s*-webkit-backdrop-filter:/,
    roots: ["app"],
  },
  {
    name: "type floor",
    why: "12px floor, no chrome exception. If a label no longer fits, change the layout. Use `text-xs`, or a role that carries its size: `role-label-caps`, `role-caption`, `role-metadata-sans`.",
    pattern: /text-\[(?:[0-9]|1[01])(?:\.\d+)?px\]|text-\[0\.[0-6]\d?rem\]/,
    exempt: [
      {
        file: "email/profile.tsx",
        label: "empty text-[1px] spacer",
        within: everyMatch(/\btext-\[1px\][^<>\n]*>\s*<\/Text>/g),
        reason: "a spacer row with no text in it",
      },
    ],
  },
  {
    name: "hover never moves",
    why: "motion.rules — a control's own committed state may transition transform; a hover may not. Use one background step (`hover:bg-*`) and one shadow tier (`hover:shadow-raised`, `hover:shadow-floating`).",
    pattern: /(?:hover|group-hover|peer-hover):(?:scale-|translate-|rotate-)/,
  },
  {
    name: "no brightness filter",
    why: "filter:brightness() promotes a compositing layer and makes SVG icons wobble sub-pixel on hover. Use a background step: `hover:bg-action-hover` on a CTA plate, `hover:bg-*` elsewhere.",
    pattern: /brightness\(/,
  },
  {
    name: "no transition-all",
    why: "`transition-all` sweeps in layout properties nobody chose. List the ones that change, from background, box-shadow, color, opacity and ring: `transition-[background,box-shadow,color,opacity,ring]`, or `transition-colors` / `transition-opacity` alone.",
    pattern: /\btransition-all\b/,
  },
  {
    name: "no ch widths",
    why: "`ch` is the advance width of the element's own zero glyph, so one token computes differently on a shell and on the serif it wraps. Use `max-w-(--measure-body)` or `max-w-(--measure-lede)`, or a rem width from a counted line.",
    pattern: /\b(?:max-w|min-w|w)-\[\d+(?:\.\d+)?ch\]/,
  },
  {
    name: "no raw hex outside the token layer",
    why: "A hex here is a copy that ages. Use the token from app/design-tokens.css: a utility (`bg-action`, `text-danger`, `text-(--text-secondary)`) or `var(--color-*)` in CSS. If no token fits, ask the design system for one.",
    pattern: /#[0-9a-fA-F]{6}\b/,
    exempt: [
      { file: "app/design-tokens.css", reason: "the token layer itself" },
      {
        file: "AmendmentMark.tsx",
        reason: "renders inside Satori, which cannot read a custom property",
      },
      {
        dir: "og",
        reason: "Satori-rendered images cannot read a custom property",
      },
      {
        file: "app/globals.css",
        label: "@utility host-* blocks",
        within: hostUtilityBlocks,
        reason: "depicts another company's UI, in that company's published values",
      },
      {
        file: "lib/site-config.ts",
        label: "manifestColor",
        within: everyMatch(/^[ \t]*manifestColor: "#[0-9a-fA-F]{6}",?$/gm),
        reason: "a web app manifest cannot read a custom property",
      },
    ],
    // Email is a separate profile whose transported values are hex by
    // necessity, so its root is not scanned.
    roots: ["app", "components", "lib"],
  },
  {
    name: "a width preset is not a register",
    // 46 sites had rebuilt the chrome register by hand out of `sans-chrome` +
    // `uppercase` + a Tailwind tracking step, and every one got the tracking
    // wrong: `wide` is 0.025em, `wider` 0.05em, `widest` 0.1em, against
    // --track-chrome — well under it. Seven carried no tracking at
    // all. `role-label-caps` composes family, width, weight, case, tracking and
    // the 12px floor together; ratified for the breadcrumb on 2026-08-27 as
    // "chrome's width without chrome's tracking is a different register", then
    // fixed at one site and never swept. This is the rule so it does not
    // regrow, because "did someone rebuild a register here" is not greppable
    // and this is.
    why: "A width preset without its tracking is a different register. Use `role-label-caps` (chrome) or `role-ceremonial` (display, once per page).",
    pattern:
      /sans-chrome(?=[^"'`]*\buppercase\b)|uppercase(?=[^"'`]*\bsans-chrome\b)/,
  },
  {
    name: "retired axis: HEXP",
    // Scans COMMENTS as well as code, and that is the point. The migration
    // deleted every `hexp-*` the compiler reads and left seven comments a
    // person reads — including one that set `'HEXP' 100` in live code on a
    // face with no HEXP axis, so it silently did nothing. A comment at a call
    // site is a competing copy of the system WITH STANDING, because the next
    // reader trusts it for being local.
    why: "Archivo has no HEXP axis, so the setting does nothing. Use a role class (`role-label-caps`, `role-ceremonial`) or a width preset (`sans-body`, `sans-chrome`, `sans-display`, `sans-ceremonial`); in a comment, delete the mention.",
    pattern: /\bHEXP\b/i,
  },
  {
    name: "retired weight ladder (prose)",
    // 160/227/295/362/430/497/565/632 — a permanent grep set. It re-entered
    // the spec twice, once in a block written the same week its retirement was
    // ratified, because a specific number reads as a measurement someone took.
    //
    // SCOPED TO A WEIGHT CONTEXT 2026-09-03, after this rule flagged
    // `oklch(.66 .148 160)` — where 160 is a HUE ANGLE. Bare, these digits are
    // hue angles, z-indexes, durations and coordinates far more often than they
    // are weights, and a check that cries wolf gets muted rather than obeyed.
    // `commentsOnly` was the wrong axis for the same reason: the false positive
    // was itself a comment. Bind the digits to the PROPERTY, not to the line.
    why: "The interpolated weight ladder was retired. In the comment, name the token (`--font-weight-semibold`) or the role, not a number.",
    pattern:
      /(?:font-?weight|\bweights?\b|\bladder\b|\bstops?\b)[^\n]{0,40}?\b(?:160|227|295|362|430|497|565|632)\b|\b(?:160|227|295|362|430|497|565|632)\b[^\n]{0,24}?(?:font-?weight|\bweights?\b|\bladder\b)/i,
    roots: ["app", "components"],
    commentsOnly: true,
  },
  {
    name: "retired weight ladder (code)",
    // The half `commentsOnly` could never reach: a ladder value actually
    // SET as a weight. This is the case that changes a rendered glyph, so it
    // is not comment-scoped and it does not need a nearby word to qualify.
    why: "The interpolated weight ladder was retired. Use a role class, or a named weight: `font-normal`, `font-medium`, `font-semibold`, `var(--font-weight-*)`.",
    pattern:
      /(?:font-?[Ww]eight\s*[:=]\s*|font-\[|--sans-[a-z-]+\s*:\s*)["']?(?:160|227|295|362|430|497|565|632)\b/,
    roots: ["app", "components"],
  },
  {
    name: "Phosphor icons only",
    why: "Icons are Phosphor, never Lucide. Import the icon from `@phosphor-icons/react/ssr`.",
    pattern: /from\s+["']lucide-react["']/,
  },
];

function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
      yield* walk(full);
    } else if (/\.(tsx|ts|css)$/.test(entry.name)) {
      yield full;
    }
  }
}

const IGNORE = "design-lint-ignore";
const ALL_ROOTS = [...new Set([...ROOTS, ...RULES.flatMap((r) => r.roots ?? [])])];

const files = [];
/** Every ignore comment in use, whether or not it is absorbing a hit. */
const ignores = new Map();
for (const root of ALL_ROOTS) {
  const dir = path.join(repoRoot, root);
  if (!fs.existsSync(dir)) continue;
  for (const full of walk(dir)) {
    const rel = path.relative(repoRoot, full).split(path.sep).join("/");
    const text = fs.readFileSync(full, "utf8");
    const lines = text.split("\n");
    files.push({ root, rel, text, lines });
    lines.forEach((line, i) => {
      if (line.includes(IGNORE)) ignores.set(`${rel}:${i + 1}`, 0);
    });
  }
}

// A guard that cannot find what it checks must not report agreement.
if (files.length === 0) {
  console.error(
    `design:lint — cannot run: no .ts, .tsx or .css files in ${ALL_ROOTS.map((r) => `${r}/`).join(", ")} under ${repoRoot}. Point --target at the consumer repo.`,
  );
  process.exit(2);
}

const covers = (e, rel) =>
  e.dir
    ? rel.split("/").slice(0, -1).includes(e.dir)
    : e.file.includes("/")
      ? rel === e.file
      : path.posix.basename(rel) === e.file;

let failures = 0;
const used = new Map(RULES.flatMap((r) => (r.exempt ?? []).map((e) => [e, 0])));

function report(rel, line, rule, excerpt) {
  failures++;
  console.error(
    `${rel}:${line}  ${rule.name}\n    ${excerpt.trim().slice(0, 120)}\n    ${rule.why}`,
  );
}

for (const rule of RULES) {
  const roots = rule.roots ?? ROOTS;
  for (const { root, rel, text, lines } of files) {
    if (!roots.includes(root)) continue;
    // Stories are specimens of production code and are held to it, but a
    // story may legitimately render a violation to document it.
    if (rule.filePattern) {
      const m = rule.filePattern.exec(text);
      if (m) {
        const line = text.slice(0, m.index).split("\n").length;
        report(rel, line, rule, m[0].trim().split("\n")[0]);
      }
      continue;
    }

    const pattern = new RegExp(rule.pattern.source, `${rule.pattern.flags}g`);
    const exemptions = (rule.exempt ?? [])
      .filter((e) => covers(e, rel))
      .map((e) => ({ e, ranges: e.within?.(text) ?? [[0, text.length]] }));

    let offset = 0;
    lines.forEach((line, i) => {
      const start = offset;
      offset += line.length + 1;
      // The ladder's digits are legitimate in code (a z-index, a duration);
      // it is the PROSE that teaches a retired value, so that rule reads
      // comments only.
      if (rule.commentsOnly && !/^\s*(?:\/\/|\*|\/\*|\{\/\*)/.test(line))
        return;
      const matches = [...line.matchAll(pattern)];
      if (matches.length === 0) return;
      if (line.includes(IGNORE)) {
        const key = `${rel}:${i + 1}`;
        ignores.set(key, ignores.get(key) + 1);
        return;
      }
      // Exempt by position, so a second hit sharing the line still fails.
      const by = matches.map((m) =>
        exemptions.find(({ ranges }) =>
          ranges.some(
            ([a, b]) => start + m.index >= a && start + m.index + m[0].length <= b,
          ),
        ),
      );
      if (by.every(Boolean)) {
        used.set(by[0].e, used.get(by[0].e) + 1);
        return;
      }
      report(rel, i + 1, rule, line);
    });
  }
}

const sum = (m) => [...m.values()].reduce((a, b) => a + b, 0);
console.log(
  `design:lint — ${files.length} files, ${failures} violation(s); ` +
    `${sum(used)} hit(s) exempted by ${used.size} exemption(s), ` +
    `${sum(ignores)} by ${ignores.size} ${IGNORE} comment(s).`,
);
const unused = (n) => (n === 0 ? " — unused, remove it" : "");
for (const [e, n] of used) {
  const where = e.dir ? `${e.dir}/` : e.file;
  console.log(
    `  ${where}${e.label ? ` (${e.label})` : ""}  ${n} exempted: ${e.reason}${unused(n)}`,
  );
}
for (const [where, n] of ignores)
  console.log(`  ${where}  ${IGNORE}, ${n} exempted${unused(n)}`);

process.exit(failures > 0 ? 1 : 0);
