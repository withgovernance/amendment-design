---
# ---------------------------------------------------------------------------
# PROVENANCE — check this before citing anything below.
#
# canonical-repo: withgovernance/amendment-design
# spec-version:   v2026.12.24
# authored-in:    Claude Design project 151c8ef0-0bee-488c-a286-bb4aeda9470b
#
# This file has TWO homes, which is the condition that produced every drift in
# CHANGELOG.md. The rule that keeps it honest:
#
#   RATIFICATIONS ARE AUTHORED HERE. THE REPO IS THE ONLY PUBLISHER.
#
# A ratification is not finished when this file changes. It is finished when
# the change is committed to the canonical repo, `spec-version` above is
# bumped in the same commit, and the consumer's pin moves. Until then the
# change exists but has not shipped, and no consumer should be told to follow
# it.
#
# STALENESS CHECK, first thing in any session that will cite this file:
# compare `spec-version` above against the canonical repo's latest tag.
#   - equal        → this file is current; proceed.
#   - repo newer   → THIS FILE IS STALE. Something was committed to the repo
#                    without coming through here. Reconcile before citing it;
#                    do not assume the difference is unimportant.
#   - repo older   → unpublished ratifications are sitting here. Publish them
#                    before starting new work, or the next consumer to sync
#                    gets a version that silently lacks them.
#
# Never hand-edit this file's copy in a consuming repo. Consumers pin a tag.
#
# VERSION SCHEME, ratified 2026-08-28: `vYYYY.MM.DD`, dated in UTC, with a
# `.N` serial appended from the SECOND ratification onward on the same UTC
# day. NOTE from 2026-08-28, which reached .10: THESE TAGS SORT
# LEXICOGRAPHICALLY, NOT NUMERICALLY — `git tag` lists v2026.08.28.10 before
# v2026.08.28.2. Sort with `sort -V` or read the CHANGELOG, which is ordered.
# day (v2026.08.28, then v2026.08.28.2). The scheme was silent on this and
# the second pass of 2026-08-28 hit it immediately: the date was taken and
# the only alternatives were overwriting a published tag or inventing a
# convention per session. Dated in UTC because the first 08-28 pass already
# was, and a mixed convention makes tag order stop matching history order.
# ---------------------------------------------------------------------------
name: Living Document
description: >-
  The design system for a legislative-intelligence product whose thesis is that
  the rule of law is a living document — rooted in history and institutions,
  but designed to evolve. The system has two layers. The ink layer is
  permanent: serif headings, Midnight Indigo primary, and one Momentum green
  carrying every action and every act of assent — the colors of constitutional
  stationery, archive paper, and the wax seal kept for issued artifacts. The
  aurora layer is alive: a soft blue-hour gradient that breathes beneath
  frosted glass surfaces, never competing with the ink but never static.
  Ink beneath, living breath above.

color:
  # -----------------------------------------------------------------------
  # INK LEGIBILITY — read this before choosing any coloured text token.
  # Three rules, ratified 2026-08-28 from measured renders. They compose:
  # the pair is necessary, the ground is necessary, and neither alone is
  # sufficient.
  # -----------------------------------------------------------------------
  ink-switch-is-palette-wide: >-
    RATIFIED 2026-08-28. THE LIGHT/INVERTED INK SWITCH IS A PROPERTY OF THE
    PALETTE, NOT OF GREEN. Every semantic family behaves the same way: the
    BASE token is the ink on light and fails inverted; the -soft counterpart
    does the reverse. success/success-soft, warning/warning-soft,
    danger/danger-soft, functional/functional-light, and action all measure
    the same shape. NOT ONE TOKEN IN THE PALETTE CLEARS 4.5:1 IN BOTH
    SCHEMES, which is why there is no such thing as "the" colour for a
    semantic meaning — there is a pair, and the scheme picks.
      SO: a semantic ink is its base token on light and its -soft
      counterpart under inversion. color.action.fill-rule-which-green is now
      ONE INSTANCE of this rule, not the rule; green was simply the family
      that got measured first. PAPER DOES NOT INVERT, so a status ink on
      paper is never the -soft token: in the dark room the base token takes
      a darker value there (lamp-lit-paper-inks).
      NO CONTRAST TABLE IS RECORDED HERE ON PURPOSE. See
      ink-ground-is-a-placement, which is why any such table would be a
      false constant.
  green-ink-is-one-token: >-
    RATIFIED 2026-10-17, decided by Jason from the ask row at the top of a
    dark page, where the aurora is strongest, with the inverted ink at the
    action fill, one step lighter and two steps lighter. GREEN INK IS
    --ink-success, ONE TOKEN THAT CARRIES THE SCHEME SWITCH: --color-success
    on light and on daylight paper; on lamp-lit paper a darker green
    (lamp-lit-paper-inks); under inversion a green ONE STEP LIGHTER THAN THE
    ACTION FILL, about the lightness of its hover. It replaces "--color-action
    under inversion" in fill-rule-which-green. Two reasons, both rendered:
    (1) the action fill as ink left the report line on a card's band at
    4.79:1 in the band, too thin a margin for glass; one step lighter is
    6.86:1 there. (2) A report and a control were the same green, so a count
    beside a CTA read as part of the button; a lighter ink separates "this
    happened" from "press me" by lightness, with the hue still the brand's.
    Two steps lighter was rejected: near the titles' luminance and saturated,
    it made counts the loudest thing on a card and haloed on dark.
    Consumers set green ink with the token and never write the switch.
    CARD GLASS IS A SUFFICIENT GROUND FOR IT: on material-thin or thicker,
    --ink-success needs no plate under a card's count or report line, inside
    the aurora band or out. RE-MEASURED 2026-12-10 (re-confirmed by Jason) on
    material-regular cards across the band, page content hidden so only the
    aurora sits behind the glass, worst pixel: LIGHT is the binding scheme,
    5.27:1 at the top-left lobe at 1440 and 5.28:1 at 390; dark 6.58:1 and
    6.74:1. The 2026-10-17 figure (6.86:1, dark named as the worst case)
    does not reproduce. EXTENDED TO material-thin 2026-12-10 (decided by
    Jason), so Live keeps its thin glass and green on its tallies: measured
    the same way on a dense grid across the band, LIGHT binds at 4.74:1 at
    1440 and 4.78:1 at 390; dark 5.95:1 and 6.11:1. The margin over 4.5:1 is
    narrow, so ANY change to the aurora band or to material-thin's opacity
    re-measures this before it ships. The carve-out is this one token: every
    other coloured ink still needs --canvas in the band, except
    --ink-eyebrow at its one site (eyebrow-ink-is-one-site). A material
    thinner than material-thin re-opens the question.
  eyebrow-ink-is-one-site: >-
    RATIFIED 2026-12-23, decided by Jason from preview/marketing-prose.html
    (?eb=secondary against ?eb=blue, both schemes, 390 and 1440). The
    section-divider eyebrow on a marketing page takes --ink-eyebrow, a
    blue-indigo with its own dark value. It makes a long page scannable:
    the eye finds each section's start without reading the headings. IT IS
    LICENSED ON THE BARE AURORA, the second carve-out from
    ink-needs-an-opaque-ground. MEASURED on a browser render of the band
    alone, page content hidden, worst pixel on a 4px grid: DARK binds at
    5.28:1 at 1440 and 5.34:1 at 390; light 5.69:1 and 5.72:1. It clears
    the band by more than --text-secondary does on the same pixels. Any
    change to the aurora re-measures it. WHY BLUE AND NOT GREEN: green ink
    means "this happened", so a green eyebrow read as a claim about its
    section (v2026.12.10.4). Blue carries no status meaning in this
    palette, and its hue sits inside the Blue Hour. ONE SITE: the
    section-divider eyebrow on a marketing page (registers.marketing-is-
    outside-the-table). It is not a link, a nav state, a status stamp, a
    numeral, a tag, a year or a stroke, and product rooms keep
    role-label-caps' own --text-secondary. A second site is a ratification.
    THE STYLESHEET'S HOOK: [data-register="marketing"]
    .role-label-caps.eyebrow-section. Consumers take the class, never the
    colour.
  lamp-lit-paper-inks: >-
    RATIFIED 2026-12-24, decided by Jason from preview/paper-dark-inks.html
    (?q=ink and ?q=stamp, 390 and 1440). LAMP-LIT PAPER TAKES DARKER INKS
    THAN DAYLIGHT PAPER. The sheet stays light in the dark room but is
    darker than the daylight sheet, so inks tuned for daylight fell under
    4.5:1 on it. Under [data-paper] in dark, four tokens take their own
    values: --text-secondary, --ink-success, --color-warning and
    --color-danger. Each status ink keeps its hue. --text-primary already
    held and does not change, and neither does anything on daylight paper.
    MEASURED by tools/check-contrast.mjs, worst pixel, at the sheet's left
    edge outside the lamp's pools (0,672 at 390; 0,716 at 1440; the same
    ratios at both widths), cream / parchment: secondary 4.99 / 4.90:1,
    success 5.38 / 5.19:1, warning 5.32 / 5.13:1, danger 5.26 / 5.07:1.
    A STAMP NAMES ONE TOKEN: warning and danger are redefined in the scope,
    so a consumer on paper writes the base token and no dark variant. That
    holds while nothing on paper paints either as a plate, and nothing does.
    Any change to a lamp-lit paper or its lamp re-measures all four.
  ink-ground-is-a-placement: >-
    RATIFIED 2026-08-28. ON THE LIVE CANVAS, CONTRAST IS A FUNCTION OF WHERE
    THE ELEMENT SITS, NOT OF THE TOKEN PAIR. The canvas carries the aurora,
    which is a gradient, so the ground moves continuously down the page and
    a token's contrast moves with it. MEASURED on the shipped render, dark
    scheme, one token (action) against the bare canvas at five vertical
    positions: 2.15:1 inside the aurora band at the top, rising to 6.32:1
    below it — a THREEFOLD swing with no change to the token, the scheme, or
    the material.
      SO: "--color-success is the light-mode ink" is necessary and NOT
      sufficient. The pair from ink-switch-is-palette-wide holds on an
      opaque, aurora-free ground. Inside the aurora band nothing in the
      palette holds; see ink-needs-an-opaque-ground.
      COROLLARY, and the reason this is a rule rather than a note: A SINGLE
      CONTRAST NUMBER FOR A TOKEN IS MEANINGLESS UNLESS IT NAMES THE
      POSITION IT WAS TAKEN AT. Two sessions measuring the same token on the
      same page disagreed by a factor of two, and both were correct for
      where they sampled. Quote the position or do not quote the number.
  the-skill-directory-is-a-third-home: >-
    RECORDED 2026-08-28, found by grepping for HEXP in a path nobody was
    watching. THE CONSUMER CARRIES A THIRD COPY OF THIS STYLESHEET at
    .claude/skills/amendment-design/colors_and_type.css — a REGULAR FILE,
    not the symlink the design/ directory uses — plus its own SKILL.md that
    differs from the canonical one.
    MEASURED STALENESS at the moment it was found: eight ratifications
    behind in one day. It carries --color-danger at the red-600 value that
    fails AA on the opaque ground, no --canvas-live, and the --hexp-*
    aliases that had just been deleted.
    THIS IS TRAP 1 REPEATING IN A NEW DIRECTORY, and worse than the original
    because of WHAT that directory is: it is the file an agent LOADS AS ITS
    SKILL when working in the consumer repo. So the staleness does not sit
    quietly in a docs folder — it is actively taught to the next session,
    which then produces work that looks like it is ignoring the design
    system while faithfully obeying a copy of it. That is the exact failure
    the trap list was written for, reproduced eight versions deep in a
    single day, which is the measure of how fast a copy rots when the system
    is moving.
    THE FIX IS NOT A SYNC, IT IS A SYMLINK. design/ already resolves to the
    canonical repo and has stayed correct through every ratification this
    week precisely because it cannot drift. A copy that must be remembered
    will be forgotten; there is one home. The consumer owns that checkout,
    so this is recorded here and handed over rather than fixed from here.
  materials-are-a-second-copy: >-
    RECORDED 2026-08-28. The token EXTRACTION sanctioned on 2026-08-28
    covers colour and radii; THE MATERIALS ARE NOT EXTRACTED. The consumer
    hand-reimplements every material as a Tailwind @utility, and at least
    one has drifted hard — material-chrome dark is 90% zinc there and
    bg-white/12 here, which is not a rounding difference, it is the
    opposite treatment. Worse, the consumer's stylesheet carries PROSE
    documenting the drift ("material-chrome: 12% white") in the register of
    a rule, so the copy reads as authoritative to anyone who opens it.
    This is trap 4 at file scale: a file that restates values IS a competing
    copy of the system, and the materials now have two homes the way
    DESIGN.md once did.
    NEEDS: the materials brought under the same regenerate-and-diff guard as
    the colour tokens. Until then, every material citation should be checked
    against colors_and_type.css rather than the consumer's utility.
  print-is-a-known-divergence: >-
    RECORDED 2026-08-30. SPEC AHEAD. `colors_and_type.css` carries a full
    `@media print` block — ink re-based to 100/45/45 rather than flattened to
    black, `.paper-*` backgrounds dropped because the stock already has a
    colour and banding is worse than nothing, measure taken from the 6.5in
    margin rather than a counted line, nav/fab/toaster/tabbar hidden, and the
    emboss suppressed because a deformation of a sheet prints as grey mud on
    the very artifact whose authority it carries. THE CONSUMER HAS NO PRINT
    STYLESHEET AT ALL.
    DELIBERATELY NOT SOLVED BY THE TOKEN GENERATOR. Emitting the three print
    token declarations would put print tokens in a file the next reader would
    take as print coverage, while the hidden chrome and the emboss rule — the
    two that actually matter on a Receipt — stayed missing. A partial copy
    that reads as complete is worse than an absence.
    NEEDS: the print block carried whole into the consumer, as a stylesheet
    rather than as tokens. Its own pass. Until then, ANY CLAIM THAT AN
    ARTIFACT PRINTS CORRECTLY IS UNVERIFIED — and the Receipt is where that
    claim matters most, since the ledger number is the proof precisely
    because the emboss cannot survive print.
  rationale-has-one-home: >-
    RATIFIED 2026-08-30, at the owner's direction, and it is trap 4 at two
    more scales — the code comment and the consumer's contributor doc.
    THE RULE: A COMMENT THAT EXPLAINS A CODE CONSTRAINT STAYS. A COMMENT THAT
    ARGUES A DESIGN DECISION GOES TO THE SPEC. The test is one question —
    WOULD THIS SENTENCE STILL BE TRUE AFTER A REDESIGN? If yes it is a
    constraint and it belongs where the code is. If a redesign would make it
    false, it is an argument, it has a home already, and the copy in the
    source will age against that home silently.
    WORKED, because the line is sharper in examples than in prose:
      STAYS — "next/font's generated CSS module is rejected under
        components/ as a CSS Module: Selector \"*\" is not pure." A
        Turbopack fact. Survives any redesign.
      STAYS — "axes: ['wdth'] is load-bearing; a cut fetched without it
        loads cleanly, renders approximately right, and silently collapses
        chrome to normal width — nothing errors." A silent failure mode of
        THIS CODE. An engineer deleting the array needs it.
      GOES — "the section title gives up 56% of its contrast headroom; two
        chrome plates meeting at the top-left form an L brighter than the
        cards they frame." The recession argument in full. Every word is
        already ratified prose; the copy can only drift.
      GOES — "at the fill's lightness white measures 2.90:1 and ink 6.42:1."
        A measurement, which is a token with a number written on it.
      TRIM — "appearance and target are two geometries; the fix is
        min-height, never more padding." Keep the instruction, drop the
        argument for the floor's value.
    A ONE-LINE POINTER IS PERMITTED AND USUALLY RIGHT — `role-label-caps, see
    DESIGN.md` — because it stops a maintainer from "fixing" something they
    cannot see the reason for. A pointer names; it does not restate.
    THE FINDING THAT MAKES THIS MORE THAN HOUSEKEEPING: THE CONSUMER HAD
    ALREADY WRITTEN THIS RULE DOWN. voyager's CLAUDE.md says plainly that
    design-system exposition belongs in DESIGN.md and not in component or CSS
    comments, and that a comment must justify itself to a maintainer who can
    already see the code. The design pass then put design exposition in
    twenty-two files. It was not defiance — THE DESIGN SIDE READ PRODUCTION
    AS EVIDENCE AND NEVER READ PRODUCTION'S RULES. The reading was
    one-directional, and this system's own instruction to "read production
    before rewriting a rule" is what made that feel complete.
    SO IT BINDS BOTH WAYS: THE CONSUMER'S CONTRIBUTOR DOC IS AN INPUT TO
    DESIGN WORK, not just a place design work leaves instructions.
    AND AT FILE SCALE — the consumer's CLAUDE.md must POINT AT THE PUBLIC
    REPO, `withgovernance/amendment-design`, AND RESTATE NOTHING. It
    currently restates the material table, the action colour with its oklch
    literal, the hard-rule list, and the spec's line count; and because it
    restates, it has already rotted. It still teaches Readex Pro and
    Merriweather as shipping, oxblood as the enacted colour, 40px buttons,
    and `hexp-*` as live deprecated aliases — every one of them retired, the
    axis DELETED. That is trap 1 recurring on schedule in the one file every
    contributor and every agent reads first. A pointer cannot rot. A summary
    always does.
  canvas-two-names: >-
    RATIFIED 2026-08-28, closing the divergence recorded at v2026.08.28.3
    after it was carried three passes. TWO DIFFERENT CANVASES WERE IN PLAY
    UNDER ONE NAME, and one token doing two jobs could only be right for
    one. They are now named:
      --canvas       THE OPAQUE GROUND. What ink-needs-an-opaque-ground
                     requires — no aurora, no translucency, so a coloured
                     ink has a FIXED contrast against it. Warm zinc,
                     neutral-100 / neutral-900. Unchanged in value, so
                     nothing consuming it has to move.
      --canvas-live  THE BLUE HOUR BASE of the Live register, beneath the
                     aurora layer. Cool slate light, and inverted the value
                     that lived as the literal #080c17 in the consumer's
                     body for the life of the product, named nowhere.
                     Painted by .amendment-app. NOT A GROUND YOU MAY MEASURE
                     INK AGAINST — the aurora moves it, per
                     ink-ground-is-a-placement.
    THE WARM/COOL SPLIT IS WHY THEY ARE NOT INTERCHANGEABLE, and it is a
    decision rather than an accident of two authors: zinc is warm and sits
    under the ink layer; the Blue Hour is cool and sits under a blue
    gradient. Substituting either for the other puts a warm ground under
    cool light or the reverse.
    HISTORICAL: this was the last live consequence of the spec and the
    consumer having two homes. It survived three ratification passes because
    each one had a louder finding in front of it — which is the argument for
    scheduling a carried entry rather than carrying it a fourth time.
  canvas-divergence-superseded: >-
    SUPERSEDED by canvas-two-names above. Kept as a stub because the
    v2026.08.28.3 changelog entry cites this key by name. This spec's .amendment-app paints var(--canvas) =
    neutral-100 light / neutral-900 inverted. The shipped body paints
    slate-100 light and a hardcoded #080c17 inverted, plus the aurora layer.
    The value that reaches the rendered surface is the shipped one, so that
    is what the system currently MEANS.
    THEY ARE NOT THE SAME ROLE, which is why this is a naming bug rather
    than a mismatch: #080c17 plus aurora is the LIVE register's ground, and
    the neutral pair is the OPAQUE ground that ink-needs-an-opaque-ground
    requires. One token is doing both jobs and can only be right for one.
    NEEDS: a named Blue Hour token for the Live base, leaving --canvas as
    the opaque reading/writing ground. Not decided here because the naming
    touches the register table and should move with it.
  ink-needs-an-opaque-ground: >-
    RATIFIED 2026-08-28, and it RETIRES A HARD RULE THAT HAD NEVER BEEN
    RENDERED. The rule said: chrome that must overlap the aurora carries
    material-chrome, "which re-establishes a ground." MEASURED, IT DOES NOT.
      Dark scheme, one position inside the aurora band, action as ink:
        glass with backdrop-blur   2.87:1
        glass, blur removed        3.45:1
        OPAQUE ground (--canvas)   6.10:1
      And ordering the materials by thickness does not help — every material
      lands between 2.6:1 and 3.0:1 for danger-soft in the band, with
      material-thick and material-chrome among the WORST, not the best.
      TWO MECHANISMS, and the second is the surprise. (1) Translucency
      passes the aurora through: a partly transparent panel over a gradient
      is still over the gradient. (2) backdrop-filter: blur(50px) samples a
      wide neighbourhood and AVERAGES NEIGHBOURING BRIGHT LOBES INTO the
      panel — so a glass panel near a bright lobe is LIGHTER than the canvas
      beneath it, which is the opposite of what a darkening overlay is
      supposed to do. Glass does not cover the aurora; it blends it.
      SO: COLOURED INK REQUIRES AN OPAQUE GROUND — and as of 2026-08-28
      that ground has a name, --canvas, distinct from --canvas-live which
      carries the aurora. See canvas-two-names. Until it was named this rule
      cited a DESCRIPTION, which is a literal waiting to happen. Glass is legal for
      primary/secondary text, which is a luminance ramp against its own
      material and does not depend on hue separation. Anything carrying a
      semantic hue as text — status, error, success, a stamp, a count —
      needs an opaque plate, and inside the aurora band it needs one
      regardless of scheme. TWO EXCEPTIONS, each measured: --ink-success on
      material-thin or thicker (green-ink-is-one-token), and --ink-eyebrow
      at its one site, on the bare band (eyebrow-ink-is-one-site).
      This is trap 3 collecting: the rule had no specimen, so it was wrong
      somewhere, and it was wrong exactly where it was most confidently
      cited.
  # -----------------------------------------------------------------------
  # COLOR SPACE — the authoring rule. Anything this system AUTHORS is
  # written in oklch(). Hex survives only where the value is a verbatim
  # Tailwind default we are aliasing, and is annotated as such, so the
  # alias stays greppable against the framework.
  #
  # CORRECTED 2026-08-28: for the NEUTRAL ramp that escape no longer holds.
  # Tailwind authors its own palette in oklch as of v4, so the hex is no
  # longer verbatim and no longer greps against anything — see color.neutral,
  # which now cites the framework instead of copying it. The escape still
  # covers a genuine one-for-one alias; it does not cover "this used to
  # match."  Text and border colors
  # are the one standing exception: they are opacity on pure black or
  # white (`rgb(0 0 0 / N%)`) because they must composite predictably
  # over glass, paper, and aurora alike — see color.text. A new authored
  # value must not enter the system as hex.
  # -----------------------------------------------------------------------
  # PRIMARY — Midnight Indigo. The institutional ink. Used for active nav,
  # default buttons, selected states — the user's own trail through the
  # product.
  # -----------------------------------------------------------------------
  primary:
    midnight-indigo-light: "#334155"   # slate-700 — hover / gradient top light
    midnight-indigo:       "#1e293b"   # slate-800 — default
    midnight-indigo-dark:  "#0f172a"   # slate-900 — active / gradient top dark
    plate-not-mark: >-
      RATIFIED 2026-08-28. PRIMARY IS A PLATE COLOUR. IT HAS NO INVERTED
      COUNTERPART AS A MARK, AND THAT IS A LIMITATION, NOT A GAP TO FILL.
      Midnight Indigo is dark by definition, so under inversion a primary
      RULE, UNDERLINE, BORDER or INK disappears into the canvas — measured
      on the shipped dark render, primary is 1.03:1 and primary-light
      1.37:1 against the ground, both far under the 3:1 non-text threshold.
      A primary PLATE is unaffected and correct in both schemes: the avatar
      is white on indigo and reads either way.
      NO TOKEN IN THE PALETTE CAN CARRY THIS. The one light-enough neutral
      family is functional, and functional MEANS the system — so borrowing
      it to mark the user's own trail would say the opposite of what the
      mark exists to say.
      SO: under inversion a primary mark resolves to the hairline neutral,
      and THE PRIMARY/SLATE DISTINCTION IS A LIGHT-MODE DISTINCTION. In dark
      the difference between "your trail" and "the system listening" is
      carried by position and label, not by hue. Say this out loud rather
      than shipping a substitute hue that quietly means something else — the
      blockquote bar already ships the neutral, and it is correct.
  # -----------------------------------------------------------------------
  # ACTION — Momentum green. Reserved for moments of intent AND for the
  # crowd's assent: CTAs, FAB, co-signs, counts, thresholds, answered
  # positions. One accent, because co-signing IS joining.
  # -----------------------------------------------------------------------
  action:
    # Momentum green. Sampled from the SHIPPED --aurora-curtain (lobe 2,
    # oklch .72 .19 160) brought down to button lightness — the product's own
    # light, not an authored hue. Replaced Oxblood 2026-08.
    action:       "oklch(.66 .148 160)"
    action-hover: "oklch(.72 .150 161)"
    action-active: "oklch(.60 .145 160)"
    action-label: "rgb(0 0 0 / 87%)"   # INK, not white — see below
    # One value in both modes. A bright fill needs no dark variant, and on the
    # dark canvas it is the only control that behaves like the aurora rather
    # than sitting on it.
    label-rule: >-
      The CTA label is ink. At L .66 white measures 2.90:1 and ink 6.42:1.
      Below about L .55 that reverses. Between roughly L .55 and L .60
      NEITHER label clears 4.5:1 — a saturated green sits almost exactly
      between white and black there. Do not move this token's lightness
      without re-measuring both labels.
  # -----------------------------------------------------------------------
  # SEAL — not a colour. A registrar's seal, a notary's seal, a corporate
  # seal: none of them are printed. They are PRESSED. The mark is a
  # deformation of the paper, not pigment applied to it. So the seal is a
  # BLIND EMBOSS — highlight up-left, warm shadow down-right, no ink at all.
  #
  # Oxblood is therefore retired from the system ENTIRELY (2026-08). It went
  # from the CTA because it shared a hue with semantic danger, vanished on the
  # dark canvas, and muddied against Midnight Indigo; it then went from the
  # seal too, because a seal that only appears once, on an artifact already
  # earned, has no business being the heaviest object on the page.
  #
  # There is no red in this system now except semantic danger. A jurisdiction's
  # own flag or seal at badge scale is reproduced as issued and sits outside
  # this rule (Icons → Jurisdiction identity marks).
  # -----------------------------------------------------------------------
  seal:
    treatment:  "blind emboss — see the .seal-emboss role"
    highlight:  "rgb(255 255 255 / 90%)"
    shadow:     "rgb(96 62 28 / 30%)"    # warm, because it is paper
    bite:       "rgb(96 62 28 / 10%)"    # the die's inner rule
    requires:   "paper. An emboss deforms a sheet; it has nothing to press into on glass or aurora."
    dark-mode:  "Better, not worse. Lamplit paper is warmer, so the shadow deepens."
    when:       "Issued artifacts only — post-send confirmation, Receipt, envelope postage corner. Never a button, never an avatar, never chrome."
  # -----------------------------------------------------------------------
  # FUNCTIONAL — Slate Blue. Attention without alarm. Used for focus rings,
  # the page-load progress bar, icon-button hover, and form highlighter
  # states. Never carries brand meaning on its own — only confirms that the
  # system is listening.
  # -----------------------------------------------------------------------
  functional:
    slate-light: "#94a3b8"     # slate-400
    slate:       "#64748b"     # slate-500 — default focus / loading
    slate-dark:  "#475569"     # slate-600 — hover
  # -----------------------------------------------------------------------
  # SEMANTIC — reserved for their conventional meaning. Never used for
  # brand-level decoration.
  # -----------------------------------------------------------------------
  semantic:
    success:      "#047857"   # emerald-700 — bill enacted, action completed
    success-soft: "#10b981"   # emerald-500 — positive badges
    warning:      "#92400e"   # amber-800 — admin notices, non-blocking alerts,
                              # deadline urgency. Moved from amber-700 2026-08-31,
                              # see warning-moved-to-amber-800.
    warning-soft: "#f59e0b"   # amber-500 — warning icon fills
    danger:       "#b91c1c"   # red-700 — destructive, error states
    danger-soft:  "#ef4444"   # red-500 — error badges. Red is now the ONLY warm
                              # in the system outside the seal, which makes
                              # destructive states clearer than they have been.
    danger-light: "#f87171"   # red-400 — danger ink on a dark conversation host
                              # only (Governance, “A hosted card's shape”).
    a-draft-is-not-a-warning: >-
      RATIFIED 2026-10-17, decided by Jason from PositionStatusBadge's states
      and the org positions list, both schemes, 390 and 1440. A DRAFT IS A
      STATE, NOT A WARNING: it takes the same neutral ink as Closed, and the
      two differ only by their label. Amber means something needs attention;
      a draft needs nothing until its author returns to it, and on a list
      where drafts are common, amber turned every unfinished row into an alert.
    danger-moved-to-red-700: >-
      RATIFIED 2026-08-28. MEASURED 4.39:1 as ink on the light opaque ground
      — under AA, on the very ground color.ink-needs-an-opaque-ground now
      REQUIRES. At red-700 it is 5.89:1. The plate improves too: a white
      label goes 4.83:1 to 6.47:1.
      THE STRUCTURAL ARGUMENT IS BETTER THAN THE NUMBER. Every other
      semantic base is the -700 step — success emerald-700, warning
      amber-700 — and danger alone sat at -600. It was the odd one out and
      it was the only one failing; those are the same fact. Moving it
      restores the convention rather than making an exception to it.
      The pair is unaffected: inverted ink is danger-soft, measured 4.71:1
      on the opaque canvas, unchanged.
      REPORTED AS UNFIXABLE — "there is no darker option, danger is already
      the darker red." There was: -soft is the LIGHTER neighbour, and the
      ramp continues downward past the base. Worth naming because the
      report was otherwise exactly right, and the one wrong clause would
      have turned a token change into a permanent AA exemption.
      NOT IN SCOPE: functional measures 4.33:1 on the same ground and is NOT
      moving. Its declared role is focus rings, progress, and hover states —
      graphical objects, which take the 3:1 threshold, and its own entry
      forbids it from carrying meaning as text. Do not "fix" it to match.
    warning-moved-to-amber-800: >-
      RATIFIED 2026-08-31. MEASURED 4.38:1 as ink on the card material it
      was designed to sit on (BillActionCallout, light, sampled top-left
      over the bright aurora lobe — position quoted per the contrast rule),
      3.99:1 on the bare canvas one step down, 3.84:1 on its own
      warning-tinted plate at 12px caps where 4.5 applies. At amber-800 it
      lands ~5.6:1 against the same sampled plate.
      THIS DELIBERATELY BREAKS THE ALL-BASES-AT-700 SYMMETRY that
      danger-moved-to-red-700 restored, and the two entries are the same
      lesson at different steps: THE CONVENTION WAS A PROXY FOR THE
      MEASUREMENT. Danger at -600 was the odd one out AND the failing one,
      so moving it to -700 served both; amber at -700 fails where emerald
      and red pass, because a hue's lightness at a given step is a fact
      about the hue, not the ladder. When the proxy and the measurement
      diverge, the measurement wins — a ramp position is not a contrast
      guarantee.
      THE PAIR IS UNAFFECTED: warning-soft stays amber-500 — icon fills and
      graphical uses at the 3:1 threshold, and the inverted ink for dark,
      where it passes. Re-measure any dark surface using the BASE token as
      text under inversion; there should be none.
    opaque-ground-is-not-uniformly-safer: >-
      RATIFIED 2026-08-28, and it is the honest cost of
      ink-needs-an-opaque-ground. THE OPAQUE GROUND IS DARKER THAN GLASS IN
      LIGHT AND LIGHTER THAN GLASS IN DARK, so requiring it moves every
      token in OPPOSITE DIRECTIONS BY SCHEME. It rescues inverted ink and it
      makes light-mode ink harder. Danger was the first token to fall off
      that edge and it is why danger moved.
      SO: when a surface moves onto the opaque ground, re-measure BOTH
      schemes. A rule that fixes one scheme is not neutral in the other, and
      this one was written from dark-mode evidence.
    danger-inverted-is-not-broken: >-
      INVESTIGATED AND CLOSED 2026-08-28, NO TOKEN CHANGE. Stage 2.5 reported
      that danger is the one family with no ink passing inverted, measuring
      danger-soft at 4.37:1 on glass and proposing a lighter token. RE-
      MEASURED against the actual grounds: danger-soft is 4.71:1 on the
      opaque canvas and 4.88:1 on the flat lower page — IT PASSES. It fails
      only on glass (3.8:1) and inside the aurora band (2.2–3.0:1), which is
      where EVERY token in the palette fails.
      SO THE FAMILY IS FINE AND THE GROUND WAS THE PROBLEM. The fix is
      color.ink-needs-an-opaque-ground, not a new red. Worth recording as a
      method note: the entry was measured at one position on one material
      and generalised to "the palette has a hole," which would have bought a
      token change to fix a placement bug. Measure the ground before
      changing the ink.
  # -----------------------------------------------------------------------
  # MOMENTUM — Emerald. The crowd's assent: co-signs, endorsements, counts
  # climbing. Shares emerald with
  # semantic success ON PURPOSE — "a demand advancing" and "a bill enacted"
  # are the same meaning, learned once. Sanctioned as a BRAND accent ONLY on
  # the Commons surface; elsewhere emerald stays strictly semantic. Belongs
  # to neither party — which is what makes it the right color for civic
  # participation (civic is not partisan).
  # -----------------------------------------------------------------------
  momentum:
    # These are ALIASES of semantic.success*, not separate values. The
    # sharing is deliberate — "a demand advancing" and "a bill enacted"
    # are one meaning, learned once — so do not fork the values in order
    # to make the Commons-only scoping rule machine-enforceable. That rule
    # is editorial and it is enforced in review, not by the token layer.
    emerald:        "= color.action"   # THE SAME GREEN as the CTA, deliberately.
                                       # Co-signing IS joining; a constituent
                                       # signing and the counter moving are one
                                       # event seen twice. Giving them one colour
                                       # states the thesis instead of hedging it.
    emerald-soft:   "= semantic.success-soft"   # #10b981
    emerald-onDark: "= color.action"   # retired as a distinct value 2026-08;
                                       # a bright accent needs no dark variant.
    fill-rule: >-
      DECIDED 2026-08. A green PLATE is a control; green INK is a report.
      Fill means press me. Anything green that is not a filled plate — a
      numeral, a chip, a stamp, a rule, a check — is reporting a fact that is
      already true. Meters, bars, and ribbons are exempt: they encode
      quantity, not affordance. The rejected alternative was filled-means-done
      / outline-means-available, which reads well on a checkbox and is wrong
      here: it ghosts the primary action, and a page where every state is a
      filled plate is a page where everything looks like a button.
    fill-rule-one-per-surface: >-
      RATIFIED 2026-10-11, decided by Jason. A filled green plate goes ONE
      PER SURFACE, ON THAT SURFACE'S PRIMARY ACT, and A CARD IS A SURFACE —
      as are the page, a sheet, a modal and a dock. A feed of ask cards
      carries one Co-sign plate per card; the page's own primary act (a hero
      form's submit, governed by button-cta.governs-form-submits) keeps its
      plate beside them. A second call to an act the page has already plated
      — a closing "Find your district" repeating the hero's — takes
      button-secondary.
      WHY THE CARD AND NOT THE PAGE: rendered with one plate per page, a
      button-secondary Co-sign on a card nearly vanishes into it (fill and
      ring both under 1.3:1 against the card), so the crowd act, the reason
      the feed exists, reads as a caption. THE COST, named: at 1440 the
      first screen of a feed can carry four identical plates, the hero's
      among them; at 390 it carries one.
      A COMPARISON ROW PLATES ONE CARD (RATIFIED 2026-11-04, decided by Jason
      2026-10-29 on /pricing). Where cards in a row are alternatives to one
      another — plans to choose between — the row is the surface and its
      act is choosing, so it carries ONE plate, on the recommended card (the
      middle plan), and every other card's act takes button-secondary. A feed
      is different: its cards are not alternatives, and each keeps its own
      plate.
      A SHARE OR RECRUIT ACT BESIDE PER-CARD PLATES IS NEUTRAL (RATIFIED
      2026-11-05, decided by Jason on the "Your district · nothing close"
      boards). Once a surface's plates are its cards' Co-signs, a closing
      Share or "bring a neighbor" outside the cards takes button-secondary,
      even when it is the page's main move. Co-sign stays the only green
      control, so green keeps meaning the act that counts.
      A SUBSCRIBER'S UPGRADE HOLDS THE PLATE (RATIFIED 2026-12-09, decided by
      Jason 2026-11-11 on the Settings boards). A plan card shown to someone
      who already pays still has a primary act, and it is upgrading:
      "Upgrade to {plan}" is button-cta. Managing billing is a row-action.
    fill-rule-which-green: >-
      SCOPE NARROWED 2026-08-28: this is ONE INSTANCE of
      color.ink-switch-is-palette-wide, which governs every semantic family.
      Read that first; what follows is the green case and its history.
      RATIFIED 2026-08-28, after stage 2 read the rule as self-contradictory
      and shipped the permissive branch. The two sentences do not disagree;
      they govern DIFFERENT TOKENS, and the missing sentence was this one.
      THREE distinct claims, and conflating any two produces the apparent
      contradiction:
        (1) FILL vs INK is global. A filled green plate is a control anywhere
            in the system; green ink is a report anywhere in the system.
        (2) WHICH green is ink is a CONTRAST fact, not a taste one.
            --color-action is a PLATE colour; as text it measures 2.62:1 and
            is FORBIDDEN. Green ink is --ink-success (color.green-ink-is-one-token):
            --color-success on light, a step lighter than the action fill
            under inversion. This was already specified — see
            registers.email.action and .inversion, where the switch is
            spelled out — but it lived only inside a profile, so the general
            case never found it. Stage 2 re-derived it by measurement and
            arrived at the same pair (success light / action dark), which is
            the best possible evidence that it is right and that it was in
            the wrong section.
        (3) WHERE A CROWD IS COUNTED scopes the MOMENTUM ACCENT — the brand
            use of green for co-signs, endorsements, tallies, threshold
            meters, per registers.live.palette-rule. It does NOT withdraw
            semantic success from its conventional meanings. `success` still
            means enacted, completed, verified, wherever those occur; that is
            what the "single, scoped exception" clause in the prose section
            was distinguishing, and reading the scope as global deletes the
            semantic family's entire reason to exist.
      SO, AS AN INSTANCE AND NOT A RULE: an ENACTED stamp is legal green
      ink (a bill enacted is success in its conventional sense), which
      means --ink-success, the switch in (2). It is never --color-action on light. AMENDED
      2026-08-28: this closing line previously read absolutely -- "it is
      --color-success ink ... NOT the action green" -- which, read alone,
      forbids in dark exactly what (2) requires there and ships the label
      at 3.56:1. The example is what a hurried reader reads, so the
      example has to carry the switch. A green plate that cannot be
      pressed is a violation under (1) regardless of which token it uses.
    fill-rule-corollary: >-
      A RULE THAT LIVES ONLY INSIDE A PROFILE OR A REGISTER IS INVISIBLE TO
      THE GENERAL CASE. The which-green answer sat in the email profile for
      three weeks and cost a full re-derivation. When a rule is discovered
      while writing a profile, hoist it to the section it actually governs
      and let the profile cite it — profiles are where general rules go to
      hide, because everyone reads them as being about email.
      ESCALATED 2026-08-28 — THIRD INSTANCE, SO IT IS NOW A PROCEDURE, NOT A
      LESSON. (1) which-green sat in the email profile and cost a full
      re-derivation. (2) The ENACTED example outranked its own rule in four
      more places nobody swept. (3) motion.rules said "never transition
      transform" while components.toggle specified a thumb slide — and a
      session applying the general rule literally removed a specified
      behaviour without ever reading the component entry.
      THE PROCEDURE: BEFORE DECLARING A GENERAL RULE ABSOLUTE, GREP THE
      COMPONENT AND PROFILE ENTRIES FOR ITS EXCEPTIONS. If one exists, hoist
      it into the general rule in the same pass. A general rule whose
      exception lives in a component is not a rule with an exception — it
      reads as absolute to everyone who does not happen to open that
      component, which is everyone.
    fill-rule-ink-ground: >-
      RATIFIED 2026-08-28. GENERALISED THE SAME DAY — the placement half of
      this entry is now color.ink-ground-is-a-placement, which governs the
      whole palette and supersedes the flat-canvas numbers below; they were
      taken on a nominal ground with no aurora and hold only there. The tint
      ceiling stands. GREEN INK IS ONLY AS LEGAL AS THE GROUND UNDER
      IT, AND "ON LIGHT" IS NOT A GROUND. (2) says --color-success is the
      light-mode ink; it does not say what it is legible ON, and the
      answer moves fast enough to matter. MEASURED, success ink:
      5.48:1 on pure white, 4.99:1 on the neutral-100 page ground the app
      actually renders, 4.32:1 on neutral-200 — a FAIL one plate step
      down. So:
        - Measure ink against THE GROUND IT LANDS ON, never a nominal
          canvas. The shipped stamp is background-transparent; it inherits
          whatever it is placed on, so its contrast is a property of the
          placement, not of the component. A number measured against white
          overstates the headroom by roughly a full point.
        - A GREEN TINT PLATE CARRYING GREEN INK CAPS AT 10%. Measured on
          the neutral-100 page ground, --color-action at 10% behind
          --color-success ink is 4.52:1 — clearing the bar by two
          hundredths. At 15% it is 4.31:1 and fails. The 10% that ships is
          a framework step nobody chose; it survives on measurement, not
          on intent, and it has no room to grow. Under inversion the same
          plate with --color-action ink has more slack (6.03:1 at 10%),
          which is why this reads as a light-mode ceiling.
      RESOLVED 2026-08-28, see color.action.tint-is-not-a-plate. A tint is
      not a plate; this entry's ceiling stands as the contrast half.
    tint-is-not-a-plate: >-
      RATIFIED 2026-08-28 from a rendered ladder, which is the only way this
      could have been settled. THE "FILLED PLATE" IN THE FILL RULE MEANS THE
      TOKEN AT FULL STRENGTH. A tint is not a plate at any alpha, and the
      question "at what alpha does tint become fill" has no answer because
      alpha is not the channel carrying the affordance.
      THE RENDER: a co-signed chip at 0 / 10 / 20 / 40% action tint beside a
      real CTA, both schemes. At 40% the chip reads as a filled badge and
      still does not read as the CTA, because the control's identity is
      carried by FOUR channels the tint never touches — full-strength fill,
      elevation, corner radius (a control is rounded-md, a chip is
      rounded-full), and an ink label rather than coloured ink.
      THE PHOTOMETRY AGREES: measured as share of the CTA's own separation
      from its ground, the ladder reaches at most 30% in light and 17% in
      dark. A tint never approaches the control at any alpha on the ladder.
      SO: status is INK ON NEUTRAL MATERIAL. A coloured plate belongs to a
      control. This answers the general case as well as the green one —
      there is no tint token in any family and there should not be one; a
      surface wanting to show status reaches for ink, not a plate.
      The 10% ceiling in fill-rule-ink-ground still binds, and it binds for
      contrast, not affordance. It sits well below where affordance would
      even become arguable, so one number does both jobs.
      DISSENT RECORDED: the implementation session read the dark ladder as
      "even 40% still reads as a label" and concluded the affordance
      threshold is scheme-dependent. Reviewing the same render
      independently, 40% dark reads as a filled pill, not a label. The
      disagreement does not change the outcome — no alpha reaches the
      control in either scheme — but it is exactly why the render is
      reviewed by someone who did not build it.
    unread-is-ink: >-
      RATIFIED 2026-10-17, decided by Jason from NotificationRow and the
      sidebar (expanded and collapsed) in green, --text-primary and
      --color-functional, both schemes. UNREAD IS PRIMARY INK, NEVER A
      COLOUR. Unread is neither a counted crowd nor semantic success, so
      green has no home here (registers.live.palette-rule). The unread dot is
      --text-primary; an unread count is --text-primary ink at
      role-label-caps' size, semibold, IN A FILLED --text-primary DISC
      (components.badge-unread, 2026-11-05) — the conventional unread badge,
      in ink rather than colour. The disc is a badge, not a chip. The row's icon takes neutral ink; an unread row's
      title is --sans-semibold. Primary ink clears 3:1 for the dot and 4.5:1
      for the count by a wide margin in both schemes; green failed 3:1 for
      the dot in light, and --color-functional failed for the count in dark,
      where it does not switch.
    climbing-is-slate-threshold-is-green: >-
      RATIFIED 2026-10-17, decided by Jason from the delivery hex tilegram and
      the district threshold meter, each in three readings at 390 and 1440,
      both schemes. A DATA FILL THAT ENCODES PROGRESS TOWARD A COUNTED CROWD
      CLIMBS THE RIBBON LADDER AND TURNS MOMENTUM GREEN WHEN THE THRESHOLD IS
      REACHED. THE THRESHOLD IS A BEGINNING, NOT AN END: delivery can begin
      and momentum commences there; the push continues past it. Copy and
      rules never call it done, finished or complete (corrected 2026-10-17
      by Jason). Meters, bars, ribbons and map fills are not plates
      (fill-rule's exemption covers them: they encode quantity, not
      affordance), and they are not held to text contrast; adjacent steps
      must separate from each other in both schemes.
      A UNIT ROW IS A METER (RATIFIED 2026-12-10, decided by Jason from the
      row in --color-momentum-soft and in --ink-success, both schemes): one
      dot per co-signer is a bar counted in people. Its dots are
      --color-momentum-soft, the delivered fill, exempt from the 3:1 non-text
      floor like any meter, ONLY WITH THE COUNT PRINTED BESIDE IT AS TEXT,
      which carries the number. --ink-success dots cleared 3:1 but in light
      outweighed the card's title and broke the match with the map and meter.
      HEX TILEGRAM STATUS (delivery map, one hex per state or district):
      none --ribbon-track, under threshold --ribbon-completed, at threshold
      and waiting --ribbon-active, delivered --color-momentum-soft. The
      viewer's own hex is a dashed --text-primary ring outside the hex. The
      ladder mirrors under dark (progress-ribbon.dark-ladder), so it never
      inverts; a fixed neutral step (a zinc value) does, and lit the empty
      hexes brightest in dark. In dark, delivered against waiting separates
      by hue more than luminance; that is accepted, since delivered is the
      one step that carries colour. HexStateMap's in-session emerald is live
      status, a different meaning, and stays its own.
      THRESHOLD METER (a district counting toward its co-signer threshold):
      --ribbon-active fill on a --ribbon-track track while it climbs; at the
      threshold the fill becomes --color-momentum-soft. It does not warm
      toward emerald by degrees: every emerald fill failed 3:1 against the
      light track, and a slate fill clears it in both schemes. The count is
      always printed beside the meter as text, which is what carries the
      number. THE COUNT LABEL MOVES WITH THE FILL: role-caption's secondary
      ink while the meter climbs, --ink-success from the threshold on, so
      label and bar never disagree (decided by Jason from the label in both
      inks at 92% and 100%, both schemes). The green says the threshold is
      reached and the next stage has opened.
  # -----------------------------------------------------------------------
  # NEUTRAL — the paper. Zinc scale, chosen for a warm-gray undertone that
  # complements slate-blue better than pure gray.
  #
  # THE FRAMEWORK OWNS THESE VALUES, not this file. CORRECTED 2026-08-28:
  # the ramp shipped here as hex, annotated "verbatim Tailwind default we are
  # aliasing" — which stopped being true when Tailwind moved its palette to
  # oklch in v4. MEASURED at v4.3.1: the framework has
  # oklch(96.7% 0.001 286.375) where this file had #f4f4f5, and
  # oklch(21% 0.006 285.885) where it had #18181b. Near-identical, and not
  # the same value — so a consumer re-emitting the hex would nudge every
  # zinc-* utility in its product off the framework's own value, in the
  # gamut where the difference actually shows, to fix nothing.
  #
  # So the ramp is named here and valued THERE. A consumer takes zinc, white
  # and black from Tailwind and does not redeclare them. This entry exists to
  # say WHICH ramp and WHY, which is the part a framework cannot carry.
  # -----------------------------------------------------------------------
  neutral:
    ramp:   "Tailwind `zinc` — the framework's values, not restated here"
    steps:  "50 · 100 (page canvas, light) · 200 · 400 · 500 · 700 · 800 · 900 (page canvas, dark)"
    white:  "Tailwind `--color-white`"
    black:  "Tailwind `--color-black`"
    why-zinc: >-
      Warm-gray undertone. Pure gray reads colder than the slate-blue
      primary and makes the aurora look like a cast rather than a light.
  # -----------------------------------------------------------------------
  # TEXT — opacity on black/white, per Apple HIG three-rung hierarchy.
  # NOTE: This approach is only safe because the Living Document aurora is
  # monochromatic low-chroma. On a rainbow aurora, opacity-text suffers
  # variable contrast; on this aurora it holds.
  # -----------------------------------------------------------------------
  text:
    primary-light:   "rgb(0 0 0 / 87%)"
    secondary-light: "rgb(0 0 0 / 60%)"
    tertiary-light:  "rgb(0 0 0 / 38%)"
    primary-dark:    "rgb(255 255 255 / 87%)"
    secondary-dark:  "rgb(255 255 255 / 60%)"
    tertiary-dark:   "rgb(255 255 255 / 38%)"
    # --text-nav-active. RATIFIED 2026-10-11. The Midnight Indigo trail on the
    # active nav item, icon and label. Primary as a mark disappears on the dark
    # ground (primary.plate-not-mark), so dark takes slate-300.
    nav-active-light: "var(--color-primary)"
    nav-active-dark:  "#cbd5e1"
  border:
    hairline-light: "rgb(0 0 0 / 5%)"
    hairline-dark:  "rgb(255 255 255 / 20%)"
    subtle-light:   "rgb(0 0 0 / 10%)"
    subtle-dark:    "rgb(255 255 255 / 10%)"
  # -----------------------------------------------------------------------
  # BACKGROUND — the Blue Hour. Three stops, all within indigo / slate /
  # parchment territory. Decoupled from the accent tokens in source but
  # derived from the same hue family: 250 and 270 (matching primary slate)
  # with a warm 60 parchment lowlight.
  # -----------------------------------------------------------------------
  background:
    canvas-light: "#f4f4f5"
    canvas-dark:  "#18181b"
    # CORRECTED 2026-09-14 to the values the product paints — see
    # the-aurora-is-three-things. Dark shifts its hues to 255 / 285 / 55.
    aurora-light:
      - "radial-gradient(ellipse 72% 55% at 15% 8% in oklab, oklch(0.84 0.09 250 / 0.48), transparent)"
      - "radial-gradient(ellipse 58% 46% at 85% 20% in oklab, oklch(0.86 0.07 270 / 0.40), transparent)"
      - "radial-gradient(ellipse 60% 50% at 50% 90% in oklab, oklch(0.92 0.05 60 / 0.40), transparent)"
    aurora-dark:
      - "radial-gradient(ellipse 72% 58% at 15% 6% in oklab, oklch(0.50 0.13 255 / 0.62), transparent)"
      - "radial-gradient(ellipse 60% 48% at 88% 16% in oklab, oklch(0.42 0.10 285 / 0.50), transparent)"
      - "radial-gradient(ellipse 62% 55% at 50% 94% in oklab, oklch(0.48 0.05 55 / 0.26), transparent)"

typography:
  fontFamilies:
    sans:  "Archivo, ui-sans-serif, system-ui, sans-serif"
    serif: "Newsreader, ui-serif, Georgia, serif"   # Scotch roman, opsz 6-72
    mono:  "IBM Plex Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
  notes:
    sansAxis: >-
      Archivo is variable along weight (100–900) and wdth (62–125), and it has
      a TRUE ITALIC at every weight. Replaced Readex Pro 2026-08-13: Readex was
      excellent chrome and wrong as a body face — wide, soft, evenly weighted,
      so word silhouettes flatten at paragraph length — and it had no italic at
      all, which is the real reason every italic in the system had to be serif.
      Body copy sits at wdth 100; institutional chrome (the section divider,
      the status stamp) moves to wdth 125 with --track-chrome uppercase letterspacing —
      a register that reads clerical without shouting.
      Two costs, stated. The chrome register is ~4% NARROWER than before:
      Readex at HEXP 60 measured 334px for "ARCHIVE COMMONS WRITING DESK" at
      12px; Archivo at wdth 125 — its ceiling — measures 322px. HEXP was the
      more powerful axis; the loss is recovered in tracking, not in size.
      SELF-HOSTED as of 2026-08-13 (fonts/Archivo-VariableFont_wdth_wght.ttf +
      the italic), so the chrome register no longer depends on a reachable CDN;
      verified on upload that wdth is alive (251.7px → 315.7px across 100 → 125)
      and the italic is drawn, not synthesized. Newsreader and IBM Plex Mono are
      still CDN. The standing hazard is a REPLACEMENT cut with the axis stripped:
      it loads cleanly and silently collapses chrome to normal width. And
      because chrome now sits at the ceiling, WIDTH can no longer separate four
      registers: ceremonial is distinguished by tracking and size instead.
      Correct hierarchy anyway, but a spec change, not a token swap.
      Consequence worth stating plainly: the width presets are NOT a monotonic
      ladder — chrome (125) is wider than display (120). Width separates the
      CLERICAL register from the EDITORIAL one; display escalates by size and
      weight, ceremonial by tracking. Do not normalize this into 100/110/120/125.
    serif-belongs-to-the-canvas: >-
      RATIFIED 2026-08-29 from the owner's read, which is a better rule than
      the one this file was about to write. serifIntent below said "Newsreader
      carries EVERY heading" and that is too broad.
      THE RULE, AND IT IS CHECKABLE BY LOOKING RATHER THAN BY CATEGORISING:
      A SERIF HEADING BELONGS TO THE CANVAS. INSIDE A CONTAINER, THE HEADING
      TAKES SANS — role-ui-heading. A serif hero on the aurora reads as the
      institution speaking. The same face heading a card, among sans
      contents, reads as odd, because the card is furniture and its header
      labels the furniture.
      THE ONE CARVE-OUT, so the rule does not strip the product of its voice:
      A FULL-BLEED BAND IS CANVAS (RATIFIED 2026-12-15, Jason). A material
      band that runs edge to edge with no inset ring is not a container for
      this rule: its heads are serif, at the display rung of their outline
      depth, as `/data`'s bands ship. A band inset from the edge or ringed
      is a container. Measured on preview/orgs-pay-earn.html (`?h=sans`):
      as role-ui-heading the column heads shrank to the size of the bold
      run-ins under them, and the columns lost their heads.
      A CONTAINER WHOSE CONTENT IS THE DOCUMENT IS NOT FURNITURE. A bill
      page, statutory text, the Receipt, a quoted excerpt — those are the
      record, their content is serif, and their headings stay serif. THE
      TEST IS WHAT IS INSIDE: a container holding a list, a control, or a
      summary is apparatus; a container holding the record is the record.
      THE DEFECT THAT FOUND IT: a dashboard card headed "Conversations" in
      serif. A HEADER THAT SHARES ITS CONTENT'S VOICE STOPS BEING A FRAME —
      it was doing the document's job for a piece of furniture.
      WHY IT HAPPENED, and it is trap 2 again: EVERY display role in this
      system is serif and THERE WAS NO SANS HEADING REGISTER AT ALL. The rule
      was not disobeyed; the alternative did not exist. role-ui-heading now
      does, and it is IMPLEMENTED IN colors_and_type.css rather than only
      described here.
      SEPARATELY, AND RESOLVED IN THE SAME PASS: role-display-minor was named
      in the designer agent's own role list and NEVER EXISTED IN THE
      STYLESHEET — a phantom carried in the one file that tells the author
      which roles are available. It is REMOVED rather than implemented,
      because role-ui-heading now occupies the size it claimed and shipping a
      second 1.125rem heading register would be two answers to one question.
      THE REMOVAL IS SUPERSEDED 2026-08-31: it conflated the document's quiet
      rung with the apparatus label. Placement
      (a-heading-belongs-to-whoever-it-works-for, below) separates them into
      TWO questions — ui-heading is the sans label INSIDE a container;
      display-minor is the serif voice above a card or inside the record —
      so two 1.125rem registers is no longer two answers to one question.
      role-display-minor is REINSTATED in colors_and_type.css. Production
      never stopped needing it: markdown h3/h4 in document content and
      outline sub-entries kept rendering through the consumer's own copy of
      the utility, which is exactly what "removed in the spec, alive in the
      product" looks like.
      A ROLE LIST IS A PROMISE. Every name on it must resolve in
      colors_and_type.css, and that is a one-line check nobody was running.
    a-heading-belongs-to-whoever-it-works-for: >-
      RATIFIED 2026-08-31, extending serif-belongs-to-the-canvas above from a
      typeface rule into the placement decision it was always downstream of.
      A section title has THREE legal placements and ONE test.
      INSIDE the card when the title is the card's own — it carries work
      scoped to the card. Specimens: Conversations, Following.
      ABOVE the card when the title is an entry in the page's outline.
      Specimens: the bill rail's Where it stands / Sponsors / Roll Call Votes.
      NEITHER when the content names itself — a composer's placeholder, a
      search field, a lone stat. Specimen: the composer.
      THE TEST IS THE SECOND CARD: could a sibling card join under this
      title? YES means the title is the page's — place it above. NO means it
      is the card's — place it inside. A count or a "View all" scoped to the
      card is EVIDENCE the title is the card's, not the qualifying condition;
      a bounded list with no controls still answers the second-card test.
      THE TYPEFACE THEN FALLS OUT RATHER THAN BEING A SECOND CALL. Above the
      card is the canvas — serif, at the rung matching the title's OUTLINE
      DEPTH: role-display-section for a top-level entry, role-display-minor
      for a sub-entry (forcing every canvas title to 24/800 would flatten
      the page's hierarchy). Inside the card is apparatus — role-ui-heading,
      sans. Placement and voice are ONE
      decision, and serif-belongs-to-the-canvas becomes this rule's
      consequence rather than a separate judgment. (Placement does not waive
      the ground: canvas ink on the aurora still rides
      a11y.contrast.band-is-bounded.)
      NEVER BOTH — a serif title above plus a repeated label inside is the
      failure this rule exists to prevent, and it is exactly what ships when
      two sessions each add "the missing" title. AND NEVER MIX THE TWO
      PLACEMENTS INSIDE ONE COLUMN — a column reads as one apparatus or one
      outline, not an alternation.
      THE CONVERSATION COROLLARY, which looked like an exception and is the
      rule's third specimen: in a dialogue THE CONTAINER BOUNDARY IS THE
      VOICE BOUNDARY. The user's message sits in a bubble — contained,
      apparatus, sans. The reply floats on the canvas — the record, serif.
      Neither carries a heading, because A MESSAGE NAMES ITSELF. Mixing
      voices in one view is not drift here; the surface is carrying the
      voice distinction, which is the placement rule doing its job.
      APPARATUS INK IS SANS, ALL OF IT — added 2026-08-31, same day. The
      heading, its count, the entry titles, the timestamps: ONE SURFACE, ONE
      FAMILY. A count is metadata ink in ITS SURFACE'S voice —
      role-metadata (serif) beside a serif heading on canvas or record,
      role-metadata-sans beside role-ui-heading inside a container. The
      defects that found it: a serif "12" beside a sans "Asks", and serif
      conversation titles over sans timestamps inside one card.
      USER VOICE DOES NOT OVERRIDE PLACEMENT. A user-set conversation title
      in a list is a LABEL NAMING A LINK, not quoted speech — voice is
      honoured where speech is QUOTED (role-quote, ≥1.125rem italic), and
      the same string earns its serif where it stands as the conversation
      page's own title on the canvas. rules-bind-the-system-not-the-user
      governs what the user may PUT THERE, not what family the list sets
      it in.
    serifIntent: >-
      NARROWED 2026-08-29 by serif-belongs-to-the-canvas above: "every
      heading" means every heading ON THE CANVAS or on a document surface.
      Newsreader carries every heading. A serif for the ink layer is a
      deliberate civic gesture: this is a document, not an app UI. A SCOTCH
      ROMAN specifically — the face of the nineteenth-century press and the
      printed record. It reads "set and issued" rather than "posted".
      Replaced Merriweather 2026-08 (audit §3.9). The deciding factor was
      structural, not stylistic: Merriweather is variable on WEIGHT but has
      no OPTICAL SIZE axis, so a single drawing had to serve both a 38px bill
      title and 15px statutory text.
    serifOpticalStops: >-
      ALWAYS set an opsz stop; the axis defaults high and a Scotch roman at
      the display end has hairlines far too fine for body copy.
        --serif-display  opsz 60 / wght 800   headings, bill titles, Receipt
        --serif-text     opsz 16 / wght 450   body, statute, analysis
        --serif-quote    opsz 24 / wght 400   quoted voice, 18px and up
      Text weight is 450, a half-step above regular: it reads sturdy rather
      than heavy, and it matters most on lamplit dark-room paper where a fine
      stroke loses contrast against the warm tan.
    weightCalibration: >-
      ONE sans weight scale (typography.fontWeights.sans). The former
      parallel light/dark scales are retired. The sans does bloom on a
      dark canvas, but only visibly at display sizes, so the correction is
      a single CSS-layer rule on the display roles — under `.dark`,
      display-hero and display-stat drop roughly 45 weight units — and it
      appears nowhere in component code. Contributors name one weight.
      Merriweather uses the canonical 100–900 scale.
      RECALIBRATED TO CANONICAL 2026-08-13. The old ladder (160/227/295/362/
      430/497/565/632/700) interpolated Readex's range to compensate for Readex
      reading optically heavy; Archivo does not, and its named instances at
      100…900 are the designer's own drawn stops. MEASURED by ink coverage of a
      fixed pangram at 16px (scratch/weight-measure.html): the old upper ladder
      ran one to two steps under its own name — "semibold" 497 had the ink of
      Archivo's MEDIUM (297,388 vs 298,483 at 500), "bold" 565 was lighter than
      its SemiBold, "black" 700 was exactly its BOLD, and 800/900 were
      unreachable. The scale is now plain 100…900.
      THE COST: --sans-semibold moves 497 → 600, +13% ink, and that token is the
      CTA label, the chrome label, the ceremonial register and the seal — all
      get visibly heavier. Correct, since they were rendering as Medium under a
      SemiBold name, but it is the visible change. Body moves 362 → 400 (+5%).
    weightLiterals-warning: >-
      ADDED 2026-08-27, after the recalibration's retired values came back
      into this file twice — once in a block written the same week the
      recalibration was ratified. Prose quoting a weight is a copy of a
      token, and 497 survives an edit that 600 would not, because 497 looks
      deliberate: nobody re-derives a number that specific. THE RULE: when
      citing a weight in prose, cite the TOKEN (--sans-semibold), not the
      number; if a number is unavoidable, it is a candidate for the next
      grep. Every retired-ladder value (160/227/295/362/430/497/565/632)
      is a search term, permanently.
    darkMetrics-invariant: >-
      ESTABLISHED 2026-08-27, and it is a property to protect rather than a
      note. Retiring the parallel dark weight scale left exactly THREE
      dark-scoped rules in the stylesheet that touch a type metric, and all
      three are lighter-or-equal (role-stat-display 700 → 650, and one
      dark:font-medium utility on a free-wrapping bubble). A lighter weight is
      narrower, so it cannot clip where the light mode did not. THEREFORE:
      light-clean implies dark-clean for clipping and horizontal overflow,
      provable over the whole stylesheet instead of sampled over stories.
      This is what a single weight scale BUYS — it is not merely tidier.
      Do not reintroduce a dark-only size, weight, tracking, or family
      without knowing that this invariant is what you are spending.
    widthDiscipline: >-
      Chrome width + uppercase is a specific signal (institutional chrome
      label). It should not become ambient noise. It has the two sites
      typography.chrome-sites-are-closed names — the section divider and the
      status stamp — and no others.
    widthDiscipline-measured: >-
      MEASURED 2026-08-27, and the measurement decided a reading the prose
      could not. A stat caption was called "chrome drift" and moved TO
      role-label-caps; at wdth 125 + 0.12em tracking "Endorsements" is 150px
      of unbreakable word in the twin-plate's 144px slot. It clipped. The
      clip is the argument: the chrome register is WIDER than the caption
      register, so a small label in a fixed narrow plate cannot be chrome
      without the plate being widened — and widening is layout, not type.
      Stat captions are `role-caption` (12px, weight 400, sentence case).
      The general rule: when it is ambiguous whether a small label drifted
      OFF chrome or INTO chrome, set it at chrome width and see whether its
      container can hold it. Chrome is for labels whose container was
      designed for chrome's width.
  fontWeights:
    # One scale. Dark-mode optical bloom is handled at the CSS layer on the
    # display roles only — see typography.notes.weightCalibration.
    sans:
      thin: 100
      extralight: 200
      light: 300
      normal: 400
      medium: 500
      semibold: 600
      bold: 700
      extrabold: 800
      black: 900
    serif:
      thin: 100
      light: 300
      normal: 400
      medium: 500
      semibold: 600
      bold: 700
      extrabold: 800
      black: 900
  widthPresets:
    # 104, NOT the axis default, and not a rounding. Widening a face lowers its
    # character count: measured in a 28rem column at 16px, Readex at HEXP 2 (the
    # face the measure was calibrated on) set 56 characters; Archivo sets 63 at
    # wdth 100, 60 at 104, 59 at 106, 57 at 110. At the default, body copy is
    # seven characters a line tighter than before the family changed — a silent
    # change nobody chose. 104 is also where Archivo's O is a circle (ink ratio
    # 1.014; true 1.000 at ~102). Parity with Readex needs ~110, where lowercase
    # stops reading as a text register. Applied 2026-08-14.
    sans-body:        '"wdth" 104'   # paragraphs, UI text
    sans-chrome:      '"wdth" 125'   # institutional chrome labels — use sparingly
    sans-display:     '"wdth" 120'   # hero stat numerals
    sans-ceremonial:  '"wdth" 125'   # once per page; tracking carries it, not width
  tracking:
    track-chrome:     "0.08em"   # 0.12em until 2026-10-17 (chrome-tracking-is-for-reading)
    track-ceremonial: "0.20em"
  axis-must-be-declared-and-measured: >-
    RATIFIED 2026-08-28, replacing a rule whose stated reason was false.
    The old note said Archivo is self-hosted "so the chrome register
    survives a blocked or offline CDN". That never distinguished this face:
    Newsreader and IBM Plex Mono are fetched from Google in the same file,
    so an outage already takes the body and the mono, and chrome surviving
    alone is not a posture anyone chose.
    MEASURED AGAINST THE LIVE CDN. Google DOES serve Archivo's full width
    axis when asked — css2?family=Archivo:wdth,wght@62..125,100..900
    returns font-stretch: 62% 125%, italic included. So self-hosting is not
    what makes the axis available and the CDN is not what strips it.
    BUT THE DEFAULT IS WRONG, AND SILENTLY. Ask without the axis —
    family=Archivo:wght@100..900, or the bare family name — and Google
    PINS font-stretch TO 100%. No error and no warning: the font loads,
    renders, and THE ENTIRE CHROME REGISTER COLLAPSES TO NORMAL WIDTH.
    SO THE RULE IS ABOUT WHERE THE AXIS LIVES, NOT ABOUT UPTIME.
    SELF-HOSTED, THE AXIS IS A PROPERTY OF THE FILE — in the bytes, and it
    cannot be forgotten. ON A CDN IT IS A PROPERTY OF THE URL — a query
    parameter that a regenerated config, a copied snippet or a hand-edited
    link drops without saying so. A property of a file cannot be omitted; a
    property of a request is omitted BY DEFAULT. That is a weaker place to
    keep something the whole chrome register depends on, and it is the
    honest cost of moving to the CDN rather than a reason not to.
    THIS IS retired-axis-fails-silently FROM THE OTHER SIDE: there the axis
    was present and retired, here it is requested and absent. Same silence,
    and it belongs to the same family.
    THE REQUIREMENT, whichever host is chosen: THE AXIS IS DECLARED
    EXPLICITLY and the load is VERIFIED BY MEASUREMENT, never by the page
    looking right — a collapsed axis looks like a slightly narrower design,
    not like a bug. Set a chrome string at wdth 125 and at wdth 62 and
    confirm the widths DIFFER. "HOUSE OF REPRESENTATIVES" at 12px measures
    roughly 230px against 116px across that range; equal numbers mean the
    axis did not load. This check is cheap, it is the only thing that
    catches the failure, and it belongs in CI rather than in a comment
    asking the next person to remember.
    THE MOVE IS FINE, AND THE OBJECTION THIS ENTRY RAISED WAS WRONG.
    CORRECTED 2026-08-28. It said the hosting choice turned on a
    non-typographic consideration — that Google Fonts sends every viewer's IP
    to Google, which a German court found unlawful under GDPR in 2022. THAT
    IS TRUE OF A RUNTIME CDN LINK. IT IS NOT WHAT THE CONSUMER DOES.
    The app uses next/font/google, WHICH SELF-HOSTS AT BUILD TIME: Next
    downloads the files during the build and serves them from the
    deployment's own origin. VERIFIED — no reference to fonts.googleapis.com
    or fonts.gstatic.com anywhere in the consumer's app or components. No
    viewer IP reaches Google. "Google-hosted" here means GOOGLE AS A
    BUILD-TIME SOURCE, not as a runtime CDN, and THE TWO HAVE OPPOSITE
    PRIVACY PROPERTIES UNDER THE SAME NAME.
    I RAISED IT WITHOUT READING THE IMPLEMENTATION and told the consumer to
    hold on it. Not a wrong measurement but a WRONG ASSUMPTION ABOUT WHAT WAS
    BEING MEASURED, used to stop someone else's work. Reading one import line
    would have settled it.
    WHERE IT DOES STILL APPLY, a different surface: this file's own
    colors_and_type.css carries an @import from fonts.googleapis.com for
    Newsreader and IBM Plex Mono, so anything linking the drop-in directly —
    the preview/ specimens, any standalone consumer — DOES fetch from Google
    at runtime. Low stakes for specimens; real if the drop-in ever faces
    users.
  measure-before-you-shrink: >-
    RATIFIED 2026-08-28, and it is the missing half of a rule this file has
    had since the stat-caption question. That ruling said: IF A LABEL NO
    LONGER FITS AT 12PX, THE LAYOUT IS THE PROBLEM. It answered the case
    where a constraint is real. IT NEVER ANSWERED THE COMMON ONE, which is
    that most sub-floor type has NO CONSTRAINT BEHIND IT AT ALL — it was
    shrunk by habit, because small type reads as fine print and a bill's
    title page is supposed to look like fine print.
    MEASURED on the held statutory surface at 390: "HOUSE OF
    REPRESENTATIVES", the longest string in the title-page apparatus, sets
    251px at 12px with --track-chrome, in a column 358px wide. IT FITS WITH
    OVER 100PX TO SPARE, and it had been shipping at 11px. Nothing was
    tight. Nothing had to give. Four more strings in the same block were
    under the floor for the same non-reason.
    SO, BEFORE LOWERING TYPE BELOW THE FLOOR — WHICH YOU MAY NOT DO — AND
    BEFORE CONCLUDING THE LAYOUT MUST CHANGE: measure the string at 12px in
    the container it actually lands in. The three outcomes are different
    work. It fits: raise it, change nothing else, and that is most cases.
    It does not fit and the container can widen: widen it. It does not fit
    and the container cannot widen: the layout is the problem, per the
    stat-caption ruling, and that is the rare case rather than the default.
    WHY THIS NEEDS SAYING: the expensive reading of the floor rule is
    "sub-12px means a layout redesign", which makes every violation look
    costly and is why forty of them sat unfixed behind a held surface. Most
    are a one-line change. The measurement is what tells you which kind you
    have, and it takes a minute.
  uppercase-has-two-homes: >-
    RATIFIED 2026-08-28. AMENDED 2026-08-31 — THREE registers now; the key
    keeps its name because references do. UPPERCASE IS LEGAL IN EXACTLY
    THREE REGISTERS, and the hard rule naming only one was the fourth
    instance of a general rule whose exception lives somewhere else — here
    the exception is a WHOLE ROLE rather than a clause, which is why it
    read as absolute for so long.
      CHROME      role-label-caps — 12px, sans-chrome, track-chrome,
                  secondary ink. Its sites are a closed list (below).
      DESIGNATION role-designation — 0.875rem, sans-chrome, track-chrome,
                  semibold, PRIMARY ink. A designation REPEATED at text
                  size, wherever it sits — leading a table row or card,
                  or trailing a line as bare text, never in a chip
                  (components.chip.filter-controls-only): bill slugs,
                  jurisdiction codes. Ratified 2026-10-17 from a
                  jurisdiction code after a sample question in
                  role-designation, role-caption and chrome caps:
                  position does not change what the text is. Added 2026-08-31:
                  the taxonomy below already distinguished designation
                  from sentence but gave a repeated designation nowhere
                  to live — ceremonial is once per page at display size,
                  chrome is a label at 12px — so prod improvised (a bill
                  slug at unowned inherited 16px, still on the retired
                  width axis) and the migration mis-slotted it into
                  role-label-caps, shrinking a row-leading identifier to
                  a field label. Both were the same gap.
      CEREMONIAL  role-ceremonial — display size, sans-ceremonial,
                  track-ceremonial, semibold, ONCE PER PAGE.
      CALENDAR    role-calendar-month — the month over a calendar tile's
                  day numeral, and nowhere else. The caption size, BODY
                  width, a trace of tracking, semibold, secondary ink.
                  Added 2026-10-16: a printed calendar's month is caps,
                  and at chrome width it was the loudest thing on a tile
                  whose job is the numeral. At body width it reads smaller
                  without going under the floor. It is not a chrome site.
    Chrome and ceremonial share a width preset, so what separates them is
    TRACKING AND SIZE — this file already says so under widthPresets. A
    ceremonial element that is not tracked to 0.20em is not ceremonial; it
    is a chrome label that has been made big.
    THE TEST, because "display-size uppercase" is not self-evidently one or
    the other: IS THE TEXT A DESIGNATION OR A SENTENCE? A designation is a
    name assigned to a thing and carried on the artifact — a bill
    identifier, a place of issue, a seal monogram. It is ceremonial. A
    sentence is something a person wrote — "Browse bills by state",
    "Message Dispatches", "This page was vetoed." Those are HEADINGS, and
    the hard rule's main clause governs them: serif, mixed case, not
    tracked out. Setting a sentence in tracked uppercase does not make it
    ceremonial; it makes it hard to read at the size that was supposed to
    make it grand.
    SO a bill detail page is correct with the identifier ceremonial and the
    title in serif beneath it — the designation is set, the human sentence
    is read. THE CEREMONIAL IDENTIFIER IS THE BILL PAGE'S h1 (ratified
    2026-11-04, decided by Jason 2026-11-03 from the bill-page boards, the
    identifier as h1 against a serif short title as h1 with the designation
    above it): "H.R. 7008" names the page, and the title beneath it is the
    page's first sentence, not a second heading competing for the outline.
    It takes the role whole; tracking typed by hand beside the role is a
    chrome label made big. AND A TABLE OF BILLS is correct with each slug in
    role-designation leading its row — the same designation, at the size
    of a thing that repeats.
  chrome-tracking-is-for-reading: >-
    RATIFIED 2026-10-17, decided by Jason from the section divider and the
    status stamps at 0.12em, 0.08em and 0.05em, both schemes. --track-chrome
    IS 0.08em. At 0.12em on the wdth-125 face at 12px, a longer label ("IN
    COMMITTEE") read as separate letters rather than a word; at 0.05em the
    caps stopped reading as a register and looked like bold body text.
    0.08em holds the words together and keeps the clerical register. It
    narrows every chrome label and designation, so it can only make a fit
    that passed pass by more; measurements in this file taken at 0.12em are
    dated and remain conservative.
  chrome-sites-are-closed: >-
    RATIFIED 2026-10-11, landing Jason's 2026-09-10 ruling, which only its
    form-labels part had reached. role-label-caps has exactly TWO sites: the
    section divider (the eyebrow over a section) and the status stamp. A
    designation — a bill slug, a jurisdiction code — is role-designation.
    Everything else that took chrome caps is sentence case: table and footer
    column heads, form labels, counts, nav labels in both navs
    (nav-labels-are-not-chrome), breadcrumbs, progress-ribbon milestones and
    the `Sources:` prefix. A third site is a ratification. THE WORDMARK SET
    AS TYPE IS NOT A THIRD SITE: it takes chrome's register as a
    designation, and like role-designation it takes PRIMARY ink, never the
    label's secondary (ratified 2026-10-17, decided by Jason from the navbar,
    sidebar and footer in both schemes: in secondary the product's name sat
    fainter than the nav item under it and faded into the footer's grey
    prose). ITS SIZE AND TRACKING ARE CHROME, AT EVERY SITE: role-label-caps'
    size and --track-chrome, in primary ink — navbar, sidebar and footer
    alike, one name at one size (ratified 2026-10-17, decided by Jason from
    the three sites in both schemes against a size one step larger and
    against --track-ceremonial at chrome size; the larger size was barely
    visible and split one name across two sizes, and ceremonial tracking
    without the ceremonial size is a chrome label made wide). The month on a
    calendar tile is not chrome; it has its own role (role-calendar-month).
    A DIVIDER MAY CARRY A QUALIFIER (ratified 2026-10-12): the caps word,
    then a role-caption in sentence case beside it — "Canvas hue" + "same
    opacity". The caption is its own role, not caps, so it adds no site.
    AND SHORT, NOT REPEATED. Wide tracked caps hold a short label, never a
    phrase, and never lead a row that repeats down a list. Multi-word caps at
    chrome size are hard to read, and repeated they turn a list into a wall
    of caps. A repeated row-leader is a designation or it is sentence case.
  retired-axis-fails-silently: >-
    RATIFIED 2026-08-28, and it changes what the permanent grep set IS FOR.
    HexStateMap was setting font-variation-settings: 'HEXP' 100 IN LIVE
    CODE, on a face with no such axis. CSS does not error on an unknown
    variation axis — it ignores it. So the line ran, produced no warning,
    produced no effect, and looked like a deliberate typographic decision
    to every reader for as long as it was there.
    THE GREP SET IS A CORRECTNESS TOOL, NOT DOCUMENTATION HYGIENE. That
    distinction has been wrong in this file until now: the set was justified
    by prose ageing badly. The real reason is that font-variation-settings,
    like several CSS properties, FAILS SILENTLY ON A NAME IT DOES NOT KNOW —
    so a retired axis in live code is indistinguishable from a working one
    at every level except the rendered glyph. Neither the compiler, the type
    checker, nor a rendering test that does not measure the axis will catch
    it. A grep will.
    AND IT IS WHY THE GREP SET MUST COVER COMMENTS AND CODE ALIKE. The same
    string in a comment is a stale instruction; in a declaration it is a
    stale instruction the browser is dutifully ignoring. The second is worse
    and looks identical.
    COROLLARY FOR ANY RETIRED NAME: prefer deleting the alias to keeping it
    resolving. A name that fails loudly is found in one run; a name that
    resolves to something reasonable is found when someone greps for it,
    which is to say maybe never. This is why the hexp-* aliases were deleted
    rather than kept (see hexpAxisRetired).
  a-guard-may-degrade-but-never-silently: >-
    RATIFIED 2026-08-28, revising a position this file and the implementation
    session had already agreed on — which is why it is recorded rather than
    quietly applied. THE FOURTH AND SHARPEST MEMBER OF THE SILENT-FAILURE
    FAMILY: the first three are things that fail without complaining; this
    one is A CHECK THAT REPORTS SUCCESS IT DID NOT EARN.
    THE AGREED POSITION WAS "a guard that skips on a missing credential is
    not a guard", so the job should fail hard. That is right about SILENCE
    and wrong about DEGRADATION, and the operational argument is the one
    that decides it: A JOB THAT IS RED FOR REASONS UNRELATED TO THE PR THAT
    TRIPS IT IS A JOB SOMEONE DELETES. Permanent red is not a strong guard;
    it is a guard with a countdown on it. The failure mode we were guarding
    against — nobody notices the check did not run — arrives anyway, later,
    and takes the whole job with it.
    SO, TWO TIERS:
      TIER 1 runs always and needs no credential. It compares the
        spec-version stamp in the generated token file against the pinned
        ref, which catches THE LIKELY MISTAKE — the pin moves and nobody
        regenerates — using only files the consumer already has.
      TIER 2 is the real regenerate-and-diff, when the credential exists.
        Its ABSENCE POSTS A WARNING NAMING THE CHECK THAT DID NOT RUN.
    Degraded loudly, not skipped silently. The rule generalises past CI:
    A CHECK THAT CANNOT RUN MUST SAY SO IN THE PLACE ITS RESULT WOULD HAVE
    APPEARED. A green tick standing in for an absent check is worse than a
    red one, because the red gets argued with and the green gets believed.
    COROLLARY, and it is the honest cost: a credential-free tier is weaker
    than the check it stands in for, so it must be described by what it
    CATCHES rather than by what it guards. Tier 1 does not verify the tokens
    match the spec; it verifies nobody moved the pin without regenerating.
    Saying more than that would make the tier itself the thing that lies.
  rules-bind-the-system-not-the-user: >-
    RATIFIED 2026-08-28, after a rule in this file was applied to a person's
    keystrokes. THE DESIGN SYSTEM GOVERNS WHAT THE PRODUCT RENDERS BY ITS OWN
    CHOICE. USER-AUTHORED CONTENT IS NOT A DESIGN SURFACE.
    WHAT HAPPENED: conversation titles carried leading emoji, which read as a
    violation of the no-decoration rules. enforcement-has-a-blind-spot's
    tier 3 said such a rule "can only be moved UPSTREAM, to wherever the
    content is generated" — and a cleanTitle() strip was built, removing a
    leading emoji on save. IT IS BEING REVERTED, and it should be.
    THE DIAGNOSTIC IS SHARP AND WORTH KEEPING: A RULE THAT CANNOT DISTINGUISH
    A MODEL'S OUTPUT FROM A USER'S KEYSTROKE IS BEING APPLIED AT THE WRONG
    LAYER. A conversation title is something a person can type and edit. At
    the save handler a model's emoji and a user's are the same bytes, so the
    strip cannot be aimed — it takes a character the user deliberately put
    there. That is not an imprecise instrument, it is the wrong instrument.
    MY OWN WORDING INVITED IT. "Move it upstream to wherever the content is
    generated" is true of a model prompt and false of a save handler, and it
    did not say which. THE CORRECT UPSTREAM IS THE GENERATOR THAT COMPOSES
    THE TEXT, NEVER THE PATH A HUMAN TYPES THROUGH.
    SO, AND THIS SCOPES EVERY EDITORIAL RULE IN THIS FILE: the no-emoji
    register, the icon set, the imagery bans, the type registers — all of
    them bind THE SYSTEM'S OWN VOICE. They do not bind what a constituent
    writes, names, or titles. The system may choose how to SET a user's
    words; it may not choose the words.
    THE ONE PLACE THIS ALREADY HELD, and it should have been the clue: the
    script face renders the user's own affirmed name and nothing else. That
    rule has always treated user content as something the system presents
    rather than authors.
  enforcement-has-a-blind-spot: >-
    RATIFIED 2026-08-28, and it completes the silent-failure family. The
    first two describe values that fail without complaining. THIS ONE
    DESCRIBES A PLACE WHERE NOBODY IS LOOKING AT ALL.
    Every enforcement mechanism this system has — the adherence config, the
    consumer's design:lint, a grep for a role class — reads THE CLASS LAYER.
    STYLING THAT NEVER PASSES THROUGH A CLASS IS INVISIBLE TO ALL OF IT:
    d3 and other imperative renderers set presentation with
    .attr("font-size", n) and .style(...), canvas draws with no DOM at all,
    and a third-party API that takes a literal (a map pin colour) cannot
    take a token. None of it is greppable as a class and none of it is
    lintable.
    THE EVIDENCE IS WHERE THE PREVIOUS TWO RULES WERE HIDING. HexStateMap
    styles through d3 attributes, and it is exactly where the dead HEXP axis
    survived every sweep of the migration — retired-axis-fails-silently was
    FOUND in the one file the enforcement layer cannot see, which is not a
    coincidence. It also currently carries, in plain literals, a font-size
    clamped at 8 and tile geometry that never reaches the target floor:
    two hard-rule violations sitting in production, past a lint run that
    reports clean.
    THREE TIERS OF REACH, added 2026-08-28 — and this is the part that tells
    you WHAT TO DO, which the rule above only implied. A blind spot is not one
    problem; the tiers differ in whether they can be closed at all.
      TIER 1 — THE CLASS LAYER. A grep decides it. This is where the lint
        rules live and where most of the system is. Cheap.
      TIER 2 — IMPERATIVE STYLING, reachable with more effort. d3 setting
        .attr("font-size", n), canvas, anything drawn rather than classed. A
        grep cannot read it, but A COMPUTED-STYLE OR RENDERED-OUTPUT
        ASSERTION CAN. The cost is effort, not possibility, so the honest
        answer is to build the check rather than to note the exception.
      TIER 3 — CONTENT, WHICH NO STATIC CHECK REACHES AT ANY EFFORT. The
        emoji on a conversation row are inside the title string, so the rule
        being broken is about WHAT A STRING MEANS. No computed style
        contains it, no assertion can be written for it, and a model wrote
        it. THIS CANNOT BE SOLVED IN THE DESIGN LAYER — it can only be MOVED
        UPSTREAM, to wherever the content is generated. A design rule
        applied to generated content is a rule with no enforcement point at
        all unless the generator carries it.
    KNOWING THE TIER IS THE POINT. Tier 2 discovered and left as a note is a
    failure of will; tier 3 pursued inside the design layer is a waste of it.
    SO: A CLEAN LINT RUN IS A STATEMENT ABOUT THE CLASS LAYER, NOT ABOUT THE
    PRODUCT. Any surface that draws imperatively is outside the guarantee
    and needs its own check — an assertion on the rendered output, or a
    review that knows to go there. The blind spot should be NAMED AND
    INVENTORIED rather than discovered again: a rule cannot be enforced on a
    surface the enforcer cannot read, and the honest response is to list
    those surfaces, not to trust the green check.
  a-guard-that-cannot-run-reports-agreement: >-
    RATIFIED 2026-08-30. The newest member of the silent-failure family, and
    the one that explains why the others survived. The previous entries
    describe values, registers and surfaces that fail without complaining.
    THIS ONE IS ABOUT THE CHECK ITSELF.
    `design:tokens --check` regenerates `app/design-tokens.css` from
    `colors_and_type.css` and fails the build on any difference. It was made
    mandatory when the system sanctioned extracting tokens into a second
    file, on the reasoning that a copy is safe only while something proves it
    is a copy. IT HAD NEVER ONCE RUN. Its selector lookup was
    `css.indexOf(selector + " {")` — a LITERAL STRING match — and the
    stylesheet has written `.dark, :root[data-theme="dark"]` across two lines
    since the 2026-08-27 repo split. The tool threw on its first statement
    every time it was invoked. A second parser had the same defect for the
    material rules.
    A THROW IS NOT AN ALARM IF NOTHING INVOKES IT. The guard was correct
    about its own failure and told no one, because a build step that is not
    wired to a runner is indistinguishable from a build step that passes.
    NOTHING IN THE SYSTEM DISTINGUISHES "checked and agreed" FROM "never
    asked". Both are silence.
    AND THE FAILURE MODES COMPOUND WHILE A GUARD IS INERT — this is the part
    worth carrying forward. During the inert period a formatter pass
    rewrapped `--aurora` from one line to fourteen. The generator's
    `partition()` was LINE-BASED, so it emitted `--aurora:` and swept the
    three radial-gradients into a buffer that was discarded: a property with
    an EMPTY VALUE. Valid CSS. No parse error, no build failure, and no
    aurora in light mode — the surface the owner had just described as
    "gorgeous and I designed it so". Fixing only the selector parser would
    have shipped that. A guard does not sit still while it is broken; the
    ground it was watching keeps moving, so the first repair must be followed
    by a render, not by a green check.
    THE COROLLARY IS A CONSTRAINT ON TOOLS, NOT ON PEOPLE: A TOOL THAT PARSES
    THE SYSTEM'S OWN SOURCE MUST NOT DEPEND ON THAT SOURCE'S FORMATTING.
    Formatting is not a decision this system records — no changelog entry
    will ever say why a gradient wrapped — so it can change under any
    editor, any formatter, at any time. Both defects here were a tool reading
    layout instead of structure. Parse declarations, not lines; match
    selectors as patterns, not as literals.
    WHAT THE MEASUREMENT SHOWED, once the tool could run: exactly ONE line of
    real drift between the spec and the shipped artifact, `--text-secondary`
    at 55% against the spec's 60%. That is the whole argument in one number.
    The drift was small because the humans were careful, and the one thing
    that had slipped was THE CONTRAST FIX — the change with the strongest
    claim to a guard, missed by the guard that existed. Cheapness of the
    finding is not evidence the guard was unnecessary; it is evidence of what
    the guard is for.
    AMENDED 2026-08-30, ONE TURN LATER, BY THE CONSUMER SESSION — and the
    amendment is worth more than the entry it amends. The repaired tool ran,
    reported "in sync", passed its lint, and was STILL EMITTING A WRONG
    ARTIFACT. `--text-secondary` is declared in FIVE scopes in the source;
    the generator knew TWO, because its scope list was hand-written as
    `:root` and `.dark`. A GUARD REPORTS AGREEMENT ABOUT WHAT IT LOOKS AT AND
    IS SILENT ABOUT EVERYTHING ELSE. Repairing the parser made it able to
    check; it did not make it complete, and green meant the same thing in
    both states.
    SCOPE IS A PROPERTY OF A TOKEN, NOT A DETAIL OF IT. `--text-secondary` at
    60% is not a value; it is a value ON THE AURORA-FREE `:root` GROUND. The
    paper declaration at 55% is a different token that shares a name. A tool
    that flattens the scopes has not copied the token, it has copied one of
    its readings — `ink-ground-is-a-placement` restated in a build step.
    WHAT WAS DECIDED. `[data-paper]` and `@media (prefers-contrast: more)`
    are TOKEN-ONLY scopes and are now emitted. `@media print` IS NOT AND MUST
    NOT BE: its block is a real stylesheet — hidden chrome, measure in inches,
    the emboss suppression, page-break behaviour — and lifting only its three
    token lines would produce a partial copy that READS AS COVERAGE to the
    next person who opens the file. Print is either carried whole or not
    carried; it is recorded at print-is-a-known-divergence, not smuggled in
    as tokens.
    THE LIVE CONSEQUENCE, larger than the token that surfaced it: the
    consumer has TWENTY-THREE `paper-cream`/`paper-parchment` call sites and
    ZERO `data-paper` attributes. Every paper surface it ships has been inked
    from `:root` since the day paper landed. The 55%-to-60% question was never
    the bug; it was the first symptom legible enough to notice.
    AND THE PART THAT IS MINE. The verify checklist I handed over asked the
    consumer to confirm `[data-paper]` at 55% IN A FILE THAT STRUCTURALLY
    COULD NOT CONTAIN IT. I wrote the check against the SOURCE and shipped it
    against the ARTIFACT. A CHECK WRITTEN AGAINST THE WRONG ARTIFACT IS THE
    SAME FAILURE AS A GUARD THAT CANNOT RUN — it cannot come back false, so
    it certifies nothing while reading as diligence. Write the check against
    the bytes the consumer will actually hold.
  composed-register-fails-silently: >-
    RATIFIED 2026-08-28, contributed by the implementation session as a
    generalisation of retired-axis-fails-silently, and it is the more useful
    half. THE SAME SILENCE APPLIES ONE LAYER UP, TO A REGISTER.
    `sans-chrome` + `uppercase` + `tracking-wide` COMPILES, RENDERS, AND
    LOOKS APPROXIMATELY RIGHT. Nothing at any level says "this is five times
    under chrome's tracking" — not a compiler, not a type checker, not a
    story snapshot, which will happily photograph the wrong tracking and
    call it the baseline. Only reading the computed style catches it, and
    nobody reads a computed style they have no reason to doubt.
    A RETIRED AXIS AND A HAND-ASSEMBLED REGISTER ARE ONE FAILURE: a
    declaration that is syntactically valid, semantically wrong, and
    indistinguishable from correct at every checkpoint except the rendered
    pixel. The axis version does nothing; the register version does
    something close enough to look deliberate. THE SECOND IS HARDER TO FIND,
    because "nothing happened" eventually gets noticed and "slightly wrong"
    does not.
    SO THIS IS WHAT THE ROLE LAYER IS FOR, and the spec has never said it
    plainly: a role is not a convenience or a shorthand. IT IS THE ONLY FORM
    IN WHICH A REGISTER IS CHECKABLE. A hand-assembled register has no name,
    so nothing can assert about it — no lint rule, no test, no review. Give
    it a name and one grep decides it. That is why the rule that catches
    this is `sans-chrome adjacent to uppercase without role-label-caps`
    rather than any measurement of tracking: THE ASSEMBLY IS GREPPABLE AND
    THE VALUE IS NOT.
    EVIDENCE, and it is the argument for the rule over the sweep: the lint
    rule caught two sites a call-site sweep could not have — a Navbar story,
    and the `input-label` UTILITY, which had itself been hand-assembled at
    `tracking-wide`. One line put every labelled field in the product five
    times under chrome tracking, and no call site was wrong. A sweep looks
    where things are used; only a rule looks where they are defined.
  tracking-is-half-the-register: >-
    ESCALATED 2026-08-28 from the breadcrumb to the general case. The
    breadcrumb entry ratified 2026-08-27 that shipping chrome's width
    WITHOUT chrome's tracking "is a different register", because the
    tracking is what recovers Archivo's narrower ceiling. That was fixed at
    one site and never swept, and it is now found at five more — every one
    reaching for the Tailwind `tracking-wide` step (0.025em) where
    track-chrome or track-ceremonial belongs. Five to
    eight times under.
    THE FAILURE IS SPECIFIC AND WORTH NAMING: each site hand-assembled a
    register out of a width preset plus uppercase plus an arbitrary tracking
    literal, INSTEAD OF TAKING THE ROLE CLASS THAT ALREADY COMPOSES ALL
    THREE CORRECTLY. role-label-caps and role-ceremonial exist, are correct,
    and were bypassed. A width preset is not a register — the role is.
    This is trap 2 in its second form: the first was a role named in the
    spec and implemented nowhere, so every call site improvised one. This is
    a role implemented correctly and improvised around anyway, which is
    worse, because the improvisation looks like specificity.
  hexpAxisRetired: >-
    DELETED 2026-08-28. The hexp-* aliases existed only so shipped code kept
    resolving mid-migration. The migration is complete — 77 call sites across
    37 files moved to the width presets — so the aliases are gone from
    colors_and_type.css and a reference to one now FAILS LOUDLY rather than
    silently resolving. That is deliberate: HEXP is on the permanent grep set,
    and a working fallback is what lets a retired name survive a grep.
    MAPPING, for anyone reading old code or an old comment:
      hexp-2 / -10 / -40 → sans-body     hexp-60  → sans-chrome
      hexp-80            → sans-display  hexp-100 → sans-ceremonial
    NOT YET CLEAR, and the reason this entry says "retired" rather than
    "cleared": the CLASS references are gone; the TEACHING copies are not.
    HEXP still appears in seven code comments across six consumer files,
    describing components in terms of an axis that no longer exists — and one
    of them compounds it by citing a tracking value that was already wrong
    and calling it "per spec". Comments are where a retired name goes to
    survive, because no compiler reads them and no class-based lint rule
    catches them. THE GREP SET MUST BE ENFORCED OVER COMMENTS, NOT JUST CODE.
  # OPEN — THIS LIST IS NOT THE ROLE LAYER'S FULL INVENTORY. The roles below
  # are the type scale's rungs; colors_and_type.css implements those plus
  # lede, quote, metadata, stat-display, ceremonial, signature, and action.
  # Named 2026-08-27, when the role layer was first built in production and
  # the gap became a real question ("which of these am I allowed to use?").
  # Either the missing seven get entries here or this block states that it
  # covers the text scale only and points at the stylesheet for the rest.
  roles:
    # DISPLAY RUNGS ARE FLUID (RATIFIED 2026-12-10, decided by Jason from
    # preview/display-rungs.html, both schemes, 390 and 1440): each role takes
    # ONE clamp and no breakpoint steps, so a consumer never hand-sets sm:/lg:
    # sizes on a role. The section rung scales only on marketing surfaces
    # (the page shell carries data-register="marketing"); in the product it
    # stays fixed, so an apparatus title does not outrank its page.
    display-hero:
      family: serif
      size: "clamp(2rem, 4.5vw, 3.75rem)"   # 32px at 390 → 60px from about 1333
      weight: 800
      lineHeight: 1.1
      tracking: "-0.01em"
    display-section:
      family: serif
      size: 1.5rem          # 24px in the product
      marketing-size: "clamp(1.75rem, 2.8vw, 2.5rem)"   # 28px at 390 → 40px at 1440
      weight: 800
      lineHeight: 1.2
      wrap: balance         # as display-hero (RATIFIED 2026-12-15): no one-word last line
    # SECOND HOME (RATIFIED 2026-12-09, decided by Jason 2026-11-11 on the
    # Settings boards): THE TITLE OF AN APPARATUS PAGE — Settings and its
    # subpages, a tool rather than a story — is role-display-section, the
    # rung of the outline headings below it, so the title does not outrank
    # what the page is for. role-display-hero is for a page that leads with
    # a hero.
    # RATIFIED 2026-08-27. A third display rung, added because markdown emits
    # h3/h4 and the scale had nowhere to put them: every call site was picking
    # its own text-lg/text-base + font-medium. Not a new idea — the rung was
    # already being improvised in component code, which is the condition the
    # role layer exists to end. Weight steps DOWN from 800 rather than up in
    # size: a minor heading is a quieter instance of the same voice, not a
    # smaller shout. h3 and h4 share it; markdown four levels deep is a
    # content problem, not a type problem.
    display-minor:
      family: serif
      size: 1.125rem        # 18px
      weight: 700
      lineHeight: 1.3
    body-lead:
      family: sans
      size: "clamp(1.125rem, 3.125vw, 1.25rem)"   # 18px at 390 → 20px from about 640
      weight: 300           # --sans-light. RATIFIED 2026-12-10, decided by Jason from
                            # preview/lead-weight.html: extralight went hairline in
                            # secondary ink on the dark band at 390; normal read as
                            # body set larger. Dark takes the same weight.
      lineHeight: 1.5
      measure: measure.lead  # in the role, with text-wrap: pretty (2026-12-12)
      use: >-
        THE LEDE UNDER A CANVAS HEADING (RATIFIED 2026-12-14, Jason). The
        paragraph that introduces a role-display-hero or role-display-section
        on the canvas is role-body-lead, in the hero and in every section
        below it. A lede inside a container (a card, a panel) takes
        role-body. When a card's shell is removed, its lede becomes
        role-body-lead along with its heading's move to serif.
      callout: >-
        A CALLOUT TO A SECOND AUDIENCE under the lead ("Here for your own
        district? Follow a bill...") is role-body-lead in --text-primary:
        the same size and weight, the ink step alone marks the turn to
        another reader. Not role-body: at body size under the lead it read
        as fine print. RATIFIED 2026-12-12, decided by Jason from both,
        both schemes, 390 and 1440.
    body-prose:
      family: sans
      fontVariationSettings: '"wdth" 104'   # --sans-body
      size: "clamp(1.125rem, 3.125vw, 1.25rem)"   # body-lead's clamp
      weight: 400           # --sans-normal
      lineHeight: 1.625     # body-serif's leading
      measure: measure.lead  # in the role, with text-wrap: pretty
      color: text-primary
      use: >-
        THE PARAGRAPHS AFTER A role-body-lead ON A MARKETING CANVAS
        (RATIFIED 2026-12-23, decided by Jason from preview/marketing-prose.html,
        ?p=body, ?p=callout and ?p=prose, both schemes, 390 and 1440). Argued,
        multi-paragraph prose had no role and fell to role-body, which is
        product text and read as fine print under the lede. The callout form
        (body-lead in --text-primary) was rendered and passed over: at light
        weight and 1.5 leading it reads thin over several paragraphs. The
        lede keeps its own role, light and secondary, and reads as a
        standfirst over the prose. Inside a container, paragraphs take
        role-body, as a container's lede does.
    body:
      family: sans
      size: 1rem
      weight: 400           # sans normal (was 362 on the retired ladder)
      lineHeight: 1.5
    body-serif:
      family: serif
      size: 1rem            # 1.125rem at lg
      weight: 300
      lineHeight: 1.625
    label-caps:
      family: sans
      size: 0.75rem         # 12px
      weight: 600           # semibold
      lineHeight: 1.25      # the caption rung — a chrome label may wrap (2026-09-14)
      tracking: "0.08em"          # track-chrome
      textTransform: uppercase
      fontVariationSettings: '"wdth" 125'
    # RATIFIED 2026-08-31. Uppercase's third home: a designation repeated
    # at text size, leading a table row or card (bill slugs, jurisdiction
    # codes). Chrome's register at the metadata rung, PRIMARY ink — a
    # referent name, not a field label. See uppercase-has-two-homes
    # (amended) for the taxonomy and the defect that found the gap.
    designation:
      family: sans
      size: 0.875rem        # 14px
      weight: 600           # semibold
      lineHeight: 1         # the row declares its own height
      tracking: "0.08em"          # track-chrome
      textTransform: uppercase
      fontVariationSettings: '"wdth" 125'
    # RATIFIED 2026-10-17. role-stat-display's card step: a count that leads
    # a card (an ask's co-signs, a twin-stat grid). The hero role's width,
    # weight and tracking at a size a card can hold. Ink is the component's:
    # momentum green where a crowd is counted, primary otherwise.
    stat-card:
      family: sans
      size: 1.5rem          # 24px
      weight: 700           # sans-bold
      lineHeight: 1
      tracking: "-0.01em"
      fontVariationSettings: '"wdth" 120'   # sans-display
      numerals: tabular
    # RATIFIED 2026-11-04, decided by Jason 2026-10-29 on /pricing ("all the
    # text just blends together"): a price that leads a card takes a rung
    # between stat-card and stat-display. stat-display's vw-keyed clamp was
    # too big inside a card and stat-card too small beside a card title. A
    # fixed size, not vw-keyed, because a card's width is not the viewport's.
    # The hero role's width, weight and tracking; ink is primary. Its unit
    # ("/month") sits beside it in role-metadata-sans.
    stat-price:
      family: sans
      size: 2.25rem         # 36px
      weight: 700           # sans-bold
      lineHeight: 1
      tracking: "-0.01em"
      fontVariationSettings: '"wdth" 120'   # sans-display
      numerals: tabular
    # RATIFIED 2026-10-16. The month on a calendar tile: caps at the caption
    # rung but body width, so it sits under the day numeral instead of
    # competing with it. Secondary ink; the tile's urgent state recolours it.
    calendar-month:
      family: sans
      size: 0.75rem         # 12px, the floor
      weight: 600           # semibold
      lineHeight: 1.25      # the caption rung
      tracking: "0.02em"
      textTransform: uppercase
      fontVariationSettings: '"wdth" 104'   # sans-body
    # Metadata is serif ROMAN, not italic. Newsreader's italic is a true
    # calligraphic italic - single-storey a, real entry strokes - lovely at
    # 20px and genuinely hard at 14. That is not a fault in the face; it is
    # the old rule asking small italic to do too much, and it would recur
    # with any real serif. Merriweather's italic was just flat enough to hide
    # it. Changed 2026-08; metadata-italic kept as a deprecated alias.
    metadata:
      family: serif          # Newsreader roman, opsz 16 / wght 420
      size: 0.875rem         # 14px
      weight: 420
      style: normal          # roman — see the note above
      color: secondary
      use: >-
        Byline, provenance, relationship descriptors, action-verbs in
        activity feeds. The distinct voice for *who / when / how*.
        Examples: "started by Brad Feld", "registered voter in Eldorado
        Springs, Colorado", "endorsed an hour ago", "representing you in
        Washington, D.C." This role is load-bearing on Archive sponsor
        cards and on any activity feed.
    caption:
      family: sans
      size: 0.75rem
      weight: 400
      lineHeight: 1.25
      color: "secondary"
    # RATIFIED 2026-10-16. Metadata on apparatus: the sans voice of who /
    # when / how inside a container, beside role-ui-heading, and the field
    # hint, consent sentence, ribbon markers and date, a card's report line
    # and a label's qualifier. It had a stylesheet rule and no entry here,
    # and declared no line height, so each use inherited its parent's.
    metadata-sans:
      family: sans
      size: 0.875rem        # 14px
      weight: 400           # sans-normal
      lineHeight: 1.4       # the field label's, which it sits beside
      numerals: tabular
      color: secondary
    # RATIFIED 2026-10-16. The name of a form field. It sits at the
    # metadata-sans rung, one step heavier and in primary ink, because a
    # label is read before the field and must not sit under the placeholder
    # it names. A qualifier beside it ("· Required") is role-metadata-sans.
    field-label:
      family: sans
      size: 0.875rem        # 14px — the metadata-sans rung
      weight: 500           # sans-medium
      lineHeight: 1.4
      color: "primary"
    # -------------------------------------------------------------------
    # INLINE EMPHASIS INSIDE SERIF PROSE. Stated 2026-08-27; it was implied
    # by the metadata change and nowhere written, so the correct move looked
    # like a violation at review time.
    #
    # "Serif italic is quoted human voice" holds ABOVE 1.125rem, where
    # Newsreader's true calligraphic italic is legible. Inside body-serif
    # prose at 1rem it is not — the same finding that took metadata to roman,
    # same face, same size. So:
    #
    #   em / i inside serif prose at < 1.125rem  →  ROMAN, weight 600
    #   blockquote, pull quote, quoted voice      →  italic, --serif-quote,
    #                                                >= 1.125rem (role-quote)
    #   em inside SANS copy                       →  Archivo's real italic
    #
    # A caveat is roman. A voice is italic. Size is what decides which one
    # the reader can actually read.
    # -------------------------------------------------------------------
    emphasis-serif-inline:
      family: serif
      style: normal
      weight: 600
      use: "em / i within role-body-serif. Never italic at this size."
      not-for-blocks: >-
        STATED 2026-08-29 after this role was applied to a whole three-line
        block quote, which made the entire passage emphatic and read closer
        to a heading than to an excerpt. THE ROLE IS INLINE — "em / i WITHIN"
        is the whole scope, and a role that emphasises a phrase inside a
        paragraph does something different when it takes the paragraph.
        A QUOTED EXCERPT IS BODY TEXT IN QUOTATION MARKS. The marks do the
        quoting; no register is required to signal a quotation, and reaching
        for one turns the passage into emphasis. Set it in role-body-serif.
        role-quote is for QUOTED HUMAN VOICE at 1.125rem and up — a person
        speaking, not a document excerpted.
    code:
      family: mono
      size: 0.875rem
      weight: 400
      lineHeight: 1.5

spacing:
  unit: 4px
  inset:
    sm: 8px
    md: 16px
    lg: 24px
    xl: 32px
  container:
    # A CONTAINER IS A SHELL — the width a layout may occupy. It is not a
    # measure. See `measure` below; the two were the same token until
    # 2026-08-04 and that is how the prose column reached 97 characters.
    tight:  "max-width: 48rem"                 # 3xl — conversation columns, feeds
    normal: "max-width: min(31rem, 100%)"      # a prose page: measure.body + its 24px gutters
    wide:   "max-width: 80rem"                 # 7xl — navbar, footer
  measure:
    # -------------------------------------------------------------------
    # THE MEASURE — decided 2026-08-04, explorations/What 65ch Measures.html.
    # Stated mobile-first, in rem, DERIVED FROM A COUNTED LINE. Never in `ch`.
    #
    # `ch` is the advance width of the ZERO GLYPH OF THE ELEMENT CARRYING THE
    # RULE. `.page--prose` carried `max-width: 65ch`, inherited the body sans,
    # and was filled with serif prose: 65 sans zeros (9.79px) holding
    # Newsreader characters (6.53px) = 636px = 97 CHARACTERS. Nobody chose 97.
    # Two ambiguities stack — zero vs average glyph WITHIN a face (42% in
    # Newsreader), and the measuring face vs the rendered face BETWEEN two
    # (50%). Self-consistency fixes only the second: 65ch set on the serif
    # itself is still 92 characters.
    #
    # A MEASURE GOES ON THE ELEMENT THAT HOLDS THE TEXT, not on the shell.
    # The count is the intent; the rem is the value; re-derive the rem when a
    # text face or a role size changes.
    # -------------------------------------------------------------------
    body:  "max-width: min(28rem, 100% - 2rem)"   # see body-count-is-a-band
    body-count-is-a-band: >-
      CORRECTED 2026-08-28. This token was annotated "69 chars", and it does
      not set 69. MEASURED at 448px with role-body-serif, counting the first
      visual line: two sessions on different prose got 58/62/63 and 62/63/64.
      THE REAL FIGURE IS A BAND OF ROUGHLY 58-64, and which end you land on
      depends on the prose — statutory text has the longest words and sits
      lowest. About 490-500px would earn a reliable 69; 533 overshoots to
      72-78.
      A CHARACTER COUNT IS A MEASUREMENT OF A LINE OF SPECIFIC PROSE, NOT A
      PROPERTY OF A WIDTH. That is the correction worth keeping, and it is
      the same shape as ink-ground-is-a-placement: a number quoted without
      the conditions it was taken under reads as a constant and is not one.
      Contrast needs its ground and its position; a character count needs
      its prose.
      THE WIDTH IS NOT CHANGING. 28rem is a good measure; the number
      attached to it was the wrong part. `lede` below has since been
      measured the same way.
    a-measure-is-a-property-of-the-line: >-
      RATIFIED 2026-08-28. A MEASURE AND HORIZONTAL PADDING MAY NOT SHARE A
      BOX. The framework sizes max-width against the BORDER box, so a
      container carrying both a measure token and px-* subtracts the padding
      FROM the measure instead of placing it outside. MEASURED: a 448px
      token on an element also carrying px-6 sm:px-8 lg:px-12 produced a
      352px line at 1440 — 96px narrower than the token says, and nothing
      errored.
      THE FAILURE LOOKS LIKE A DECISION. A column that sets narrow reads as
      a considered choice rather than a bug, which is why it survived in a
      file read closely twice. It is composed-register-fails-silently with a
      box model on it: two correct parts, wrong only in the computed result.
      SO: the gutter goes on an outer wrapper, the measure on the inner box
      that holds the line. The border-box default belongs to the framework
      and not to this system, which is exactly why the rule has to be stated
      here rather than assumed.
    lede:  "max-width: min(24rem, 100% - 2rem)"   # see lede-count-is-a-band
    lede-count-is-a-band: >-
      CORRECTED 2026-08-28, and this one had THREE defects at once.
      (1) THE SPEC CARRIED TWO DIFFERENT NUMBERS FOR ONE ROLE: 47 here,
          "52ch" at surfaces.bill-page.newcomer-lede and again in the
          role-lede prose. Same role, same width, two counts, neither
          measured.
      (2) BOTH OF THOSE SITES USED `ch`, WHICH THIS SYSTEM BANS as a length
          unit. The ban was written for tokens and the prose slipped past it.
      (3) NEITHER NUMBER WAS MEASURED. 47 came from dividing 384 by an
          assumed average glyph.
      MEASURED at 384px with role-lede: statutory 44, general 47, narrow
      prose 63. So 47 is REACHABLE — it is the top of the ordinary-prose
      band, not a fiction — and the honest annotation is the band, as it is
      for measure.body.
      NOT A PHYSICAL CEILING. A stronger claim was proposed and tested false:
      that these counts exceed what the line can hold at any prose. They do
      not. At 384px narrow prose reaches 63 and the narrowest glyphs 70; at
      448px, 87 and 98. The spec numbers sit at the TOP OF THE BAND FOR THE
      PROSE THIS PRODUCT RENDERS, which is statutory text, and statutory
      text has the longest words in English. That distinction decides the
      fix: a number at the top of a realistic band is an ANNOTATION problem;
      an unreachable number would have been a WIDTH problem. The width is
      fine, here and at 28rem.
    lead:  "max-width: min(34rem, 100%)"           # role-body-lead carries it; see below
    lead-is-in-the-role: >-
      RATIFIED 2026-12-12, decided by Jason from preview/lead-callout.html
      with and without the measure, both schemes, 390 and 1440. THE LEAD'S
      MEASURE IS PART OF THE ROLE: role-body-lead carries measure.lead and
      text-wrap: pretty, so no page chooses the lead's line. MEASURED with
      the homepage lede and a section lead in Archivo light: first line 59
      and 64 characters at 1440 (the clamp's top size), 38 and 47 at 390,
      where the container binds first. Uncapped, the same lede ran 138 at
      1440. A centred layout adds margin-inline: auto; it never widens the
      measure. Re-derive the rem if the lead's size or face changes.
    placement: >-
      WHERE A MEASURED BLOCK SITS IN A WIDE ROW (RATIFIED 2026-12-14, Jason;
      agreed 2026-12-09). On a marketing surface from `sm` up, a measured
      block never sits alone at the left of a `container.wide` row. It
      either CENTRES on the container's axis or PAIRS with a sibling that
      fills the other column (heading and prose on one top line, text beside
      a figure). A hero, a section intro and the close are one centred column
      at every width from `sm`; none splits into a two-column row at `lg`.
      Below `sm` everything is one left-aligned column, because centred
      multi-line prose is harder to read on a phone. Centred headings keep
      their role's `text-wrap: balance`, centred ledes `text-wrap: pretty`.
      A centred lede keeps `measure.lead`; there is no wider centred measure.
      Section padding steps in at `md` and `lg`, and adjacent sections'
      padding does not add. Cards and figures inside a centred section stay
      left-aligned inside themselves.
      WHY: left-aligned at 768 the home page leaves about 230px empty on the
      right of every intro; from `sm` to `lg` voyager #1036 left 300-450px.
      At 1024 the two-column hero wrapped the headline to three lines and
      stranded the eyebrow. Rendered on preview/home-grounds.html
      (`?align=left`) at 768 and 1440.
    print: "6.5in"                                # paper takes its measure from the margin, not a count
    # OPEN — SANS BODY COPY HAS NO COUNTED MEASURE. `body` above (28rem) was
    # counted in NEWSREADER. Grading sans copy against a serif count
    # is the same category error `ch` was banned for. The 2026-08-14 width
    # calibration counted Archivo at 60 characters in that column at wdth 104,
    # which is inside the 45–75 range but is a byproduct, not a decision. A
    # counted sans measure is still owed.
    range: >-
      45–75 characters for continuous copy. 69 is the target, 75 is the
      ceiling, and anything past 75 is arithmetic rather than a choice.
      Metadata grids, tallies and rolls are not copy and may run wider.
    rule: >-
      NO LENGTH TOKEN MAY BE STATED IN `ch`. A `ch` value in a custom property
      is not resolved where it is defined — it is resolved at every use site,
      in that element's font, so the same token computed 636px on a page shell
      and 601px on a serif element. A length that computes differently per
      consumer is not a token, and it cannot be audited by reading, which is
      why four sessions of reading missed it.
      THE BAN COVERS SPEC PROSE TOO, RATIFIED 2026-09-14. It was written for
      tokens, and two `lede` counts slipped past it in prose, where a length
      stated in `ch` reads as a measure and is copied like one. So: no
      length in this file, an entry point, a brief or a specimen caption is
      stated in `ch`, except where the text quotes a retired value as the
      defect. The same extension applies to EVERY ban worded for tokens — a
      unit or value barred from a token is barred from prose that describes
      one. Enforced by grep, not by reading: `\b[0-9.]+ch\b` outside quoted
      defects and `history/`.
  rhythm:
    section-y-mobile: 64px     # --space-16, below md
    section-y-tablet: 96px     # --space-24, from md
    section-y-desktop: 128px   # --space-32, from lg
    section-y-is-one-gap: >-
      RATIFIED 2026-12-15 (Jason). Section-y is the ONE space between two
      adjacent sections' content, never the sum of both sides' padding: a
      section takes its rhythm above itself, and the last one takes it below
      too. It steps at md and lg, as `spacing.measure.placement` requires.
      WHY: rendered on preview/home-grounds.html (`?sy=96|112|128`) at 1440.
      At 96 the next section's eyebrow crowds the cards above it; at 128
      each section reads as its own block. The voyager home's `py-24` on
      both sides made a 192px gap, and `/data` ships 96-112; both conform.
    card-gap: 12px

breakpoints:
  # Voyager uses Tailwind v4's default breakpoints — no custom
  # --breakpoint-* tokens are defined in app/globals.css's @theme block,
  # which means the defaults below are authoritative. Reach for the
  # Tailwind prefix in JSX (sm:, md:, lg:, xl:, 2xl:); do not invent
  # custom @media queries unless coordinating with the system owner.
  sm:   "40rem"     # 640px  — narrow tablets / very wide phones
  md:   "48rem"     # 768px  — tablets / small laptops
  lg:   "64rem"     # 1024px — laptops / small desktops
  xl:   "80rem"     # 1280px — desktop
  2xl:  "96rem"     # 1536px — wide desktop

  # Mobile / desktop boundary used by the rhythm tokens above:
  # "mobile" = below sm (i.e. < 640px). "desktop" = sm and above.
  # Section rhythm steps at md and lg (spacing.rhythm): section-y-mobile,
  # section-y-tablet from md:, section-y-desktop from lg:.
  mobile-boundary: "< sm (i.e. < 640px)"
  desktop-boundary: ">= sm (i.e. >= 640px)"

radii:
  # Simplified from the prior system. Logic: sharper for chrome fragments,
  # softer for controls and content cards, softer still for floating surfaces.
  sm:   "0.25rem"   # 4px — chrome fragments, status pills, segments inside a track
  md:   "0.5rem"    # 8px — controls (buttons and fields), cards, most content surfaces
  lg:   "0.75rem"   # 12px — modals, FAB, floating overlays
  full: "9999px"    # pills, toggles, avatars
  full-is-for-unlabelled: >-
    RATIFIED 2026-09-03. `full` BELONGS TO SURFACES WITH NO LABEL INSIDE
    THEM — the switch, the pill, the avatar. AMD-2002 read it the other way
    and the reading was defensible on the letter: this line says "toggles"
    and components.toggle.rounded is `full`, so a two-option control looked
    like a toggle. IT IS NOT ONE. components.toggle is UNLABELLED, its state
    is read from thumb POSITION, and its own `do-not` clause says a track
    grown big enough to hold content stops reading as a switch. A labelled
    segmented control is components.tabbar at inline scale and takes the
    control radius — see components.segmented-control.
    THE PHYSICAL REASON, so this is not re-argued from taste: text inside a
    full-round track loses its end padding to the corner arc. That is why
    labelled segments do not ship round anywhere, in any system.
  a-field-is-a-control: >-
    RATIFIED 2026-11-04, decided by Jason 2026-10-21 from the home hero, where
    the address field (then radii.sm) sits flush beside the CTA (radii.md) and
    the two corners visibly disagree at 390: "we should not have different
    radii for buttons/form fields." A TEXT FIELD IS A CONTROL AND TAKES
    radii.md, the same corner as a button — components.input, the textarea,
    and a select. A field and a button joined into one unit share that radius.
    radii.sm keeps chrome fragments, status pills and the segments inside a
    segmented control's track. This is the reading
    color.action.tint-is-not-a-plate already gave the corner ("a control is
    rounded-md"); the scale comment had kept inputs at sm.

borders:
  hairline:
    width: 1px
    color-light: "rgb(0 0 0 / 5%)"
    color-dark:  "rgb(255 255 255 / 20%)"
  subtle:
    width: 1px
    color-light: "rgb(0 0 0 / 10%)"
    color-dark:  "rgb(255 255 255 / 10%)"
  dashed-empty:
    width: 2px
    style: dashed
    color-light: "rgb(0 0 0 / 30%)"
    color-dark:  "rgb(255 255 255 / 30%)"

elevation:
  # FIVE named tiers: flat, whisper, raised, floating, chrome. Three carry
  # the ordinary range; whisper and chrome each have a real job (whisper is
  # the resting state of glass, chrome is the persistent navbar's wider
  # spread) and neither is a variant of the other three. Author shadows
  # from these five and no others. Materials carry surface definition;
  # elevation carries only shadow depth. They are orthogonal.
  #
  # Shadow ink is sourced from slate-900 (rgb 15 23 42) — one color
  # across the system. Slate-900 is the deepest stop of the Blue Hour
  # aurora, so cool shadows sit naturally on the canvas. Tinting with
  # neutral grey (zinc-800) reads as harsh artificial drop-shadow
  # against a blue aurora — wrong register.
  #
  # Each tier is a TWO-LAYER shadow (long-soft pass for depth + tight
  # pass for contact). Single-layer Tailwind defaults (shadow-sm /
  # shadow-md / shadow-lg) don't reproduce the spec geometry, so we
  # ship utility classes (shadow-whisper / shadow-raised /
  # shadow-floating / shadow-chrome) and components reach for those
  # instead of mixing Tailwind defaults with a tint.
  flat:
    shadow: "none"
  whisper:
    shadow: "0 1px 2px 0 rgb(15 23 42 / 0.04), 0 1px 1px -1px rgb(15 23 42 / 0.04)"
    use: "material-thin, ghost-button hover, default-button rest"
  raised:
    shadow: "0 4px 6px -1px rgb(15 23 42 / 0.12), 0 2px 4px -2px rgb(15 23 42 / 0.12)"
    use: "material-regular, default-button hover, cards"
  floating:
    shadow: "0 20px 25px -5px rgb(15 23 42 / 0.18), 0 8px 10px -6px rgb(15 23 42 / 0.18)"
    use: "material-thick, modal, FAB, dropdowns, secondary-button hover"
  chrome:
    shadow: "0 8px 16px -4px rgb(15 23 42 / 0.12), 0 3px 6px -3px rgb(15 23 42 / 0.12)"
    use: "Not on material-chrome: a bottom-anchored bar casts no shadow (materials.material-chrome.edge). Wider spread than raised, for a chrome surface that floats free of an edge."

materials:
  # Five glass tiers. Uniform 50px blur (25px for chrome). Fall back to
  # opaque surfaces — zinc in light, the canvas's own family in dark — when
  # the OS sets prefers-reduced-transparency or prefers-contrast: more.
  dark-glass-takes-the-canvas-hue: >-
    RATIFIED 2026-09-14, decided by Jason, generalising what material-chrome
    did on 2026-08-28. EVERY DARK TIER IS THE CANVAS'S OWN HUE AT THAT
    TIER'S OPACITY — a mix of --canvas-live, not black. A neutral black
    overlay composites to a grey that belongs to no part of the Blue Hour,
    which is the "grey on blue" a whole page of glass made visible on the
    dark form register.
    THREE READINGS WERE RENDERED ON A NON-FORM CARD over the band the product
    paints, to separate the tier's cost from the form card's. NEUTRAL (as
    shipped) reads as a near-black slab at the band's warm stop. WARM ADDED
    LIGHT, from a reference artifact, is the only reading that comes out
    warm — and at the cool lobe it REMOVES chroma and greys the blue, which
    is the complaint itself; it is not adopted. CANVAS HUE reads as part of
    the page at both positions.
    ITS COST IS THE TIER'S, NOT THE CARD'S, and it is named: pane-to-ground
    separation drops by roughly a twentieth on every tier (material-regular
    1.130 to 1.083 at the warm stop, 1.475 to 1.381 at the cool lobe), and
    what it buys is violet-blue chroma, not warmth. Secondary ink stays
    above 6:1 on material-regular at both positions. material-ultrathin is
    too thin for the reading to register and is unchanged in effect.
    Written as a mix, not a literal, so the tiers follow --canvas-live if
    the Blue Hour moves. The reduced-transparency collapse already resolves
    to the canvas family and does not change.
  one-ring: >-
    RATIFIED 2026-10-11, decided by Jason. EVERY TIER TAKES ONE RING,
    borders.subtle, in both schemes; a tier's own `ring` key names it and
    elevation carries none. IN LIGHT THE FILL SEPARATES A PANE, NOT THE
    RING, so stepping the ring with the fill bought nothing visible. In dark
    a 1px borders.hairline outlines every tier like a wireframe, at twice
    the weight of the native glass it follows; borders.subtle holds the
    edge without drawing it.
  light-ladder-sets-separation: >-
    RECORDED 2026-10-11. The light fills (ultrathin through thick) do NOT
    protect text: --text-secondary clears its floor on the bare aurora with
    no material at all (a11y.contrast.band-is-bounded). The steps set only how
    far a pane stands off the canvas, so they are a judgement of depth, not
    a contrast floor, and an evenly spaced ladder renders nearly the same.
    The values stand. A proposal to move them argues from separation, never
    from legibility.
  no-saturation-boost: >-
    DECIDED 2026-10-11, not adopted. A saturate() on the backdrop filter
    does nothing visible in light and in dark turns panes into saturated
    navy plates, against dark-glass-takes-the-canvas-hue: dark glass takes
    the canvas's hue at the canvas's chroma. Measured on device, not
    assumed.
  material-ultrathin:
    description: Toggles, hover states, progress bars, form input backings
    bg-light: "rgb(255 255 255 / 10%)"
    bg-dark:  "color-mix(in srgb, var(--canvas-live) 2%, transparent)"
    backdropFilter: "blur(50px)"
    ring: "borders.subtle"
  material-thin:
    description: Cards, ghost buttons, secondary containers
    bg-light: "rgb(255 255 255 / 45%)"
    bg-dark:  "color-mix(in srgb, var(--canvas-live) 26%, transparent)"
    backdropFilter: "blur(50px)"
    ring: "borders.subtle"
  material-regular:
    description: Primary content cards, forms, search bars
    bg-light: "rgb(255 255 255 / 85%)"
    bg-dark:  "color-mix(in srgb, var(--canvas-live) 41%, transparent)"
    backdropFilter: "blur(50px)"
    ring: "borders.subtle"
  material-thick:
    description: Modals, dropdowns, floating overlays
    bg-light: "rgb(255 255 255 / 95%)"
    bg-dark:  "color-mix(in srgb, var(--canvas-live) 60%, transparent)"
    backdropFilter: "blur(50px)"
    ring: "borders.subtle"
  material-chrome:
    description: >-
      SCOPE NARROWED 2026-08-28 by recession-ratified-2026-08-28, and the
      remaining question CLOSED the same day. Both DESKTOP consumers are gone
      — the navbar and the sidebar rail take no material. THE MOBILE TAB BAR
      KEEPS IT, decided by Jason: it is a mobile menu built on the iOS native
      model, and such a bar SITS ABOVE CONTENT BY DEFINITION. That is what
      makes it a tab bar rather than a footer.
      SO THIS MATERIAL SURVIVES ONLY WHERE A SURFACE OVERLAPS SCROLLING
      CONTENT, deliberately (consumers, below). Stated because a material
      with so few consumers looks like an orphan to a later cleanup pass: it
      is not leftover, and the material is what lets those surfaces overlap.
      MEASURED FACT BEHIND IT: the bar is `fixed inset-x-0 bottom-0` with an
      `h-18` spacer. THE SPACER ONLY GUARANTEES THE LAST ITEM IS REACHABLE —
      it does not stop content passing behind the bar mid-scroll, because with
      a fixed bottom bar whatever sits at the viewport's bottom edge is behind
      it at every scroll position. Receded, it would reproduce the
      text-through-text collision found on the conversation route, at the
      bottom edge instead of the top. And unlike the navbar it cannot escape
      by dropping sticky: A BOTTOM TAB BAR THAT SCROLLS AWAY IS NOT A TAB BAR.
      AND IT IS GLASS, NOT A SLAB (Jason, 2026-08-28). Blur and transparency
      are the POINT of the iOS model, not a compromise in it: content passing
      beneath should be present and unreadable, so the bar reads as a layer
      above a continuing page rather than as a lid on it. Keeping a material
      does not mean going opaque.
      SO THE CONSTRAINT ON THIS SURFACE IS DIFFERENT FROM THE DESKTOP ONE,
      AND THE 90% FIGURE DOES NOT TRANSFER. That value was set for chrome over
      a CANVAS, where the risk was hue contamination from a CTA scrolling
      under it — measured, 90% moves by 25 in summed RGB against 222 for a
      12% wash. Over arbitrary CONTENT the goal is not immunity; some
      show-through is the intent. THE BINDING CONSTRAINT IS THE BAR'S OWN
      LABELS: they must clear 4.5:1 against the worst content that can pass
      beneath, and content is arbitrary — a green CTA, a danger badge, an
      image. Blur alone does not floor that; the FILL does, because blur
      spreads a colour rather than removing it.
      MEASURED AND SET 2026-08-28: LIGHT 35%, DARK 45%, blur unchanged at
      25px. Rendered at 390 with a full-strength action-green CTA passing
      directly behind the bar — the hardest case named — and sampled off the
      composited render: LABELS 9.88:1 LIGHT, 6.64:1 DARK. Both clear 4.5
      with room. The values replace 55%/90%, which were desktop-chrome
      numbers whose job was immunity to what scrolled beneath; here the job
      is legibility, and glass is the point.
      A TRANSMITTED TINT IS NOT A PAINTED PLATE, and this is the part worth
      keeping. At these fills the bar visibly takes on the green of a CTA
      passing under it, and the first reading was that this breaks the fill
      rule — a green plate that cannot be pressed. IT DOES NOT. THE FILL RULE
      GOVERNS WHAT YOU PAINT, NOT WHAT GLASS TRANSMITS. A glass bar over a
      green CTA is no more a green plate than a window over grass is a green
      window. The plate is neutral; the colour belongs to the page showing
      through, which is the entire point of the iOS model this bar is built
      on. Recorded because the objection is a natural one and will be raised
      again — it was raised here, by this file.
      RESIDUAL, NOT MEASURED: the green CTA is the hardest COLOUR case but
      not the hardest case outright. A high-contrast IMAGE beneath the bar —
      dark under light mode, bright under dark — moves the ground further
      than a flat plate can. Untested. If images ever sit under this bar,
      measure that case before assuming these values carry.
      Neutral labels are what is being protected, so ink-needs-an-opaque-
      ground's exemption applies — this is luminance against its own
      material, not hue separation — which is why glass is legal here at all.
    # RESOLVED 2026-08-27. Two light values had been shipping side by side:
    # 75% on a --animate-navbar default with no call site, and 55% on the
    # material-scroll utility that every rendered navbar actually takes.
    # Nobody chose either — an unowned default, session 8's open item. The
    # 75% reached no surface, so it is deleted rather than reconciled: the
    # value in the code is the value the system means. Both values were
    # replaced on 2026-08-28 (description, above).
    bg-light: "rgb(255 255 255 / 35%)"
    bg-dark:  "color-mix(in srgb, var(--canvas-live) 45%, transparent)"
    consumers: >-
      RATIFIED 2026-10-11: the mobile tab bar and AskSignDock, both fixed to
      the bottom over scrolling content. Each overlapping surface is named
      here (recession-requires-nothing-scrolls-beneath); a third is a
      ratification.
    edge: >-
      RATIFIED 2026-10-11. The line sits on the edge that FACES THE CONTENT —
      the top, for a bar anchored to the bottom — at border.subtle in both
      schemes. It had been drawn on the bottom edge, left over from the top
      navbar, where it lay against the viewport with nothing beneath it.
      THE EDGE IS THE HAIRLINE ONLY; THE BAR CASTS NO SHADOW (RATIFIED
      2026-10-16, decided by Jason). Cast upward over content, the shadow
      rendered as a grey band in light and could not be seen in dark, so it
      was a smudge in one scheme and nothing in the other.
      A MATERIAL'S EDGE IS NOT A BOUNDARY HELD TO THE 3:1 NON-TEXT FLOOR
      (RATIFIED 2026-10-11, decided by Jason). The floor protects a thing a
      person must perceive to operate the interface; the bar is told apart
      from the page by the break in blur, its fixed position and its own
      controls, each of which meets its own floor. Measured, border.subtle
      sits near 1.3:1 against the bar; reaching 3:1 takes an edge dark
      enough in light and bright enough in dark to read as a hard rule,
      which turns glass into a lid. The same holds for every material's ring
      (one-ring) and for a meter's track on paper.
    bg-dark-was: >-
      rgb(24 24 27 / 90%) until 2026-08-28. CHANGED BECAUSE CHROME DID NOT
      BELONG TO ITS OWN PAGE. zinc-900 is a WARM NEUTRAL and the canvas it
      sits on is COOL: composited, the rail rendered #16171b beside content
      at #1c2a4c, so the navigation read as a different surface from the
      page it frames — chrome that looks like it predates the system.
      THE OPACITY DID NOT CHANGE, and that is the point. 90% is what makes
      chrome immune to what scrolls beneath it. MEASURED: a green CTA
      passing under moves the new value by 25 in summed RGB — IDENTICAL to
      the zinc it replaces, against 222 for the white wash retired earlier
      the same day. The temperature changed; the immunity did not.
      HONEST NOTE ON SEQUENCE: this file REAFFIRMED the zinc value earlier
      on 2026-08-28, when the question in front of it was whether chrome
      takes on a green cast from a CTA. That reaffirmation was right about
      the question it was asked and blind to the one it was not: whether
      chrome belongs to the canvas at all. Both are properties of the same
      value, and only one had a render behind it. A material has to be
      judged against its ground and against what passes under it, in the
      same pass.
      Written as a mix of --canvas-live rather than a literal so chrome
      follows the canvas if the Blue Hour value ever moves.
    recession-ratified-2026-08-28: >-
      DECIDED BY JASON 2026-08-28, superseding recession-declined below,
      which is kept because a reversed ruling is evidence about how the
      question was reached and deleting it would hide the reversal.
      DESKTOP CHROME TAKES NO MATERIAL. The navbar and the sidebar rail
      render with no fill, no blur, no hairline, no shadow. Ink and icons sit
      directly on the aurora. Content cards remain material-regular, and the
      aurora runs unbroken behind everything.
      WHY THE EARLIER RULING WAS WRONG, stated plainly because it was mine.
      It measured LABEL LEGIBILITY at the two treatments and found recession
      costs the title 56% of its headroom and kills the active mark. Those
      measurements stand. What it never rendered was FIGURE AND GROUND AT
      THE FULL FRAME WITH CONTENT PRESENT — and that is where the decision
      actually lives. Two chrome plates meeting at the top-left corner form
      an L BRIGHTER THAN THE CARDS IT FRAMES, which inverts the system: the
      furniture becomes the object and the content becomes the hole it left.
      The same L cuts the aurora into three disconnected pieces — behind the
      rail, behind the bar, and in the well — so nothing reads as a
      continuous ground. My specimen had no cards in it, so it could not see
      any of that. A card that omits the thing being framed cannot answer a
      question about framing.
      IT ALSO RETURNS THE PRIMARY ACTION. With chrome plated, the CTA is one
      of three bright objects along the top-left. Receded, it is the only
      one.
      THE ACTIVE ROW WAS NEVER A FILL — RESOLVED 2026-08-28 BY READING THE
      CODE, WHICH NEITHER THIS ENTRY NOR ITS CORRECTION HAD DONE. The shipped
      sidebar active state is INK PLUS WEIGHT PLUS A FILLED GLYPH already:
      text-slate-800 / dark:text-slate-300, with weight="fill" on the icon.
      The only bg-black/5 in that component is a HOVER state.
      SO BOTH PREVIOUS SENTENCES DESCRIBED A FILL THAT DOES NOT EXIST. This
      entry said the active state "loses its fill" — there was none to lose,
      and it was accidentally right about the destination. The correction
      that followed said "the shipped neutral tint stays" — there is no tint
      to keep. THE CORRECTION WAS WRONG IN THE OPPOSITE DIRECTION AND IN THE
      SAME WAY: an unverified claim answered with another unverified claim,
      which had the FORM of diligence — owning an error, softening a rule —
      without the substance, which was to open the file.
      AND THE MEASUREMENT THAT DROVE ALL OF IT DOES NOT APPLY HERE. Dark
      active is slate-300, light ink on a dark ground; it never approaches
      the 1.22:1 that foreclosed an indigo mark. Nothing to render, nothing
      to change.
      WHAT SURVIVES: MIDNIGHT INDIGO AS A MARK dies on the aurora, 1.22:1 and
      1.34:1 in dark, which forecloses an indigo mark and is why
      primary.plate-not-mark has a second consequence — primary has no role
      in chrome once no plate does. What is measured: MIDNIGHT
      INDIGO AS A MARK dies on the aurora, 1.22:1 and 1.34:1 in dark. That
      forecloses an indigo mark and it is why primary.plate-not-mark has a
      second consequence — primary has no role in chrome once no plate does.
      WHAT IS NOT MEASURED, and was ratified anyway from a recommendation
      that explicitly asked to be measured rather than assumed: whether the
      active row drops its fill entirely for ink, weight and the filled
      glyph, or keeps a NEUTRAL tint, which is a different thing from indigo
      ink and is not covered by the number above. The recommended 3c
      composition shows a neutral fill, in light only.
      PENDING: render the active row in DARK four ways — neutral tint, ink
      and weight, filled glyph, and 3c's treatment — and measure. UNTIL THEN
      THE SHIPPED NEUTRAL TINT STAYS; do not conform it away on the strength
      of the sentence this one replaces.
      NOT A SCROLL EFFECT. Recession is a STATIC STATE. It is not the
      navbar-materialize apparatus stage 3 deleted. "Chrome is still"
      survives unchanged and now has less to animate, not more.
      GATED ON THE BAND. See a11y.contrast.band-is-bounded — recession is
      only shippable once the ground under it is bounded, and the
      measurement that gates it is recorded there.
    recession-declined: >-
      RATIFIED 2026-08-28 from a specimen built for it —
      preview/chrome-recession.html, navbar and sidebar at 390 and 1440,
      both schemes, receding against material-chrome, over BOTH the token's
      aurora and the brighter one the consumer actually ships, with every
      label's ground sampled beneath the label rather than at the panel
      edge. CHROME DOES NOT RECEDE. Four answers, in the order they were
      asked, and the first one turns on the other three.
      (1) WHAT material-chrome BECOMES: it stays a material, at the
          2026-08-28 value — the canvas's own hue at 90%. It does not become
          transparent, and it does not become a lighter veil.
          THE COLLISION FIRST, because it was raised as the blocker. The
          hard rule says "never bare text inside the aurora band; chrome
          that must overlap carries material-chrome." MEASURED, THAT RULE IS
          BROADER THAN ITS OWN REASON. The neutral ramp survives the bare
          band everywhere: nav labels 4.57 light and 6.12 dark, the wordmark
          14.7, tab labels 4.64/6.21. That is not a surprise — it is what
          ink-needs-an-opaque-ground already said when it exempted
          primary/secondary text as "luminance against its own material,
          not dependent on hue separation". So recession does not fail on
          the neutral text the rule was worded to protect.
          IT FAILS ON THE TWO THINGS THE RULE DID NOT NAME. The section
          title over the brightest lobe holds 14.03:1 with a ground and
          6.22:1 without — still passing, and it has surrendered 56% of its
          headroom TO A GRADIENT THAT MOVES, which means the margin is not a
          constant it can be judged on again later. And the active nav item
          dies outright; see (4).
      (2) "CHROME IS STILL" SURVIVES, AND IT IS THE SECOND ARGUMENT AGAINST
          RECESSION rather than a casualty of it. A surface with no material
          of its own CANNOT BE STILL — it shows whatever moves under it, and
          the aurora breathes by ratified thesis. Recession therefore does
          not merely remove a contrast ground; it removes the condition that
          makes stillness expressible. Chrome that recedes into a breathing
          layer is not still chrome, it is chrome that has stopped existing
          and left its labels behind.
      (3) THE TAB BAR AND THE NAVBAR SHARE AN IDENTITY, NOT A MATERIAL —
          AMENDED 2026-08-28, because this clause was written as an absolute
          and is now false. It said the tab bar takes whatever the navbar
          takes, always. The intent was right: they are one navigation at two
          widths and must not drift for aesthetic reasons. But THE CLAUSE
          CANNOT OVERRIDE A PHYSICAL DIFFERENCE, and there is one. The navbar
          stopped overlapping content by dropping sticky; the tab bar cannot
          do the same, because a bottom bar that scrolls away is not a tab
          bar. So the navbar recedes and THE TAB BAR KEEPS material-chrome.
          THE SHARED IDENTITY IS CARRIED ON THE AXIS WHERE IT BELONGS: both
          take the same TYPE REGISTER, role-body sentence case, per
          nav-labels-are-not-chrome. Same navigation, same voice, different
          material because they sit on different grounds.
      (4) THE ACTIVE NAV ITEM KEEPS ITS PLATE, and this is the answer that
          made the question self-resolving. MEASURED with no plate beneath
          it, Midnight Indigo as a mark is 1.22:1 on the token aurora and
          1.34:1 on the shipped one, in dark. Gone. That is exactly
          primary.plate-not-mark arriving where it was always going to:
          primary is a PLATE colour and has no inverted counterpart as a
          mark, and no token in the palette can carry "your own trail"
          because the one light-enough neutral family MEANS the system.
          SO CHROME COULD NOT FULLY RECEDE EVEN IF IT WERE OTHERWISE RIGHT:
          the active item would have to stay a plate, leaving one solid
          rectangle floating on the aurora with no chrome around it — which
          is a worse composition than either option under test.
      WHAT RECESSION WAS REACHING FOR IS ALREADY DELIVERED. The complaint
      behind it was chrome that looks like it predates the system — a warm
      neutral slab on a cool canvas. That was real, and it was fixed the
      same day by giving chrome the canvas's own hue at unchanged opacity.
      That change bought belonging WITHOUT SPENDING THE GROUND. Recession
      spends the ground to buy something already in hand.
      WHAT WOULD REOPEN THIS: a stated goal recession serves that the hue
      change does not. This ruling answers the version that was in front of
      it — chrome should feel part of the page — and if the motivation was
      something else, it comes back with the render rather than as a
      description, because it was a render that settled it and prose that
      could not.
      CONSEQUENCE FOR LANDED CODE: stage 3 conformed the consumer's navbar
      utility TO material-chrome. THAT CONFORMANCE STANDS. Nothing is
      reverted, and 9b proceeds on the material it already has.
    dark-is-a-dark-wash-and-that-is-load-bearing: >-
      REAFFIRMED 2026-08-28 against a render that appeared to argue the
      opposite. Stage 3 reported that material-chrome "is a white wash
      (bg-white/12)" in dark, that composited over the action green the bar
      drifts teal, and proposed replacing the spec's treatment with a dark
      tint. THE SPEC ALREADY SPECIFIES A DARK WASH — 90%, right above this
      line — and has since 2026-08-27. What the comparison rendered was the
      CONSUMER'S REIMPLEMENTATION, which ships dark:bg-white/12, labelled
      "MATERIAL-CHROME (SPEC)".
      RENDERED BOTH: at bg-white/12 the bar composites to a saturated green
      and does not read as chrome. At the spec's rgb(24 24 27 / 90%), over
      the same full-width green CTA, the bar is neutral charcoal with NO
      green cast — better than the shipped navbar's own material-thin plus
      tint, which still carries one.
      SO: CONFORMANCE, NOT RATIFICATION. Nothing in the palette changes. The
      navbar takes material-chrome as components.navbar already says, once
      the utility implements the value on this line.
      WHY IT LOOKED LIKE A SPEC PROBLEM, and this is the part worth
      remembering: the physics the report describes is REAL — a white wash
      cannot absorb the hue it blurs, which is the same mechanism as
      color.ink-needs-an-opaque-ground, one channel over. Correct physics
      applied to a mislabelled specimen produces a confident, well-evidenced
      argument for changing the wrong thing. A specimen that names which
      value it is rendering is not a nicety.
    backdropFilter: "blur(25px)"
    ring: "none — the edge key replaces it"

# --------------------------------------------------------------------------
# CANVASES — opaque paper surfaces. Distinct from materials (which are
# translucent glass on aurora). A canvas is what you reach for when
# prolonged reading or writing needs to escape the aurora's chromatic
# motion and sit on something that behaves like paper.
#
# Glass is correct for chrome, cards, modals, and navigation.
# Paper is correct for statutory text, composed letters, and long-form
# analysis. The choice is functional, not aesthetic.
# --------------------------------------------------------------------------
canvases:
  paper-cream:
    description: >-
      Warm parchment for Archive reading surfaces. Bill text viewers,
      statute excerpts, long-form AI analysis on bill pages.
    bg-light: "oklch(0.965 0.012 85)"     # warm cream
    bg-dark:  "oklch(0.78 0.058 68)"      # desk-lamp paper: light in both schemes (Dark Mode: Paper Islands)
    lamp-dark: "--paper-cream-lamp"       # the lamp's pool, over bg-dark
    rounded: "0.25rem"
    ring-light: "1px solid rgb(0 0 0 / 8%)"
    ring-dark:  "1px solid oklch(0.5 0.05 55 / 0.5)"   # a warm edge on lit paper, with a deep cast shadow
    shadow: "raised"
    pairs-with: [ruled-page, line-numbers]
    when: "Archive bill-text viewers, statute excerpts."
  paper-parchment:
    description: >-
      Aged-paper tint for Writing Desk composition canvases. Slightly
      warmer than paper-cream — the tint of letterhead stock.
    bg-light: "oklch(0.955 0.018 80)"     # aged parchment
    bg-dark:  "oklch(0.77 0.067 64)"      # desk-lamp paper: light in both schemes (Dark Mode: Paper Islands)
    lamp-dark: "--paper-parchment-lamp"   # the lamp's pool, over bg-dark
    rounded: "0.25rem"
    ring-light: "1px solid rgb(0 0 0 / 10%)"
    ring-dark:  "1px solid oklch(0.5 0.05 55 / 0.55)"
    shadow: "raised"
    pairs-with: [ruled-page, paper-grain, signature-line]
    when: "Writing Desk letter canvas, call-script composition."

motion:
  durations:
    instant: 100ms
    fast:    150ms
    base:    200ms     # default for buttons
    slow:    300ms
    marquee: 240s
    hero-fade: 1s
  easings:
    standard:   "cubic-bezier(0.4, 0, 0.2, 1)"
    emphasized: "cubic-bezier(0.2, 0, 0, 1)"
    linear:     "linear"
  rules:
    - "Transition only background, box-shadow, color, opacity, and ring. Never transition transform — EXCEPT a control drawing a state the user just committed. See committed-state-is-not-motion."
    - "committed-state-is-not-motion (RATIFIED 2026-08-28). A CONTROL DRAWING THE STATE THE USER JUST CHANGED IS NOT MOTION, and it is not on the motion budget. A toggle thumb crossing its track, a disclosure caret turning — these draw the change the person just made, at the moment they made it, on the control they touched. That is what 'no motion without meaning' says motion is FOR; refusing it spends the rule against its own purpose. THE PROHIBITION IS ABOUT HOVER AND DECORATION: scale() and brightness() on hover, sub-pixel wobble, compositing jank on an element nobody touched. Stage 5 read 'never transition transform' as unconditional and made four controls snap — including the toggle, whose OWN ENTRY specifies `transition-transform duration-200` and has since it was written. The general rule read absolute because its exception lived in a component. TEST: did the user just act on this element, and is the animation drawing the result of that act? Then it is feedback and it is permitted. Does it animate on its own, on hover, or on an element nobody touched? Then it is motion and needs a sanctioned surface."
    - "THE AURORA IS A LAYER, NOT A SURFACE, and its breathing is not on the budget (RATIFIED 2026-08-28). This document's own thesis says so twice — 'the aurora layer is alive… never static' and 'It breathes; it is the reason the page does not feel printed.' The budget governs what SURFACES do; the aurora is the light the surfaces sit on. The ink layer is still, surfaces get the two sanctioned motions, and the aurora breathes: that is the three-layer statement the prose always made and motion.rules never encoded, which is why stage 5 found a thesis and a rule pointing opposite ways."
    - "EXPLANATION IS OUTSIDE THE MOTION BUDGET (registers.explanation-is-outside-the-table; marketing RATIFIED 2026-08-28, widened to every explanation surface 2026-12-14, decided by Jason). The budget governs the FIVE PRODUCT ROOMS and their chrome. Explanation surfaces (marketing pages, explainers, diagrams, videos, decks) show how the system works, so their motion is FREE IN KIND, loops included, and BOUNDED BY FOUR THINGS: (1) PAUSABLE: on hover and focus on a page, by controls in a video. (2) MOTION-SAFE: reduced motion gets the final frame. (3) ON A PAGE, GATED to viewports where it does not compete for a small screen. (4) IT NEVER CHANGES A RECORD'S VALUES. A row of real records may drift as a whole (the home page's bill marquee at motion.durations.marquee, lg and up, pausing on hover and focus), but no count, stage or date in it animates, and a carousel of records advances only when the reader acts, as a cut, never on a timer. An explainer's own rhythm (a travelling dash's length and period) lives in its component; the spec names no house period, so no explainer is held to another's. motion.durations.marquee stays declared."
    - "A REPLAYED PRODUCT DEMO IS ARRIVAL (RATIFIED 2026-11-04, decided by Jason 2026-10-28: the sales page's chat demo simulates chat sessions and must animate, and any rule preventing it goes). A marketing surface that plays back a real product exchange from saved results — the question, the tool line, the streamed reply, the card arriving, the cited answer — puts content on screen for the first time, so it is arrival under STREAMING IS NOT MOTION, not ambient marketing motion. The bar on record state does not reach it: the depicted card is part of what is replayed. ITS BOUNDS: it plays once, on first view; a replay control may play it again; every piece keeps its slot from the start, so nothing above a new piece moves; the server render and prefers-reduced-motion show the final frame; and no transform, scale, pan or zoom, under the general rule."
    - "Never use scale() or filter:brightness() on hover — they cause compositing jank and sub-pixel icon wobble."
    - "Respect prefers-reduced-motion — all animations clamp to 0.01ms."
    - "Motion is permitted on exactly three surfaces: the Receipt (one-shot bloom at issuance), the Commons (accruing momentum under real collective action), and the map locator (below). All three obey 'no motion without meaning' — motion reflects real state, never decoration. Hover states never move, on any surface."
    - "THE MAP LOCATOR (RATIFIED 2026-11-04, decided by Jason 2026-10-21 on the home's delivery tilegram, so the block beside the map points at its place on it). ONE TILE PER MAP — the latest delivery — carries a halo in --color-momentum-soft that animates opacity and box-shadow (or stroke), NEVER transform. It plays three cycles of about 2.4s when the map first enters the viewport, then holds a static --text-primary ring. Under prefers-reduced-motion it is the static ring from the start. It is not an idle loop: it runs a fixed count, once, and only to say where something the page names sits on the map."
    - "STREAMING IS NOT MOTION (stated 2026-08-02, audit §3.5). Text arriving token by token, a typing indicator, a skeleton resolving into content — these are CONTENT ARRIVING, not the interface moving, and they are permitted anywhere without spending the motion budget. The test: does it animate an element that is already on screen and already correct? Then it is motion and needs a sanctioned surface. Does it put content on screen for the first time? Then it is arrival. This carve-out is why the Reading Room's old 'generous' posture was a contradiction and not a third sanctioned surface."
    - "Chrome is still. RECESSION IS A STATIC STATE, NEVER A SCROLL TRANSITION (2026-08-28) — desktop chrome takes no material at any scroll position, which is less to animate rather than more. The earlier reading here, that a surface without a material cannot be still because it shows what moves under it, was an argument against recession and did not survive the decision; what survives is that chrome never animates. The navbar does not animate on scroll — the earlier scroll-timeline fade-in was removed because it broke on app routes whose content scrolls inside an inner container rather than the document root."

focus:
  color-light: "#64748b"   # slate-500
  color-dark:  "#94a3b8"   # slate-400
  width: 2px
  offset: 4px
  rules:
    - "Focus is slate — never amber, never the primary. It is the system listening, not the system celebrating."
    - "Buttons use outline-offset 4px; links 8px; inputs use a 2px inset slate ring."
    - "Focus styles are suppressed on mouse-only focus (focus:not(:focus-visible))."

components:
  # ==========================================================================
  # TOUCH TARGETS — cited 2026-08-11. Every entry below that has a target now
  # names `a11y.targetSize` and states its own minimum, because that rule's
  # own enforcement clause says a component that does not is not enforced.
  #
  # WHAT CITING IT FOUND, and it is the tab bar's finding again in four more
  # places: NONE of these controls declared a target, and four of them
  # arrive under the floor by the same arithmetic — padding plus the natural
  # height of their content. Measured at the specified values:
  #
  #   button-default / cta / secondary / ghost  0.5rem 1rem + 16px×1.5  = 40px
  #   input                                     8px + 16px×1.5         = 40px
  #   toggle                                    24px track             = 24px
  #   breadcrumb                                12px, line-height 1    = 12px
  #   button-fab                                declared               = 48px ✓
  #   button-icon                               declared               = 44px ✓
  #
  # The two that comply are the two that state a size. That is the whole
  # argument: 40px is not a decision anybody made about buttons, it is
  # `padding + line-height`, and the tab bar shipped 40 the same way.
  #
  # THE FIX IS `min-height`, NOT MORE PADDING. Padding changes the plate's
  # proportions and the type's optical centring; a declared minimum leaves
  # a compliant control alone and only grows the ones that fall short.
  # For a control shorter than the floor whose SIZE must stay small (the
  # breadcrumb's 12px caption, a dense inline chip), the target is expanded
  # around it — a transparent ::before at the minimum, centred — rather
  # than the visible box being inflated to match.
  # ==========================================================================
  button-default:
    description: Primary button — Midnight Indigo gradient. The workhorse.
    backgroundLight: "radial-gradient(from slate-700 to slate-800)"
    backgroundDark:  "radial-gradient(from slate-600 to slate-700)"
    hoverLight:      "radial-gradient(from slate-600 to slate-700)"
    activeLight:     "radial-gradient(from slate-800 to slate-900)"
    color: "white"
    rounded: "0.5rem"
    padding: "0.5rem 1rem"
    typography: "sans body semibold"
    label: >-
      RATIFIED 2026-10-17, decided by Jason from a row of ask cards with
      their acts at 1rem and 0.875rem, both schemes, 390 and 1440. A
      BUTTON'S LABEL OWNS ITS TYPE: role-body's size (1rem), --sans-body
      width, --sans-semibold, line-height 1 (the declared min-height sets the
      plate). It never inherits from where it sits — production's button set
      no size or weight, so a label changed size from page to page with
      nobody choosing. At 1rem the act is the clearest thing on a card after
      its title, a step above the 0.875rem report line over it; at 0.875rem it
      read as part of that line. Applies to button-cta, button-secondary and
      button-ghost, which inherit this geometry. The `sm` size keeps its own
      smaller label and its expanded hit area (touchTarget).
    shadow: "flat → raised on hover"
    ring: "1px solid rgb(0 0 0 / 5%)"
    transition: "background, box-shadow, color, ring 200ms standard"
    touchTarget:
      rule: "min-height: 44px, declared. See a11y.targetSize."
      why: >-
        The specified padding and type arrive at 40px — 8px + 24px + 8px — so
        every button in the system was 4px under the floor and no line of the
        spec said so. Applies to button-secondary and button-ghost, which
        inherit this geometry.
      known-divergence: >-
        RESOLVED 2026-08-29. Production shipped 40px and the migration took
        min-height to 44, which made HEADER BUTTONS VISIBLY TOO TALL.
        CHROME-SCALE CONTROLS TAKE THE SECOND BRANCH: an expanded transparent
        hit area, keeping the visual height. min-height is for controls whose
        plate can grow — a page CTA, a form button. Appearance and target are
        two geometries, and this rule has always said so; the migration read
        it as having one branch.
  button-cta:
    description: >-
      High-intent action — Momentum green, flat. No gradient: a bright fill
      does not need one, and a gradient under an ink label muddies the
      contrast the label depends on.
    background: "color.action (same value in both modes)"
    color: "color.action-label — INK, not white"
    governs-form-submits: >-
      RATIFIED 2026-09-03 from preview/forms.html. THE ACTION COLOUR GOVERNS
      FORM SUBMITS, INCLUDING THE ACCOUNT SURFACES. What shipped was a
      near-black slab in light and a light glass slab in dark — and those are
      not one control in two schemes, they are TWO MATERIALS, neither of them
      color.action, on the button that means assent everywhere else in the
      product.
      THE SLAB IS NOT FAILING ANYTHING, WHICH IS THE POINT. Measured against
      the card it sits on it separates at 14.22:1 light and 15.44:1 dark,
      against --color-action's 2.82:1 and 6.58:1. IT WINS ON SEPARATION AND
      LOSES ON IDENTITY, and identity is what color.action is specified to
      carry: one accent for every action and every act of assent. A rule of
      the form "the primary action colour, except in the account surfaces"
      is not one anybody infers from a screenshot, so the alternative was
      never the cheaper option — it was the same decision left unwritten.
      THE LIGHT NUMBER IS THE CONSTRAINT, NOT A COUNTER-ARGUMENT.
      --color-action at 2.82:1 against a material-regular card is under the
      3:1 a non-text boundary owes, so A GREEN SUBMIT ON A LIGHT CARD TAKES
      ITS EDGE FROM THIS COMPONENT'S RING, NOT FROM THE FILL. The label is
      unaffected either way: action-label on action is 6.42:1 in both schemes.
    ring: >-
      RATIFIED 2026-09-14. color.action-active, 1px, in BOTH modes, at rest,
      on hover and when pressed — the component's non-text boundary. The
      sentence above named a ring and no value; what shipped was a 3% black
      ring, which measured 1.06–1.07:1 against a light material-regular card
      over the product's band. Nothing was carrying the 3:1.
      color.action-active measures 3.49:1 against that card at the worst
      light position and 4.37:1 in dark, where the fill already clears 3:1 on
      its own. It is chosen over a neutral alpha because it is the plate's
      own ramp: a darker step of the same green reads as the plate's edge,
      and in the render it is all but invisible — the boundary is measured,
      not seen. It is one value, not a per-scheme pair.
      THE FILL DOES NOT MOVE. color.action.label-rule fixes its lightness
      against both labels, and thickening the plate to buy an edge would
      spend that. EVERY color.action PLATE OWES THE SAME EDGE — button-fab
      and a toast's action button fill with the same colour over arbitrary
      content, and take the same ring.
    implementation-home: >-
      STATED 2026-08-27. The CTA recipe lives in ONE place: the Button
      component's `cta` variant. There is deliberately no `role-action`
      CSS utility — role-* is the TYPE layer, and a button is fill + ink +
      radius + padding + elevation + three interaction states, which is a
      component, not a role. A parallel utility would give the CTA two
      sources of truth, and the one that lost would drift silently.
      colors_and_type.css ships a .role-action for standalone HTML
      specimens; that is a specimen affordance, not the production home.
    rounded: "0.5rem"
    padding: "0.5rem 1rem"
    typography: "sans body semibold — the label owns its type (button-default.label)"
    hover: "color.action-hover (oklch(.72 .150 161)) — flat fill one step lighter, no gradient. Pressed is color.action-active (darker); ~6 points of lightness headroom before the ink label fails, so pressed never comes from more fill. (Corrected 2026-08-25: this line read 'red-700 → red-800 gradient', an oxblood leftover contradicting the description two lines above.)"
    touchTarget:
      rule: "min-height: 48px, declared. See a11y.targetSize.component-sizes."
      why: >-
        This is the Send / Co-sign button: consequential, thumb-reached, and
        frequently the last control before something irreversible reaches a
        legislator. A thumb-reached, consequential act takes the larger size
        (Material's 48), and the CTA is the clearest instance of it in the
        system.
  button-secondary:
    description: Neutral action on a material-regular plate
    background: "material-regular"
    color: "primary text"
    rounded: "0.5rem"
  table:
    description: >-
      RATIFIED 2026-10-17, decided by Jason from the org positions table with
      its header on a tinted band and with no band, both schemes, 390 and
      1440. Replaces outOfScope.tables, which said the product had no table:
      it has about ten, in four treatments. ONE PRODUCT TABLE:
      sits on its card's material with NO HEADER BAND — a band inside a card
      is a box in a box (card.never-holds-a-card), and it set
      the heads off-centre in their strip. Column heads are sentence case
      (typography.chrome-sites-are-closed), role-metadata-sans at
      --sans-semibold in secondary ink, with a --border-subtle hairline under
      them; rows are divided by the same hairline. A row's title is
      role-ui-heading, its other cells role-metadata-sans, its status the
      status stamp, its repeated action a row-action. Cells inset
      --space-3 vertical and --space-5 horizontal.
    row-height: >-
      EVERY ROW DECLARES ONE HEIGHT, whether or not it carries a row-action;
      the action's 44px target otherwise made only those rows taller. THE
      DECLARED HEIGHT IS A MINIMUM, NOT A CLAMP (ratified 2026-10-17, decided
      by Jason from the org positions table at 1440 with the height as a
      floor and as a fixed height with clamped lines): content may make a row
      taller. A two-line title over its sub-line already exceeds the floor,
      so a fixed height never bound at 1440 and its only effect was cutting
      the "In response to" line and the count it carries. Titles and
      sub-lines wrap; they are not clamped.
    below-width: >-
      WHERE THE COLUMNS STOP FITTING, A ROW STACKS — a container measurement,
      not a framework breakpoint: at the framework's small breakpoint the
      org positions table still set columns and cut off its last two
      (ratified 2026-10-17). The stacked form shows no head row: the
      title on its own line, then the secondary cells with the status at the
      end, then the row-action. In columns at 390 a title broke every two or
      three words and the row overran its card. Each cell keeps its column's
      name for assistive technology.
    delivered-row: >-
      RATIFIED 2026-11-04, decided by Jason 2026-10-28 from the delivered
      ledger and the /asks rail rendered with each lead, both schemes, 390 and
      1440: "race should lead because that's how delivery happens." A PACKET
      GOES TO EVERY CAMPAIGN IN A RACE, SO THE RACE IS THE ROW'S TITLE. The
      title is role-ui-heading and names the office ("U.S. House", "U.S.
      Senate", "Governor"); the role-designation beside it names the place,
      so the row never says its designation twice. Under the title, "To
      <names>" in role-metadata-sans, each name linked. The asks it carried
      follow in role-body, --text-secondary, underlined, at the role's own
      leading (a11y.targetSize.text-links). The ledger page and the /asks
      rail take the same row, so the two cannot diverge. The recipients lead
      lost: it read the packet as correspondence, but the unit of delivery is
      the race.
    staff-density: >-
      Staff surfaces may take a denser table — tighter insets, role-caption
      cells — at the same weights, inks and hairlines, never under 12px.
    quoted-tables: >-
      A table inside rendered markdown (a conversation's reply) is quoted
      content, not product layout; it keeps the reading register of the
      prose around it.
  row-action:
    description: >-
      RATIFIED 2026-10-16, decided by Jason. An action repeated down a list
      or table — a Close on every row of a positions table — is QUIET: an
      icon and a sentence-case word in secondary ink at the metadata-sans
      rung, --sans-medium, on no plate, its 44px target declared. A column of
      plates out-shouts the page's own primary act; rendered, three
      button-secondary Closes outweighed "Post a Position". A ROW WHERE THE
      ACTION CANNOT APPLY SHOWS NOTHING, not a disabled control: a disabled
      Close on a closed row restates the status the row already shows.
  button-ghost:
    description: Tertiary / chip-style button (sample-question chips)
    background: "material-ultrathin"
    color: "secondary text"
    rounded: "0.75rem"
    hover: "material-thin alpha"
  button-fab:
    description: Fixed bottom-right action button — Momentum green.
    background: "color.action"
    color: "color.action-label — ink"
    ring: "color.action-active, 1px — button-cta.ring; the fill is under 3:1 on light content"
    rounded: "0.75rem"
    size: "48px mobile, 56px desktop"
    position: "fixed bottom: 20px; right: 20px; z-index: 10"
    shadow: "floating, intensified"
    touchTarget:
      rule: "Satisfied by `size` — 48px. See a11y.targetSize."
      why: >-
        One of only two controls that already complied, and it complies
        because it states a size rather than accumulating one. 48 is also the
        right number for it independently: fixed, thumb-reached, and the
        primary action of the surface.
  button-icon:
    description: Bare icon button. Slate on hover, never amber.
    background: transparent
    color: "primary text"
    hoverColor: "slate-500 (light) / slate-400 (dark)"
    rounded: "0.75rem"
    size: "44px"
    touchTarget:
      rule: "Satisfied by `size` — exactly 44px. See a11y.targetSize."
      why: >-
        The other control that already complied. Its 44 predates the
        provenance; the
        glyph inside is 16–20px, so the target is the button, not the icon.
        Do not let a smaller icon shrink it.
  avatar:
    description: >-
      Midnight Indigo, not a wax seal. An avatar is the user's trail through
      the product, which is precisely what the primary ink means. A seal is a
      mark pressed onto an ISSUED artifact and has no business in persistent
      chrome — changed 2026-08 with the rest of the oxblood retirement.
    background: "primary (gradient primary-light → primary)"
    color: "white"
    rounded: "full"
    typography: "sans semibold"
    initials: >-
      AN AVATAR'S INITIALS ARE A PICTURE OF A PERSON, NOT A DESIGNATION
      (ratified 2026-10-17, decided by Jason from the conversation avatar and
      the claim page's campaign monogram in their shipped type and in
      role-designation). They take none of the uppercase roles; they are
      centred optically in the disc, which role-designation's line box did
      not do. A seal monogram on an issued artifact is ceremonial and is a
      different thing.
  navbar:
    description: >-
      NOT STICKY, as of 2026-08-28 — DECIDED BY JASON, and it is how this
      surface satisfies recession-requires-nothing-scrolls-beneath. That rule
      has two available means: contain the scroll beneath the chrome, or do
      not overlay the scroll at all. THE SECOND IS CHEAPER AND WAS CHOSEN —
      one class on one component, no structural change.
      WHAT THE HEADER WAS CARRYING, and why losing it is affordable: the
      middle slot is BILL SEARCH on default routes and the conversation TITLE
      on one route. Search is no longer a first-class item and can live in the
      rail if it is wanted; the title was already accepted as a cost of the
      chosen composition, carried by the tab title and, on bill routes, the
      breadcrumb.
      THE RAIL IS md:flex AND THE HEADER IS NOT — SO MOBILE HAS NOTHING TO
      INHERIT IT. On desktop the wordmark, the destinations and the account
      menu all persist in the fixed rail, so the header scrolling away costs
      nothing. ON MOBILE THERE IS NO RAIL: the wordmark, search and the auth
      control scroll away together, and the only persistent chrome is the
      bottom tab bar, which carries destinations and not account. A
      signed-out mobile user's sign-in affordance is therefore above the
      fold only. That is a normal pattern and it is a REAL COST — named here
      so it is a decision rather than a discovery.
      AND IT SCOPES THE STRUCTURAL FIX RATHER THAN FORECLOSING IT. If the
      conversation view later proves it needs a persistent title, THAT ONE
      ROUTE takes an inner scroll container beginning below its chrome —
      a localised change, instead of the whole product paying for one
      route's requirement up front.
      GROUND: NONE, as of 2026-08-28 — no fill, no blur,
      no hairline, no shadow. Ink sits directly on the aurora. It still does
      not fade in, blur in, or otherwise animate on scroll: recession is a
      static state, not a transition, and the scroll-driven variant remains
      removed because on app routes that scroll inside an inner container it
      never advanced past blur(0). See recession-ratified-2026-08-28 and
      motion.rules.
      THE RAIL'S EDGE IS SUPPLIED ENTIRELY BY ITS NEIGHBOUR — INVERTED
      2026-08-28 FROM THE OPPOSITE CLAIM, which this entry carried and which
      was wrong. The original sentence said the centred content column gives
      the rail an implicit edge and a full-bleed route removes it. MEASURED
      ON BOTH, at 1440 dark, sampling either side of the rail's right edge at
      three heights:
        FULL-BLEED neighbour — material-regular at rgba(0,0,0,.41), flush and
          FULL HEIGHT. A continuous boundary down the whole viewport.
        INSET/CENTRED column — rgba(0,0,0,0) at every height. The card sits
          ~440px away and occupies only the top band, so BELOW IT THE RAIL
          HAS NO EDGE AT ALL.
      SO THE FULL-BLEED ROUTE IS THE ONE THAT SUPPLIES AN EDGE AND THE INSET
      COLUMN IS THE ONE WITH NONE — and the inset case is the SHIPPING state,
      since the app's routes are cards with gaps on bare aurora. The check as
      originally prescribed would have passed the failing case and flagged
      the safe one.
      AND THE INSET CASE NEEDS NO EDGE. Rendered, it reads correctly: below
      the nav there is nothing on either side of the boundary, so it is not a
      seam, it is open canvas. The original concern was about a join that
      does not exist.
      WHAT IS WORTH LOOKING AT IS THE OTHER ONE. A receded rail flush against
      a full-height glass panel can read as a CUT-OUT rather than as
      recession — the rail becomes the absence of the panel instead of a
      surface in its own right. That is the case to check on a full-bleed
      route, which is the exact opposite of what this entry asked for.
      CHECKED 2026-09-14, NO RULE. On the band the product paints, a bare
      rail flush against full-height material-regular carries about seven
      times the panel's chroma in light, in a pale blue that fades to
      neutral below mid-height; in dark the gap is a tonal step, not a
      chroma one. The spec token band gives the SAME RATIO at lower absolute
      chroma — an 85% plate strips a fixed share of whatever is under it, so
      a lower-chroma band never closes the gap, it only quiets it. Rendered,
      the light case reads as a tinted rail beside a white sheet rather than
      a hole. AND NO SHIPPING ROUTE IS FULL-BLEED: every route sits in a
      centred or max-width column. This is recorded so the next full-bleed
      route is rendered against it before it ships, not decided in advance.
      DO NOT ADD A RAIL EDGE TO FIX EITHER. Drawing one is the material
      decision recession just removed.
    background: "none — the aurora is the ground"
    marketing-pages-take-the-public-header: >-
      RATIFIED 2026-12-15 (Jason). A marketing page has no header of its
      own. It takes the public navbar the product shows signed out: the
      wordmark (home), bill search and the auth control, which at 390 is
      Sign up alone, with Log in from `sm` and reached from Sign up below
      it. No menu control. The site's pages are linked from the footer,
      not the header, so a marketing board draws no link row.
      WHY: the live site already works this way on every marketing route,
      `/data` included (rendered at 390 and 1440, 2026-12-15). The MCP
      sales board drew a link row that hid at 390 and left nothing in its
      place; a menu would have been a new component listing the footer's
      links a second time.
    reduced-transparency-is-a-non-event: >-
      CORRECTED 2026-08-28, because the first statement of it was wrong. It
      was claimed that with chrome receded the prefers-reduced-transparency
      block "matches nothing". IT MATCHES PLENTY. That block collapses
      material-ultrathin, -thin, -regular and -thick as well as chrome, and
      CONTENT CARDS REMAIN material-regular UNDER RECESSION — so the block's
      main job is entirely untouched. Only chrome's own entry goes unused,
      and not even that while the mobile tab bar may keep material-chrome.
      THE CORRECT STATEMENT IS THAT RECESSION DOES NOT INTERACT WITH THAT
      PATH AT ALL. A surface with no fill is not matched by a rule that
      collapses fills; there is nothing to collapse and nothing to declare.
      It stays receded because it was never translucent. No rule is needed,
      which is the opposite of the "state it rather than leave a media query
      matching nothing" that was asked for — the media query is not matching
      nothing.
    height: "56px"
    padding: "8px"
    layout: "max-width 80rem, three-column flex (leading / middle / trailing)"
  a-dimension-reached-by-arithmetic-is-not-declared: >-
    RATIFIED 2026-08-29, contributed by the consumer and it is the
    target-size finding one level up. components.navbar states height 56px.
    THE CODE NEVER DECLARED IT. The bar hit 56 because its buttons were 40px
    and 40 + 16 of padding happens to be 56. THE ARITHMETIC BROKE TWICE IN
    ONE MIGRATION — to 64, then to 48 — WITHOUT EITHER CHANGE TOUCHING
    Navbar/index.tsx.
    THE TEST, and it is cheap: IF CHANGING A CHILD CHANGES THE PARENT'S
    STATED DIMENSION, THE PARENT NEVER DECLARED IT. A number a spec states
    and a layout only reaches by coincidence is not a specification, it is a
    description that was true once.
    This is the same shape as "40px is not a decision anybody made about
    buttons, it is padding + line-height", which this file already records
    for controls. It applies to every container that states a height, a
    width, or a measure. DECLARE IT ON THE CONTAINER.
  cva-ordering-cuts-both-ways: >-
    RECORDED 2026-08-29. The header buttons rendering too tall was diagnosed
    here as "the migration applied min-h-11 everywhere". THAT WAS WRONG and
    the real cause is narrower and more interesting: `size="sm"` ALREADY TOOK
    THE CORRECT BRANCH — min-h-8 with a before:h-11 expanded hit area, exactly
    what a11y.targetSize's second branch asks for. What defeated it was the
    CTA compound variant emitting AFTER size, so a sm+cta button rendered a
    48px plate and the sm was inert.
    AND THAT COMPOUND VARIANT WAS ITSELF AN EARLIER FIX FOR THE OPPOSITE BUG:
    a bare min-h-12 on the variant used to lose to size, so it was moved to
    compoundVariants to make it win. It now wins where it should not.
    THE LESSON IS NOT ABOUT cva. A precedence fix aimed at one pair makes a
    rule that applies to every pair, and the second pair is found later by
    eye. When a rule is written as "this must win", ask what it must win
    OVER — the answer is usually narrower than the implementation.
    THE FIX SCOPES THE 48 TO THE BRANCH IT BELONGS ON: a growable plate at
    default/md/lg, and at sm the 48 moves onto the hit area instead. The
    TARGET is preserved everywhere and only the PLATE returns to chrome
    scale, which is a11y.targetSize's own sentence — appearance and target
    are two geometries.
  line-height-1-has-two-consequences: >-
    RATIFIED 2026-08-29, widening an entry queued about wrapping to cover the
    thing that is actually visible everywhere.
    role-label-caps sets line-height: 1. That was noticed once, as a WRAPPING
    problem — a label that wraps has its lines touching, no leading at all,
    found at two footer sites. THE SECOND CONSEQUENCE IS THE ONE SHIPPING IN
    MANY PLACES: A TIGHT LINE BOX MIS-CENTRES ITS OWN INK.
    WHY. At line-height 1 the line box equals the font size. Ink does not sit
    in the middle of that box: the baseline falls around 78% down, and
    UPPERCASE TEXT HAS NO DESCENDERS, so the ink occupies roughly the top 8%
    to 78% — optically centred near 43%, NOT 50%. Put that in a container with
    SYMMETRIC padding and centre the BOX, and the INK sits high with a gap
    beneath it. The container is correctly centred; the letters are not.
    SO: A TIGHT LINE BOX AND SYMMETRIC PADDING CANNOT BOTH BE RIGHT. A pill,
    chip, or badge around uppercase chrome needs its padding tuned to the
    INK, not the box — or a line-height that restores the descender space it
    is centring on. Optical centring is a measurement of where the glyphs
    land, and `items-center` does not perform it.
    A SINGLE-LINE CAPS BOX GIVES ITS LINE BOX ONE PIXEL MORE THAN THE BOX
    (ratified 2026-10-17, decided by Jason, who saw the status stamp's
    letters sit high). MEASURED on the 20px stamp: the capitals are about 9px
    in an 18px interior, and the browser snaps text to whole pixels, so one
    side always gets the odd pixel. Centring the box gave it to the bottom —
    4/5 at 1x, 4.5/5 at 2x — which reads high. Half-pixel padding and
    fractional line-heights snap back to the same split. A line-height of the
    box's height plus 1px moves the odd half-pixel to the top: 5/4.5 at 2x,
    5/4.67 at 3x, which reads centred; 1x keeps a one-pixel split either way.
    AND TRIM THE TRAILING TRACK: letter-spacing adds space after the last
    letter too, so a tracked label in a padded box sits left of centre by one
    track. The box's end padding gives that track back.
    THIS IS THE SAME ROOT AS a-register-change-is-a-width-change. Adopting
    role-label-caps changed FOUR properties at once — family, width, tracking
    and LINE-HEIGHT — and each has produced its own regression. A role is a
    bundle, and a call site that took it for one property inherited all four.
    A CHROME LABEL MAY WRAP — RATIFIED 2026-09-14, closing the question this
    entry widened from. "If a label no longer fits at 12px, the layout is
    the problem" is true of a label someone wrote to fit a slot, and cannot
    be promised for a string that comes from data. Measured on the consumer:
    of the role's call sites, seventeen set data-driven or long copy in
    narrow slots — bill status steps, chamber names, section heads — and six
    already wrap in current stories, lines touching; "Chamber Passed" is a
    two-word label wider than its step at 640. "Never wraps" would be a rule
    the product breaks by receiving a longer jurisdiction name.
    SO THE ROLE CARRIES A LEADING THAT SURVIVES A SECOND LINE: the caption
    rung, the role's size-mate. The cost is real and bounded: every chip,
    tile, stamp or toggle built on the tight box grows unless it declares its
    own height — which is what `a11y.targetSize` already asks of anything
    with a target. A call site that needs a single-line box states it; the
    role no longer assumes it.
    WHAT THIS DOES NOT LICENSE: a SENTENCE in chrome. A label that wraps
    because it is a notice or a copyright line was never a designation or a
    field label, and fails uppercase-has-two-homes before it reaches this
    rule. The footer's copyright line is that case.
  count-is-ink-not-a-plate: >-
    RATIFIED 2026-08-29, because it currently varies within one screen: a
    count beside "Conversations" carries a pill and the one beside
    "Following", directly below it, does not.
    A COUNT IS A REPORT, NOT AN OBJECT. It takes ink — role-metadata beside
    the heading it counts — and NO PILL. The system already spends its plates
    on affordance, and wrapping a single numeral in a container makes it look
    like a discrete thing that can be acted on when it is a fact about the
    thing beside it.
    THE RULE IS CONSISTENCY EITHER WAY, and that is why this is worth an
    entry at all: two treatments of the same element on one screen is worse
    than whichever treatment loses. A reader learns that a pill means
    something, and here it means nothing.
  count-beside-is-not-count-opposite: >-
    RATIFIED 2026-09-03, from a live counterexample rather than a hypothesis:
    the org home page draws its section count as role-label-caps, right-
    aligned OPPOSITE the heading under justify-between, which reads as a
    violation of the entry above and is not one.
    THE ENTRY ABOVE GOVERNS AN ADJACENT COUNT. Its whole argument is the
    LOCKUP — two things sitting together read as one unit, so they must share
    a family. justify-between is not adjacency; it is a rail, and the far end
    of a rail is a different position with a different job. The rule never
    said which, because nobody had built the separated case.
    AND THE TEXT SETTLES WHICH IT IS. "12 published" is not a count. It is a
    number PLUS A STATE WORD — a labelled statement about the section's
    contents, which is exactly what typography.uppercase-has-two-homes gives
    the chrome register: "a field label naming apparatus". A BARE NUMERAL
    beside a heading is a fact about that heading and stays role-metadata in
    the heading's voice.
    RENDERED, all three, both schemes: serif metadata BESIDE the heading
    reads as a subtitle — "Asks 12 published" scans as one phrase and the
    count stops being apparatus. Serif metadata RIGHT-ALIGNED reads as body
    text stranded at the edge with nothing anchoring it. The caps label
    right-aligned is the only one where the heading is instantly the content
    and the count is instantly the apparatus.
    SO: a count ADJACENT to a heading is role-metadata in that heading's
    voice; a labelled status at the OPPOSITE end of a section header is
    chrome and takes role-label-caps. THE TEST IS THE TEXT, not the position
    alone — a bare number attached to a heading, or a labelled statement
    about the section.
  a-count-row-is-reach: >-
    RATIFIED 2026-09-14, decided by Jason. A GEOGRAPHY ROW UNDER A COUNT
    APPEARS ONLY WHERE THE VIEWER'S SIGNATURE CAN MOVE THAT COUNT. The ask
    page's "Co-signs near you" shipped five rows for every personal account
    — nationwide, your state, your U.S. House district, your state senate
    district, your state house district — whatever the ask's level or
    state. A federal ask listed the viewer's state chambers; a Wisconsin ask
    listed a Minnesota viewer's own districts. Where no counter exists the
    row renders an em dash, so it never invents a zero and never tells anyone
    to recruit where recruiting cannot help — honest, and still noise: rows
    of the viewer's own unreachable geography, on the one card whose job is
    to say where a signature counts.
    SO THE ROWS FOLLOW THE ASK: its LEVEL decides which chambers appear, and
    its STATE decides whether any state-scoped row appears at all. An
    out-of-state viewer on a state ask sees nationwide and nothing beneath
    it. Nearest first, nationwide last. The component therefore needs the
    ask's level and state in scope, which it did not have.
    THE SHAPE IS SHARED with role-label-caps' single-line assumption: correct
    in the common case, silently undefined in the uncommon one, and invisible
    in stories that render only the common case. A count component's stories
    include the out-of-scope viewer.
  a-register-change-is-a-width-change: >-
    RATIFIED 2026-08-29 after THREE regressions found by the owner in one
    pass, all from the same migration and all with one cause: A ROLE WAS
    ADOPTED AND ITS CONTAINER WAS NOT RE-MEASURED.
    role-label-caps IS WIDER THAN ALMOST ANYTHING IT REPLACES — wdth 125 at
    the axis ceiling, plus --track-chrome, plus semibold. MEASURED on the
    shipped state-code token, a fixed w-6 box giving 22px of content:
      MN 27.81px   WA 27.38px   WY 27.28px   KY 23.39px   IL 15.63px
    against 19.88 / 20.33 / 20.16 / 16.41 / 10.64 for the untracked wdth-104
    treatment it replaced. EVERY TWO-LETTER CODE BUT THE NARROWEST OVERFLOWS.
    Not a judgement call — a hard overflow, shipped.
    AND IT READS AS A SIZE CHANGE WHEN IT IS NOT. The bill-card identifier
    was reported as having grown; measured, it and the label beside it are
    both 12px exactly. What changed is WIDTH AND WEIGHT. A register carries
    four things — family, width, tracking, weight — and changing one changes
    the mass of the text without changing a number anyone would think to
    check.
    SO: WHEN A CALL SITE ADOPTS A ROLE, MEASURE ITS CONTAINER. This is
    widthDiscipline-measured, which this file has stated three times as an
    observation and never as a required step. It is now the step: a fixed
    width, a slot, a plate, a truncate — any of these near a role change is a
    measurement, not a look.
    THE OTHER HALF: A RULE WITH TWO BRANCHES HAS A DEFAULT, AND THE DEFAULT
    IS NOT ALWAYS RIGHT. a11y.targetSize then said 44px "by min-height OR AN
    EXPANDED TRANSPARENT HIT AREA, never by inflating padding — appearance
    and target are two geometries". The migration took min-height
    everywhere, and header buttons came out visibly too tall. The second
    branch exists precisely for chrome-scale controls, where the plate should
    not grow. Same shape as measure-before-you-shrink: a rule with several
    outcomes was read as having one.
    THE PATTERN ACROSS ALL THREE, worth saying once: a migration applies
    rules faithfully and a rule applied on its wrong branch is still a
    regression. Faithfulness is not correctness, and the check for the
    difference is a render at the call site — which is what found all three,
    by a person, after every automated pass had reported clean.
  the-logo-is-the-button-and-the-wordmark: >-
    RATIFIED 2026-11-05, decided by Jason; production ahead. THE LOGO IS THE
    VOTING BUTTON (assets/mark.svg, mark-cutout.svg on dark grounds) BESIDE
    THE WORDMARK, and the button always leads. That is the lockup voyager
    ships in the navbar and on the OG cards, and the only one.
    PROPORTIONS: the wordmark is set as type in role-label-caps,
    --text-primary, beside the button at the chrome size; the gap is a
    sixth of the button's diameter (--space-1 beside the navbar's 24px
    button) and scales with it.
    WHERE SPACE IS TIGHT THE BUTTON STANDS ALONE (favicon, app icon, avatar,
    a navbar below md). THE WORDMARK NEVER STANDS ALONE: wordmark.svg and
    wordmark-cutout.svg are the lockup's second half, not a lockup.
    THE CARET LOCKUP (wordmark-caret.svg and its cutout) IS A CONCEPT THAT
    HAS NEVER SHIPPED. The files stay in assets/ as a concept, outside the
    shipped set; no surface uses them.
  a-cutout-mark-is-for-dark-grounds-only: >-
    RATIFIED 2026-08-29, from a mark that is nearly invisible on the
    signed-out home in LIGHT mode — spotted by the owner, missed by this
    session's review pass.
    THE MARK SHIPS AS A CUTOUT IN BOTH SCHEMES. The consumer's
    votizen-cutout.svg says so in its own comment: "Cutout variant — slate
    field is transparent; foreground pieces are SOLID WHITE." White on a pale
    aurora at 80% opacity is a ghost. In dark it also carries
    mix-blend-soft-light and reads correctly, which is why only one scheme
    breaks.
    THE ASSETS WERE ALREADY RIGHT AND ALREADY PAIRED. assets/ carries
    mark.svg AND mark-cutout.svg, wordmark.svg AND wordmark-cutout.svg,
    wordmark-caret.svg AND wordmark-caret-cutout.svg. mark.svg is drawn in
    Midnight Indigo on paper cream — THE INK VARIANT, for light. And
    assets/README.md ALREADY STATES THE RULE: the cutout is for "dark
    surfaces, photography, the Midnight Indigo face of print pieces".
    SO NOTHING NEEDED DESIGNING AND NOTHING NEEDED MEASURING. THE RULE EXISTED
    IN THE ASSET README AND NOT IN THIS FILE, which is the same failure as
    which-green sitting in the email profile and the toggle's slide sitting in
    a component entry — a correct rule in a place nobody reads while the file
    everyone reads is silent. Third instance of that shape, and the first
    where the rule was written down COMPLETELY and still had no effect.
    THE RULE, now here: A CUTOUT MARK IS FOR DARK GROUNDS ONLY. Light takes
    the ink variant. A mark is not scheme-agnostic and there is no single
    file that serves both — that is why the pair exists.
    AND A MARK IS A GRAPHICAL OBJECT: it takes the 3:1 non-text floor, not
    the 4.5:1 text floor and not nothing. THIS SESSION'S REVIEW SWEEP CHECKED
    FONT SIZES AND TEXT CONTRAST AND HAD NO CHECK FOR NON-TEXT CONTRAST AT
    ALL, which is why a human eye caught a white logo on a white field that
    an automated pass walked straight past. Icons, marks, rules, and status
    dots are all in scope for that floor.
    RATIFIED 2026-08-29, and it GENERALISES two rules that were written
    separately and are the same rule. Recession is not a property chrome has.
    IT IS A CLAIM THAT THE GROUND BENEATH IS CALM ENOUGH TO CARRY INK. Where
    that claim holds, chrome takes no material. Where it fails, chrome keeps
    one — and the failure is a property of the SURFACE, not of the chrome.
    THE GROUND IS NOT CALM IN THREE CASES, and the third is new:
      1. CONTENT SCROLLS BENEATH IT — the conversation route. Already
         ratified as recession-requires-nothing-scrolls-beneath.
      2. THE SURFACE OVERLAPS SCROLLING CONTENT BY DEFINITION — the mobile
         tab bar, which keeps material-chrome for this reason.
      3. A DECORATIVE LAYER SITS UNDER IT. FOUND LIVE 2026-08-29 on the
         signed-out home, MEASURED ON THE RUNNING APP: the announcement bar
         at 2.69:1 light and 2.08:1 dark, the search placeholder at 2.05 and
         1.87, the wordmark at 3.83 inverted. Chrome-scale text failing in
         both schemes on the first page every logged-out visitor sees.
    THE CURTAIN IS NOT THE DEFECT AND MUST NOT BE DIMMED TO FIX THIS. It is
    two aria-hidden, pointer-events-none, blur-2xl glows behind the hero,
    deliberately authored, and the owner's judgement is that they are the
    best thing on the page. THEY ARE A HERO TREATMENT, CORRECTLY BUILT. What
    is wrong is that they bleed UPWARD — offset -top-40 and -top-12, spread
    further by a 40px blur — under a header that has no ground.
    SO: CHROME OVER A DECORATIVE LAYER KEEPS A MATERIAL. The marketing header
    is not receded. This is the same sentence as the other two cases with a
    different noun in it, which is why all three now live under one rule.
    AND IT GIVES material-chrome A SECOND, PRINCIPLED CONSUMER. It was down
    to the tab bar alone and reading like an orphan; it is not leftover, it
    is the material for chrome that cannot claim a calm ground.
    NEEDS A MEASUREMENT BEFORE IT SHIPS: the tab bar's 35%/45% were set for
    legibility over CONTENT. A header over a bright glow is closer to the
    original desktop case — immunity to what is beneath — and may want a
    higher fill. Measure this surface rather than inheriting the tab bar's
    number, which is the mistake this file made when it inherited the desktop
    90% for the tab bar.
  recession-requires-nothing-scrolls-beneath: >-
    RATIFIED 2026-08-28, from a live collision on the conversation route:
    body text scrolling UNDER the receded navbar and rendering THROUGH the
    page title. Not a contrast failure — TEXT ON TEXT.
    THE RULE WAS ALREADY IMPLICIT AND ONLY ONE OF ITS MEMBERS WAS NAMED. The
    recession ruling kept material-chrome for the mobile tab bar on the
    grounds that it is "the one chrome that OVERLAPS SCROLLING CONTENT". That
    criterion is right and it is general; what was wrong is "the one". The
    conversation title bar is its second member, and nobody enumerated the
    set.
    SO: RECEDED CHROME REQUIRES THAT NOTHING SCROLLS BENEATH IT. Recession
    puts chrome on the aurora. If content passes under it, chrome is not on
    the aurora — it is on content, which is a different ground and the one
    that needs a material. CHROME THAT MUST OVERLAP SCROLLING CONTENT KEEPS
    A MATERIAL, and is therefore not receded; that is an exception to be
    stated per surface, not a bug to be patched.
    THE FIX IS STRUCTURAL, NOT COSMETIC. Give the scroll region its own
    container beginning below the chrome. This file already knows that
    pattern exists — components.navbar records that app routes "scroll inside
    an inner container", which is why the old scroll-driven variant never
    advanced past blur(0). The conversation route scrolls the DOCUMENT, which
    is why it collides.
    AND A HAIRLINE DOES NOT FIX IT. A hairline is a BOUNDARY; the failure is
    TRANSPARENCY. Drawing a line between the nav and the title leaves the
    body text still passing through the title's glyphs. Recorded because it
    is the remedy that sounds like a design answer and is not one.
    IF A ROUTE RESTORES MATERIAL AS AN INTERIM, it takes a dated Known
    Divergence naming the route and the condition for removing it — not a
    comment. "Temporarily" has a record in this system: the hexp aliases and
    the 75% chrome value each outlived their migration.
  nav-labels-are-not-chrome: >-
    RATIFIED 2026-08-28. Every navigation label in the product shipped in
    TRACKED UPPERCASE, and it is wrong. NAV LABELS TAKE role-body — sentence
    case, sans, no tracking — in the sidebar and the tab bar alike.
    HOW IT HAPPENED, because the category error is the reusable part:
    "THE NAVBAR IS CHROME" IS A CLAIM ABOUT A SURFACE, AND IT WAS READ AS A
    CLAIM ABOUT ITS CONTENT. Chrome-the-material and chrome-the-type-register
    are different things. The tab bar's typography was specified as chrome
    and the SIDEBAR COPIED IT BY ANALOGY — there is no sidebar entry in this
    file at all — so a specified value for one component became an unexamined
    default for the navigation of the whole product.
    THREE INDEPENDENT REASONS, and the second is not a matter of taste:
      (1) A NAV LABEL IS A DESTINATION NAME, NOT A FIELD LABEL. "SELECT
          JURISDICTION" labels a control; "Dashboard" IS the place. The
          chrome register names things about the interface; navigation names
          places in it.
      (2) MEASURED, IT DOES NOT FIT. In the 240px rail the label slot is
          161px. "CONVERSATIONS" at chrome caps sets 153.1px — 95% OF ITS
          SLOT — and the component carries `truncate`, so the system was
          already compensating for the fit by CLIPPING rather than by
          changing register. That is widthDiscipline-measured exactly: a
          small label in a fixed narrow plate cannot be chrome unless the
          plate widens, and a rail cannot widen. At role-body the same label
          is 100.8px, 63% of the slot.
      (3) NAVIGATION IS SCANNED, NOT READ. Caps removes the ascender and
          descender pattern that makes a repeatedly-scanned list fast to
          recognise. This is the most-repeated text in the product, and
          sans-chrome's own note says the register is for institutional
          labels used SPARINGLY.
    AND IT SETTLES THE TWO-IDENTITY PROBLEM IN THE RIGHT DIRECTION. The
    recession ruling established that the tab bar and the navbar are one
    navigation at two widths and take the same treatment. They now do.
    NO FIT RISK IN THE CHANGE: sentence case is narrower than tracked caps at
    every label in the set, so every measurement that passed before passes by
    more.
    THE WORDMARK IS NOT AFFECTED. It is a designation, it is one per page,
    and it stays in the chrome family — see the open question on whether it is
    chrome or ceremonial, which this does not answer.
  tabbar:
    # Specified 2026-08-02 against components/global/TabBar.tsx and
    # Sidebar/nav-items.ts, measured at 390pt. Audit §3.7 asked for heights,
    # safe-area, active state and label treatment; only the last two existed.
    # Working file: explorations/The Tab Bar at 390.html
    description: Mobile-only bottom navigation
    background: "material-chrome"
    position: "fixed inset-x-0 bottom-0"
    visibility: "< sm breakpoint only; signed-in users only"
    activeColor: "--text-nav-active (color.text.nav-active) — the Midnight Indigo trail. The sidebar's active row takes the same token."
    activeTreatment: "Phosphor icon switches regular → fill, plus the active colour on icon and label. No motion: chrome is still."
    labelTypography: >-
      CHANGED 2026-08-28. Was "sans-chrome 12px uppercase tracking-wider". NAV
      LABELS ARE NOT THE CHROME REGISTER — see components.nav-labels-are-not-chrome.
      They take role-body, sentence case, no tracking. The 12px floor still
      applies and is no longer the binding constraint, because sentence case
      is narrower than tracked caps at every label in the set.
    labelFit: >-
      MEASURED at role-body. At 390pt the five slots are 74.8px each. The
      widest short label ("Races") measures 47.4px — 63% of its slot. What
      makes the row fit is `shortLabel` (below), not the type size.
    items: >-
      A CURATED FIVE, not the whole nav: Home · Asks · Races · Bills ·
      Conversations, in that order. The rest of the sidebar (its second group,
      components.sidebar.groups) lives in the account menu on mobile. Both
      navs compose from ONE list (`Sidebar/nav-items.ts`) so they cannot
      drift — keep that.
    shortLabel-required: >-
      Every tab bar item MUST define `shortLabel` (Home, Asks, Races, Bills,
      Chat). It is the single design decision that makes the 12px floor fit,
      and it was undocumented until 2026-08-02. Org-mode rows fall back to
      `item.label`, which is not written for a 75px slot — one long org name
      breaks the row. Require the short label there too.
    safeArea:
      rule: "padding-bottom: max(8px, env(safe-area-inset-bottom)). The spacer that reserves room for the fixed bar grows to match."
      why: >-
        Not handled at all as of e3d5242e. On any device with a home
        indicator the labels overlap the system gesture area by about 6px —
        the bottom of our tap target is the OS's, not ours.
    touchTarget:
      rule: "Each tab is an explicit 44×44 minimum. The gaps between tabs belong to their neighbouring targets, not to nothing."
      why: >-
        The tab is a bare link around a 40px icon span and a label, so the
        target is whatever the content happens to measure. Measured at
        role-body: Home 45.3, Asks 36.6, Races 47.4, Bills 31.1, Chat 35.7 —
        three of five under 44px wide, which is why the minimum has to be
        declared rather than inherited from type size. See `a11y.targetSize`.
    hidden-on:
      routes: ["/conversation/*", "/action/*"]
      rule: >-
        COMPOSING SURFACES SURRENDER THE CHROME. The dialogue and the Writing
        Desk are full-screen on mobile. This is the phone's version of a rule
        the system already holds — if the user reads or writes for more than
        thirty seconds they need paper beneath the text — and on a 390pt
        screen they also need the chrome out of the way. Production decided
        this; the spec is adopting it.
    signed-out: "No tab bar. It renders nothing until Clerk resolves; the spacer prevents the late arrival from shifting layout."
  sidebar:
    description: Desktop navigation rail, signed-in, from the md breakpoint up
    groups: >-
      RATIFIED 2026-11-04, decided by Jason 2026-10-22 from preview/nav-spine.html
      (the shipped nine rows; the tab bar's five plus the rest; an
      activity-clustered four), each collapsed and expanded beside a home
      column, both schemes, 1440 and 390. THE SIDEBAR'S FIRST GROUP IS THE TAB
      BAR'S ITEMS IN THE TAB BAR'S ORDER — Home, Asks, Races, Bills,
      Conversations — so a person who learned one nav has learned the other.
      THE SECOND GROUP IS WHAT THE TAB BAR LEAVES OUT: Notifications,
      Following, Officeholders, Letters. On mobile the second group is the
      account menu's. The activity-clustered four lost because it needs a
      Research landing that does not exist and would have changed the tab bar
      to match.
    labels: >-
      One name per destination, in both navs: Home (not Dashboard), Races
      (not Elections), Following (not Tracked), Letters (not Actions —
      "Actions" was ambiguous and sat too near "Asks", and delivery is wired
      to that page). A rename covers the nav label, its shortLabel and the
      page's title; a route and a form's own heading keep their names.
    glyphs: >-
      An inactive row's glyph takes --text-secondary. In the collapsed rail
      the glyph is the row's only visible label, so it is not decorative ink
      and the tertiary rung cannot hold it (color.aurora.tertiary-rung). The active
      row takes --text-nav-active, as the tab bar does.
    edge: "No rail edge — components.navbar's recession binds the rail's boundary with the page."
    known-gaps: >-
      Between the sm and md breakpoints neither the tab bar nor the rail
      renders, so destinations sit behind the account menu at that width.
      Open: which nav owns it. The inset of rules inside the rail, and
      whether its group divider is chrome, are open in RATIFY.md.
    known-divergence: >-
      Production ships `text-[10px]` labels and no safe-area inset. Spec
      ahead on both — the code migrates. 10px was never a constraint anyone
      met; it is a default nobody revisited, and audit §3.4 had already
      raised the floor with no chrome exception.
  card:
    description: Standard content card surface
    background: "material-regular"
    rounded: "0.5rem"
    padding: "--card-pad — see padding-steps-with-the-card"
    padding-steps-with-the-card: >-
      RATIFIED 2026-10-17, decided by Jason from the home asks row at 390,
      640 and 1440, both schemes, with padding stepped, at --space-4
      throughout and at --space-5 throughout. A CARD'S PADDING IS ONE TOKEN,
      --card-pad, which the card and its docked foot (your-band) both read —
      the foot's negative margins hand-copied both values before. It is
      --space-4, and --space-5 once THE CARD ITSELF is at least 24rem wide: a
      container measurement on the card, not a viewport breakpoint, because
      at a viewport step a two-up row at 640 gave its narrowest cards the
      widest padding. A phone's card keeps the title width; a wide card gets
      the room that matches the gap between cards.
    foot-docks-in-a-row: >-
      RATIFIED 2026-10-16, decided by Jason. When cards share a row, each
      card is a column and its FOOT docks to the bottom: the count, one line
      of report beneath it, and the card's act. The content above takes the
      slack, so counts, report lines and acts line up across the row. EVERY
      CARD IN THE ROW CARRIES THE REPORT LINE, or the counts sit at two
      heights: an ask the viewer recruits for reports their link ("Your
      link · 12 co-signed · 48 opened", an unopened link as "Your link · not
      opened yet"), and an ask they can co-sign reports its momentum ("38
      this week · last 2 hours ago"). The report line is role-metadata-sans,
      its count in green ink (color.action.fill-rule: a report). ITS LEAD
      AND ITS COUNT ARE --sans-semibold (ratified 2026-10-17, decided by
      Jason against the role's weight throughout and a semibold lead
      alone): "Your link" in primary ink and "12 co-signed" in --ink-success
      both semibold, the rest of the line at the role's weight. The lead
      starts the viewer's part of the card and the count is the number they
      came for; at the role's weight a discover card's "38 this week" sank
      into its line. A
      single-column feed is unaffected. Rendered as "Amendment · Ask cards —
      organizing states" (Paper) and in the ratification render.
    eyebrow-declares-its-height: >-
      RATIFIED 2026-10-17, decided by Jason from the home asks row, both
      schemes, 390 and 1440. A card's eyebrow row (the designation, and the
      viewer's status at its right: "You co-signed", "You started this")
      DECLARES ITS HEIGHT as the line box of its role-metadata-sans status,
      whether or not the status is present. A discover card has no status,
      so its row was only role-designation's line box, and its designation
      and title sat higher than the recruit cards' beside it. With the
      height declared, designations and titles align across a row, as
      foot-docks-in-a-row aligns the foot.
    your-band: >-
      RATIFIED 2026-10-16, decided by Jason from a render of three shades
      against a recessed well, a hairline alone, a heavier material and an
      indigo edge, in both schemes. THE FOOT SITS UNDER A --border-subtle
      HAIRLINE THAT RUNS THE CARD'S FULL WIDTH, on every card in a row. On a
      card the viewer is recruiting for, the part below the hairline — the
      link line and Share — is a FULL-BLEED BAND in --wash-yours, reaching
      the card's side and bottom edges; its inner padding is the card's own.
      The part above the hairline is what every viewer sees, and it is
      identical to a discover card's. A discover card keeps the hairline and
      no wash, so lines and acts still align across the row.
      THE WASH IS NEUTRAL AND IT IS NOT A STATUS TINT: color.action's
      tint-is-not-a-plate governs coloured tints, and this one carries no
      hue. NOT A BOX IN A BOX: an inset well inside the card was rendered and
      rejected. NOT INDIGO: Midnight Indigo as a mark measures near 1.2:1 on
      the dark ground (primary.plate-not-mark), so "yours" is carried by
      position, the band and the "Your link" label, not by hue.
    next-goal-rides-the-link-line: >-
      RATIFIED 2026-10-16, decided by Jason. While an ask is short of the
      listing threshold, its next goal is a clause at the end of the "Your
      link" line, never a line of its own: "Your link · not opened yet · 13
      more to list". A second line in the band raised that card's hairline
      and count above its neighbours'. THE LINE NEVER WRAPS; when it would,
      the "opened" clause gives way first, then the goal, and the co-signed
      count never does. Measured in role-metadata-sans at a 390 card's 326px:
      "Your link · not opened yet · 13 more to list" is 280px; with "12
      co-signed · 48 opened" it is 352px, so "opened" yields.
      KNOWN DIVERGENCE, SPEC AHEAD: production ships the link line without
      the goal clause. Deferred by Jason; voyager adds it when the next-goal
      work is scheduled.
    material-outranks-the-register: >-
      STATED 2026-09-03, from the forms specimens, because it fell out of
      building one and nobody had written it down. A CARD IN A LIVE ROOM IS
      material-regular, NOT registers.live's material-thin. A COMPONENT THAT
      DECLARES ITS OWN MATERIAL OUTRANKS THE REGISTER DEFAULT; a register's
      material is the default for surfaces that declare none.
      THE OUTCOME AGREES WITH THE PRECEDENCE, which is why this is recorded
      rather than argued: a form is where the tiers stack deepest, and
      material-thin under a column of field recesses does not hold its text
      off the aurora behind it. See color.ink-needs-an-opaque-ground.
    never-holds-a-card: >-
      RATIFIED 2026-12-09, decided by Jason 2026-11-11 on the Settings plan
      card, whose upgrade band nested two plan-option cards. A CARD NEVER
      HOLDS A CARD. Options inside a card are columns divided by a
      --border-subtle hairline, and they stack at phone width. This is the
      general rule behind two local rejections: card.your-band's inset well
      and components.table's header band.
  card-empty:
    description: >-
      Content that did not arrive — zero results, a failed load, a list
      nobody has added to. A quiet material panel, not a slot.
    background: "material-ultrathin"
    rounded: "0.5rem"
    padding: "32px"
    textAlign: "center"
    color: "secondary text — the label is read; tertiary is decorative only (color.aurora.tertiary-rung)"
    typography: >-
      RATIFIED 2026-10-11, decided by Jason. A role-ui-heading title over a
      role-body message, the title in --text-primary and the message in
      secondary text. A lone role-caption line under the icon reads as a
      blank box with a footnote; the title says what did not arrive and the
      message says what, if anything, happens next.
    two-components-not-one: >-
      RATIFIED 2026-09-14, decided by Jason. card-empty named two things. The
      spec drew a dashed placeholder; the consumer shipped a material panel
      under the same name at four call sites; nine more hand-rolled dashed
      borders in two strengths, and the dashed token was referenced by
      nothing. BOTH TREATMENTS WERE OWNER DECISIONS, made on different
      surfaces for different reasons, and neither was wrong — they answer
      different states. A FAILED LOAD SHIPPED IN BOTH, which is what made the
      single name untenable.
      SO: card-empty is CONTENT THAT DID NOT ARRIVE — the system looked and
      there is nothing, or it could not look. card-placeholder is A SLOT
      WAITING ON SOMEONE'S INPUT — an org with no asks yet, a list its owner
      fills. The test is who acts next: if nobody can, it is card-empty; if
      someone can fill it, it is a placeholder, and the dashed edge is the
      outline of the thing that goes there.
  card-placeholder:
    description: >-
      A slot waiting on someone's input. Dashed, unfilled — the outline of
      what goes there. See card-empty.two-components-not-one.
    background: "transparent"
    border: "borders.dashed-empty (--border-dashed-empty)"
    rounded: "0.5rem"
    padding: "32px; 16px inside a dense list"
    textAlign: "center"
    typography: >-
      RATIFIED 2026-10-12. The card-empty pair: a role-ui-heading title
      naming the empty slot over a role-body message in secondary ink saying
      who fills it and how. A lone caption in a dashed box reads as a blank
      box with a footnote.
    recessed: >-
      RATIFIED 2026-11-04, decided by Jason. A placeholder is the outline of
      what is not there yet, so it sits behind the content around it: its
      title is in --text-secondary, like its message. card-empty keeps its
      title in --text-primary; it usually stands alone, with nothing to
      recede behind.
    the-container-names-the-state: >-
      RATIFIED 2026-11-04, decided by Jason. When the container already
      names the state the slot waits on, the placeholder drops its title and
      keeps only the role-body message saying who fills it. On an ask's card
      the progress-ribbon reads "Answered · Waiting on 2", so a "No answer
      yet" title says the same thing a second time, three rows lower.
      Otherwise the title stays: a lone line with nothing around it naming
      what is missing still reads as a blank box with a footnote.
    unreached-stages-show-the-slot: >-
      RATIFIED 2026-11-04, decided by Jason. An unreached stage that someone
      can fill renders as a card-placeholder on marketing surfaces too, not
      only as an unreached ribbon segment. Hiding it leaves the last reached
      stage as the end of the journey; delivery opens the push, it does not
      finish it. Evidence: preview/home-record-band.html, ?v=a.
  modal:
    description: Popover and dropdown surface
    background: "linear-gradient from rgb(255 255 255 / 25%) to rgb(255 255 255 / 40%)"
    rounded: "0.75rem"
    padding: "4px"
    shadow: "floating"
    backdropFilter: "blur(8px)"
  modal-backdrop:
    background: "rgb(232 232 237 / 40%)"
    backgroundDark: "rgb(0 0 0 / 40%)"
    backdropFilter: "blur(20px)"
  input:
    description: >-
      Text field — a quiet recess on a translucent plate. The fill is
      intentionally faint (5% / 6%); the inset shadow and 1px inset ring
      do most of the recess work. Going heavier on the bg makes the
      input read as a dark slab on light card surfaces.
    background: "rgb(0 0 0 / 5%)"
    backgroundDark: "rgb(255 255 255 / 6%)"
    rounded: "radii.md — a field is a control (radii.a-field-is-a-control)"
    padding: "8px"
    shadow: "inset 0 2px 4px 0 rgb(0 0 0 / 0.05)"
    ring: "inset 1px solid rgb(0 0 0 / 10%)"
    focusRing: "2px --color-functional at 80%, inset — see a11y.focusRing"
    placeholder: "tertiary text"
    touchTarget:
      rule: "min-height: 44px, declared. See a11y.targetSize."
      why: >-
        8px padding on 16px text at 1.5 is 40px — the same 4px shortfall as
        the buttons, from the same arithmetic. A text field is a touch target
        before it is anything else: it is what a thumb aims at to start
        writing to a legislator, and a miss puts the caret nowhere.
      note: >-
        The recess is unaffected. The extra height goes to the field box, not
        the inset shadow or the 1px ring, so the "quiet recess" reading holds.
    states: >-
      RATIFIED 2026-10-12 (v2026.10.12.3), from preview/form-fields.html,
      which measures each one.
    invalid: >-
      A 2px inset ring and the message beneath, both in the danger pair:
      --color-danger on light, --color-danger-soft under inversion
      (color.ink-switch-is-palette-wide). The message is role-caption in that
      ink and says what to type, not that something is wrong. One red across
      both schemes fails as a ring on the dark card. THE ERROR STAYS AT THE
      CAPTION RUNG, a rung below the hint it replaces (RATIFIED 2026-10-16,
      decided by Jason from a render of role-caption against
      role-metadata-sans in both schemes). In the render the 2px ring and
      the danger ink mark the field at either size.
    hint: >-
      role-metadata-sans beneath the field, never the field's name
      (input-label.placeholder-is-not-the-name). A field shows its hint or
      its error, not both. RATIFIED 2026-10-16: a form is apparatus, so its
      ink is sans (typography.notes.a-heading-belongs-to-whoever-it-works-for,
      "apparatus ink is sans"). The serif hint sat
      between a sans label and a sans error.
    textarea: "min-height 6rem, vertical resize only; the 44px target holds."
    consent: >-
      A checkbox and a sentence, and THE WHOLE ROW IS THE TARGET, at least
      44px tall. The sentence is role-metadata-sans, the same rule as the
      hint, and says what consenting does.
  input-label:
    typography: >-
      role-field-label, sentence case, above its field. A qualifier beside
      it ("· Required") is role-metadata-sans. RATIFIED 2026-10-16: in
      role-caption the label was the smallest and faintest text in the form,
      under the placeholder of the field it names. Form labels are not a
      chrome-caps site (typography.chrome-sites-are-closed). NAME THE ROLE;
      DO NOT RESTATE IT — a longhand copy of a role drifts from it one
      property at a time.
    mandatory: >-
      RATIFIED 2026-09-03 from preview/form-fields.html, which renders both
      readings side by side. A FIELD A USER TYPES IDENTITY INTO CARRIES A
      LABEL. The shipped sign-up form was placeholder-only — First name,
      Last name, Phone number — and NOBODY CHOSE THAT: profilesClerk maps
      nineteen --clerk-* custom properties and not one of them is a label,
      so the variable surface could not express a label and none was
      supplied. An unowned default, and it resolves in the DOM we own rather
      than in the variable mapping.
    placeholder-is-not-the-name: >-
      A PLACEHOLDER IS AN EXAMPLE OF THE VALUE, NEVER THE NAME OF THE FIELD.
      Two costs, and the second does not show in a screenshot. First, the
      name of the field is set in the 38% rung, which
      color.aurora.tertiary-rung already calls decorative only and names
      placeholders as what it is for; measured on the field recess over the
      brightest lobe it is 2.63:1 light and 3.53:1 dark. Second, THE NAME
      DISAPPEARS THE MOMENT THE FIELD IS FILLED, so the only way back to it
      is to clear what you typed.
      If the label row is genuinely unaffordable at 390pt, that is a layout
      decision with a floating-label answer — not a reason to delete the name.
  # RATIFIED 2026-09-03. The control had no entry, no token and no rule of any
  # kind while sitting on the first screen of sign-up, so every call site
  # improvised its geometry, elevation, label register and motion — trap 2, on
  # the highest-traffic form in the product. Specimen: preview/segmented.html,
  # both schemes, two and three segments, with the separation table that is the
  # actual argument. Assembled in context: preview/forms.html.
  segmented-control:
    description: >-
      Two to four mutually exclusive options, inline in a form. Past four
      it is a select. IT IS components.tabbar AT INLINE SCALE — not
      components.toggle, which is unlabelled and reads its state from
      position rather than from a label.
    four-is-the-cap: >-
      RATIFIED 2026-11-04, decided by Jason 2026-11-03 on the /data hero's
      install picker (Claude, ChatGPT, Cursor, VS Code), which swaps the
      config and steps below it: keep the segmented control at four. A
      select would hide three of the four, and showing every client at once
      is the point of the block. Four is the most that fits at 390: each
      segment there is 84.5px and the longest label clears it by about 9px
      a side. A fifth option goes elsewhere (for the picker, a setup-guide
      link), never into a fifth segment. The picker is a sanctioned site;
      whether a page-level view switch in general takes the recessed track
      is open.
    track: >-
      components.input's recess, one control wide: the same background,
      inset shadow and 1px inset ring. The control then reads as PART OF THE
      FORM rather than as chrome laid over it.
    rounded: "track radii.md, segments radii.sm — see radii.full-is-for-unlabelled"
    geometry: >-
      Each segment declares min-height 44px per a11y.targetSize; the track's
      4px gutter then makes the track 52px. THE TRACK HEIGHT IS A
      CONSEQUENCE, NOT A CHOSEN NUMBER. Stated so a future dense variant has
      to argue with the arithmetic instead of discovering it, which is the
      same reason components.card-select records its own.
    gutter-is-4px: >-
      CORRECTED 2026-09-03 at v2026.09.03.7, from the owner's eye on a
      rendered control: at the 2px this shipped with, THE CHIP IS TOO TIGHT
      IN THE TRACK. The 2px was never chosen either — it was inherited from
      the first specimen and ratified along with everything else around it.
      IT READS TIGHTER THAN ITS NUMBER, which is why it survived a review
      that was looking at radii: the chip carries a 1px inset ring of its
      own, so half the visible gutter is spent before the gap begins. At a
      44px chip a 2px gutter is under 5% of the chip's height.
      AND 4px IS THE VALUE THAT FIXES THE RADII AT THE SAME TIME, which is
      the tell that it is right rather than merely looser. A radii.sm chip
      plus a 4px gutter is EXACTLY a radii.md track — concentric, both
      values on the scale, and the same md/sm pair v2026.09.03.4 already
      ratified. The shipped artifact had drifted to a 4px track with a 2px
      chip, and 2px is not on the radius scale at all; one change lands the
      gutter and returns both radii to named steps.
      RENDERED at 2 / 3 / 4px, both schemes, on the warm dark values as well
      as the light ones. 3px loosens the gutter and puts the track at a 7px
      radius, which is on no scale and buys nothing the 4px does not.
    labels: >-
      SENTENCE CASE AT BODY REGISTER, NOT CHROME CAPS. The taxonomy already
      decided this and nobody had applied it here:
      typography.uppercase-has-two-homes gives the chrome register to "A
      FIELD LABEL NAMING APPARATUS", and a segment label is neither a field
      label nor a designation — IT IS THE VALUE THE PERSON IS CHOOSING.
      THE RENDER IS THE ARGUMENT, and it is why this was not settled from
      the prose. In preview/forms.html at chrome caps the word EMAIL appears
      TWICE in one column, roughly 120px apart, in the identical register:
      once as the option the user picked, once as the name of the field
      below it. Nothing in the type tells a value from a name. Rendered in
      sentence case the two registers do different jobs again — pick a
      value, then fill named fields — and the form reads as a hierarchy
      instead of as one texture.
    selected: >-
      Ink plus a non-colour channel, per components.selection-is-ink:
      --text-primary at semibold against --text-secondary at normal weight,
      confirmed by the raised plate. NO BORDER.
    selected-dark: >-
      RATIFIED 2026-11-04, decided by Jason 2026-10-29 on /pricing in dark
      ("what is happening here with this switch, it looks wrong") from
      preview/segmented-dark-plate.html, four plates on the dark aurora:
      "glass is the one." IN DARK THE SELECTED PLATE IS WHITE-WASH GLASS —
      material-ultrathin's light construction (a 10% white wash under its
      blur), one --border-subtle ring (materials.one-ring), and NO DROP
      SHADOW. Light keeps the raised plate and --shadow-raised.
      WHY EACH ALTERNATIVE LOST: the canvas-hue mix the specimen shipped was
      darker than the 6% white track, so the selection read as a recess. An
      opaque lift toward white read as a grey slab on the aurora ("muddy"),
      because an opaque fill cannot take the hue behind it. The dark
      canvas-hue material tiers darken the plate and bring the recess back.
      And dark --shadow-raised darkens the gutter under the plate and lights
      the one above, so a plate measured 4px from top and bottom looked
      lower in its track.
      SCOPE: this is the segmented control's selected plate, not a sixth dark
      material tier; dark materials still take the canvas hue
      (materials.dark-glass-takes-the-canvas-hue). Selection stays ink plus
      weight, which meets components.selection-is-ink.
      IT HOLDS ON A CARD (measured 2026-11-04). The ruling was made on the
      bare aurora, where position confounds the comparison
      (color.ink-ground-is-a-placement); in product the control sits on a
      material-regular card. Painted at 1440 on a card, the plate reads
      1.41–1.53 against its track and lighter than it, so it does not
      recess there either.
    no-border-amended: >-
      AMENDED 2026-09-03 at v2026.09.03.6, same day it was ratified. THE
      SELECTED SEGMENT TAKES NO BORDER. v2026.09.03.4 specified
      "--text-primary at semibold inside a 2px border", inverting to neutral
      in dark. Jason rejected it twice on the rendered control — "it's still
      heavy" — and the implementation session declined to reinstate it on the
      strength of a spec file, which was the right call.
      IT IS ALSO WRONG ON THE MERITS, AND THE CAUSE IS MINE: I RATIFIED TWO
      ENTRIES IN SEQUENCE WITHOUT CHECKING THEM AGAINST EACH OTHER. At .4 the
      focus ring was outset at +4px, so a 2px inset selected border shared no
      geometry with it. At .5 a11y.focusRing.inside-beats-raised moved the
      segment's focus ring INSIDE, to -2px. That leaves TWO 2px RINGS, 2px
      APART, ON A 44px CONTROL — rendered, they stack into a single doubled
      bezel and neither reads as its own signal. The .5 change made the .4
      border untenable and I did not go back and look.
      AND THE BORDER WAS IMPORTED, NOT DERIVED. It came from
      components.card-select.borderSelected via "card-select at inline
      scale". A TILE'S ONLY CHANNEL IS NOT AUTOMATICALLY AN INLINE CONTROL'S
      CHANNEL: card-select has no track and no plate, so its border is the
      whole structural signal it has. A segmented control already carries
      both. The border was a fourth channel on a control that needed two, and
      components.selection-is-ink is satisfied without it — ink plus weight
      is precisely "ink plus a non-colour channel".
      THE GENERAL LESSON, because this will recur: WHEN A RATIFICATION MOVES
      A SHARED GEOMETRY, RE-RENDER EVERY ENTRY THAT LANDED ON IT IN THE SAME
      PASS. A sequence of individually-correct decisions is not a correct
      pair.
      THE UNSELECTED LABEL STAYS AT --text-secondary. Stepping it back to
      --text-tertiary buys a wider state difference and puts a TAPPABLE
      CONTROL at 2.63:1 light and 3.53:1 dark — the rung
      color.aurora.tertiary-rung calls decorative only. The unselected option
      is not dimmed; it is simply not selected.
      THE BORDER INVERTS TO NEUTRAL. Light takes --color-primary; dark cannot
      — color.primary.plate-not-mark measures primary as a mark at 1.03:1 on
      the dark ground — so under inversion it resolves to --text-primary.
    motion: >-
      A BACKGROUND CROSS-FADE AND NOTHING ELSE. A plate that translates is
      components.toggle's signal, and the two controls must not read alike.
      This is the user's own committed state being drawn, so it is permitted
      and it is NOT on the motion budget — see
      motion.rules.committed-state-is-not-motion.
  section-rail:
    description: >-
      RATIFIED 2026-12-09, decided by Jason 2026-11-11 on the Settings
      boards. The in-page list of a long page's sections (Settings). At
      desktop it is a vertical rail of links beside the content; at narrow
      width THE SAME LINKS become one horizontal row that scrolls sideways.
      It is neither components.tabbar (app navigation) nor
      components.segmented-control (which caps at four and holds a state).
    scroll-cue: >-
      THE ROW SIGNALS THAT IT SCROLLS BY CUTTING ITS LAST VISIBLE LINK AT
      THE CONTAINER EDGE. No fade, no arrow.
    active: >-
      The current section is ink plus weight (--text-primary at
      --sans-semibold), with no fill and no underline plate, at both
      widths — selection-is-ink.
    target: "Each link clears a11y.targetSize by its own height, never by padding the row apart."
  toggle:
    track-off: "rgb(0 0 0 / 5%) / rgb(255 255 255 / 5%)"
    track-on:  "material-ultrathin"
    thumb:     "rgb(0 0 0 / 87%) / rgb(255 255 255 / 87%)"
    size: "44px × 24px track, 16px thumb"
    rounded: "full"
    touchTarget:
      rule: >-
        44×44 minimum, achieved by EXPANDING THE TARGET, not the track: the
        control keeps its 44×24 appearance and carries a transparent
        44×44 hit area centred on it. See a11y.targetSize.
      why: >-
        The toggle is a control and takes a control's size; its track alone
        is 24px tall. The 44 in `size` is the track's WIDTH, not its target.
        The hit area grows into the row's own space, never the row.
      do-not: >-
        Do not grow the track to 44px tall. A toggle that tall stops reading
        as a switch and starts reading as a plate, and the thumb geometry
        (16px in a 24px track) is what makes the state legible.
    motion: >-
      Thumb slides via `transition-transform duration-200`. Press
      feedback comes from `active:opacity-80` on the track, never a
      thumb scale — `scale()` on the press state caused compositing-
      layer jank and contradicted the system's no-transform-transitions
      rule (motion.rules).
      HOISTED 2026-08-28: the slide is not an exception this entry was
      keeping to itself — it is motion.rules.committed-state-is-not-motion,
      which now states the principle in the general case. It is recorded
      here because THIS ENTRY WAS THE ONLY PLACE THE PRINCIPLE EXISTED, and
      a session applying motion.rules literally removed the slide without
      ever reading this line.
  separator:
    height: "1px"
    background: "rgb(0 0 0 / 10%) / rgb(255 255 255 / 10%)"
    margin: "4px 0"
  link:
    color: "inherit (primary text)"
    decoration: "underline"
    decorationColor: "rgb(0 0 0 / 38%)"
    decorationOffset: "4px"
    hoverDecorationColor: "rgb(0 0 0 / 87%)"
    transition: "color 200ms"
  breadcrumb:
    typography: "role-caption, sentence case, no tracking (typography.chrome-sites-are-closed)."
    weightHierarchy: >-
      Ancestors take weight 400; the current page takes 600. One weight
      across every crumb destroys the only signal that says which one you
      are on. A
      breadcrumb is a trail with a position on it — if every crumb weighs the
      same it is a list of links, not a trail.
    separator: "Phosphor CaretRightIcon, size 12px, tertiary text"
    activeColor: "primary text semibold"
    touchTarget:
      rule: >-
        Each crumb is a text link whose hit area is expanded to the 24px
        floor around the caption rather than inflating it. Vertical padding
        may be as little as the layout needs; the hit area is declared. See
        a11y.targetSize.text-links.
      why: >-
        At 12px with line-height 1 and no declared padding the target is
        ~12px tall — half the floor, the worst in the system, and on a
        surface where the crumb is often the only way back up a bill's
        hierarchy. This is the case the enforcement clause was written for:
        the type size is correct and the target is not, and they are not the
        same number.
      horizontal: >-
        The separator caret is NOT a target and takes no hit area — it is
        decoration between two of them. Adjacent crumbs' targets must not
        overlap; if a crumb's label is narrower than the space its target
        wants, the target stops at the caret.
  selection-is-ink: >-
    RATIFIED 2026-09-03, from preview/segmented.html and the AMD-2002 defect
    that prompted it. SELECTION IS CARRIED BY INK PLUS A NON-COLOUR CHANNEL.
    A MATERIAL STEP CONFIRMS SELECTION AND NEVER CARRIES IT — and therefore
    takes no non-text floor of its own, because it is not the thing being
    read.
    THE MEASUREMENT THAT SETTLES IT, composited by construction from the base
    canvas through the brightest aurora lobe, components.card and the field
    recess, position named per color.ink-ground-is-a-placement: NO MATERIAL
    TIER REACHES 1.15:1 against the track it sits in, in either scheme —
    ultrathin 1.01/1.01, thin 1.07/1.08, regular 1.13/1.12, opaque canvas
    1.05/1.06. Against the 3:1 a non-text signal owes, the material channel
    is not close, and no choice of tier makes it close.
    AND UNDER INVERSION IT RUNS BACKWARDS. Every dark tier composites
    darker than the band beneath it — first as a black overlay, and since
    v2026.09.14.10 as the canvas's own hue, which is darker than the lit
    aurora it sits on — so a RAISED plate paints DARKER than the trough
    around it. Re-checked on the canvas-hue tiers: still darker. A
    control leaning on the tier alone reverses its meaning between schemes,
    which is exactly how AMD-2002 shipped a selected chip that read as the
    unselected one.
    THE SYSTEM ALREADY SAID THIS THREE TIMES, AND NEVER WITH A PLATE:
    components.tabbar.activeTreatment is the active colour on icon and label
    plus Phosphor regular→fill; components.card-select carries selection on
    borderSelected, while its backgroundSelected is a TINT and
    color.action.tint-is-not-a-plate says a tint carries nothing at any
    alpha; components.toggle carries state on thumb POSITION over a
    separation smaller than any measured here. THIS ENTRY EXISTS BECAUSE THE
    PRINCIPLE LIVED ONLY INSIDE THOSE THREE COMPONENTS and a fourth control
    had to rediscover it from a bug report.
    THE NON-COLOUR CHANNEL IS LOAD-BEARING, NOT BELT-AND-BRACES. Under
    prefers-contrast: more the selected/unselected ink gap COLLAPSES from
    2.60:1 to 1.46:1 in light and 2.18:1 to 1.29:1 in dark — a 44% loss —
    because that query lifts --text-secondary toward primary AND solidifies
    the material tiers at the same time. Both channels a control might lean
    on give way together, and the weight step is what is left standing.
    A TWO-WEIGHT STATE PAIR COMPOSES role-label-caps; IT DOES NOT REBUILD IT.
    The role fixes weight 600, so the unselected member steps back to 400 and
    the selected keeps the role's own — the mechanism
    components.breadcrumb.weightHierarchy already uses for the current crumb.
    Second occurrence, so it is stated generally here rather than left in a
    component: A ROLE THAT FIXES A WEIGHT IS STILL THE RIGHT BASE FOR A STATE
    PAIR. Step the weight, keep the role. Rebuilding the role in longhand to
    get a second weight is how components.input-label acquired the wrong
    tracking.
  badge-unread:
    rule: >-
      RATIFIED 2026-11-05 (v2026.11.05.2), decided by Jason from a render of
      the sidebar expanded and collapsed, both schemes, 390 and 1440. AN
      UNREAD COUNT IS A FILLED DISC, as Apple and every OS draw it: a bare
      numeral floating at the end of a row reads as stray text. Fill
      --text-primary, numeral --canvas, so it flips with the scheme; never
      red (danger only) and never green (unread is not a counted crowd,
      color.unread-is-ink). Numeral at role-label-caps' size, --sans-semibold,
      tabular figures. Height --space-5; one digit is a circle, two or more
      stretch to a stadium with --space-1 inline padding; past 99 it
      reads "99+". Over an icon (collapsed rail, tab
      bar) it sits at the icon's top-right with a 2px ring in the ground's
      colour so it separates from the glyph. ONLY UNREAD COUNTS TAKE IT: a
      count in content — co-signs, results, a count beside a heading — stays
      ink (hard rule 7). This narrows color.unread-is-ink's 2026-10-17
      hairline chip and replaces v2026.11.05's bare numeral, which floated.
  chip:
    filter-controls-only: >-
      RATIFIED 2026-11-05, landing Jason's 2026-10-18 ruling. A PILL OR CHIP
      IS A FILTER CONTROL AND NOTHING ELSE — the canonical use is the
      bill-status filter row on a jurisdiction's bills page. A category, a
      status, a count or a designation in content is TEXT (or the status
      stamp), never a chip: an appearance row's kind and access read
      "2:00 PM · Rally", not two chips. A chip shape says *press me to
      narrow this list*; on content it promises a control that isn't there.
      It narrows a 2026-10-17 ruling: a trailing role-designation is bare
      text. AN UNREAD COUNT IS NOT A CHIP: it is a badge
      (components.badge-unread), a different object — it marks a
      destination as holding unread items, the convention every OS uses.
  card-select:
    description: Icon + label radio tile group (e.g. jurisdiction picker)
    border: "2px solid rgb(0 0 0 / 8%)"
    borderSelected: "2px solid slate-800"
    backgroundSelected: "rgb(30 41 59 / 5%)"   # slate-800 at 5%
    rounded: "0.5rem"
    padding: "16px"
    touchTarget:
      rule: "Satisfied by geometry — an icon-and-label tile at 16px padding clears 44px in both axes. See a11y.targetSize."
      why: >-
        Recorded rather than declared, because this is the one control where
        the target genuinely does follow from the content and the arithmetic
        can be shown. Stated so that a future dense variant of the tile has
        to argue with a number instead of discovering one.
  progress-bar:
    description: Page-load top-of-window loader
    color: "slate-500"
    height: "2px"

# --------------------------------------------------------------------------
# REGISTERS — resolved 2026-08-02, audit §3.5. FOUR, not five and not three.
#
# The five rooms below are still the rooms; they are how the team talks about
# the product and they stay in the prose. But they were never five distinct
# TOKEN SETS, and the register list is what a contributor reads to pick
# defaults. A register earns its place if it differs in TOKENS, not adjectives
# — the same test the newcomer's lede was held to in §3.1.
#
# The audit proposed three. One of its two merges held and the other did not:
#   MERGED  Reading Room + Commons -> live. Four of five tokens were already
#           identical; the fifth (motion posture) was a contradiction rather
#           than a distinction. See motion.rules — streaming is not motion.
#   KEPT    Writing Desk and Receipt stay separate. Every token differs, and
#           after §3.7 the Receipt carries a portrait screen artifact AND a
#           three-ratio raster export family. A register that has to describe
#           both is not one register. "Compose, then issue" is good prose over
#           a real geometry difference.
# --------------------------------------------------------------------------
registers:
  explanation-is-outside-the-table: >-
    TWO KINDS OF SURFACE (RATIFIED 2026-12-14, decided by Jason; it subsumes
    the marketing entry this key replaced). INTERFACE is anything a person
    operates or reads the record in: the five rooms and their chrome. The
    register table binds it. EXPLANATION shows how the system works rather
    than being it: marketing and sales pages, explainers, diagrams, product
    and marketing videos, decks. No register binds it. Everything below
    said of marketing holds for every explanation surface.
    RATIFIED 2026-08-28 for motion; hoisted here 2026-10-17, decided by Jason
    from the politician claim page as shipped and with neutral eyebrows and
    numerals, both schemes. MARKETING AND SALES SURFACES ARE NOT ROOMS: they
    persuade rather than keep a record, so no register below binds them —
    not its motion and not its palette-rule. A sales page may set its step
    numerals and selection rings in green ink. WHAT STILL
    BINDS, because it is not a register rule: the fill rule
    (color.action.fill-rule — a filled green plate is a control, so an
    unpressable green disc behind a monogram is illegal on any surface), the
    accent bans (no red outside danger, no amber outside warning, no
    violet), ink legibility, the type floor and targets. A marketing surface
    carrying record state — a bill, a count, a receipt, a signature — takes
    that record's register for the record. motion.rules carries the bounds
    on marketing motion.
    GREEN INK STILL MEANS "THIS HAPPENED" HERE (RATIFIED 2026-12-10, decided
    by Jason from the /organizations earn lines, both schemes, 390 and
    1440). The licence covers green as an accent on structure: a step
    numeral, a selection ring. It does not cover green as a claim. A
    rate, a promise or a projection reports nothing yet, so an earn line
    ("10% of every credit…") takes --text-primary at --sans-semibold, the
    same as the pay terms beside it. Contrast did not decide this, because
    both inks clear 4.5:1 on the band; meaning did.
    EYEBROWS TAKE ONE INK ON A PAGE, and it is never green (RATIFIED
    2026-12-10 from preview/eyebrow-inks.html; ink amended 2026-12-23 from
    preview/marketing-prose.html, both decided by Jason in both schemes at
    390 and 1440). A section-divider eyebrow takes --ink-eyebrow
    (color.eyebrow-ink-is-one-site). An eyebrow inside a panel or card is
    not a section divider and keeps role-label-caps' --text-secondary.
    Rendered mixed, a green eyebrow in one of two panels read as a claim
    that its panel was the crowd's. Blue makes no claim, and it is measured
    on the band.
  live:
    rooms: [reading-room, commons]
    material: material-thin
    canvas: none                    # on the aurora
    lead-family: sans
    heading-family: serif
    column-width: "max-width 48rem"
    motion: "accrual permitted — counts climbing, rolls growing, aurora warming near a threshold"
    palette-rule: >-
      Momentum green appears WHERE A CROWD IS COUNTED. This replaces the old
      surface-scoped rule ("Commons only"), which no longer resolves now that
      the two rooms share a register. Green is a report here, never an
      affordance, per the fill rule — a co-signer count is a fact.
      A dialogue counts no crowd, so conversation views stay green-free.
      NEITHER DOES A CANDIDATE'S ANSWER (RATIFIED 2026-12-10, decided by
      Jason): the on-the-record line is neutral ink with no leading mark.
      Its label and its date mark it. The green dot it carried measured
      under the non-text floor in light on the bare aurora, and it put a
      report colour on a fact no crowd produced.
      A CROWD IS PEOPLE (RATIFIED 2026-12-10, decided by Jason from the org
      day-of-action hub boards). Momentum ink counts people: co-signers,
      endorsers, members who acted. A count of events, groups or places,
      even beside a people count, takes --text-primary.
  reading:
    rooms: [archive]
    material: material-regular
    canvas: paper-cream
    lead-family: serif
    heading-family: serif
    column-width: "measure.body (28rem) — its count is a band, spacing.measure.body-count-is-a-band"
    motion: none                    # documents do not dance
    palette-rule: "Semantic status only. Rubber-stamp for state, slate ink for everything else."
  writing:
    rooms: [writing-desk]
    material: material-regular
    canvas: paper-parchment
    lead-family: serif
    heading-family: serif
    column-width: "measure.body, portrait — a letter is a letter"
    motion: minimal
    state: "editable, unsent"       # this is what makes it a workspace, not a product
    palette-rule: "Action green on Send. Everything else slate ink."
  issued:
    rooms: [receipt]
    material: paper-cream
    canvas: paper-cream
    lead-family: serif
    heading-family: serif
    column-width: "34rem portrait on screen; 56rem lives only in the wide raster export"
    motion: "bloom, once, at issuance"
    state: "frozen, keepable"
    formats: [html-portrait, raster-tall, raster-square, raster-wide]
    palette-rule: "Blind emboss carries no pigment. Exactly one coloured mark: the signature."
    # ADDED 2026-08-02 (audit §3.8). The emboss and the signature are PICTURES
    # of authority: the first needs a light model, the second needs
    # AmerikaSignature.otf. Neither survives email, plain text, a screen reader,
    # a forwarded quote or a low-bandwidth client. The NUMBER survives all five.
    proof-rule: >-
      Every issued artifact MUST state its ledger number as text — "LETTER NO.
      14,508", "SIGNER NO. 319" — on screen as well as in every export and every
      degraded transport. The number is the proof; the emboss is its
      illustration. An artifact that proves itself only by ornament cannot be
      forwarded, read aloud, or filed, and those are three of the things people
      actually do with a receipt. Where the number and the emboss disagree about
      which is load-bearing, the number wins.

# --------------------------------------------------------------------------
# PROFILES — a register carried into a transport that cannot run the system.
# Added 2026-08-02, audit §3.8. A profile is NOT a fifth register: it is an
# existing register plus a fixed substitution table. If a transport needs new
# TOKENS it is a register; if it needs the same tokens rendered by poorer
# machinery, it is a profile.
#
# THE VIEWPORT MODEL (the correction that produced this block). An email is a
# VIEWPORT, not a canvas — the same role the browser window plays on the web.
# Objects are placed into it. So paper is not email's background; paper appears
# only where a paper ARTIFACT appears, and one message can therefore hold two
# registers: a live ask on a card ABOVE an issued receipt on paper. The earlier
# proposal — "email is the ink layer alone on a cream sheet" — was rejected
# because it treated the window as a physical thing and left the receipt
# nowhere to sit.
#
# EMAIL IS THE SYSTEM'S REDUCED-TRANSPARENCY MODE, permanently. That collapse
# is already specified in colors_and_type.css for prefers-reduced-transparency:
# glass drops backdrop-filter and becomes solid zinc, and layout does not
# shift. Nothing was invented for email except a flat stand-in for the aurora.
# --------------------------------------------------------------------------
profiles:
  email:
    transport-note: >-
      Authored in production as react-email + Tailwind (pixelBasedPreset) and
      sent through Resend, so the tables are EMITTED, not written. This profile
      is therefore a Tailwind config plus a component set — not a rulebook
      about <td>. Registry lives in lib/notifications/types.ts; every new type
      declares a register here alongside its opt-out label.
    dead-on-arrival: [aurora, oklch, backdrop-filter, width-axis, web-fonts, gap, custom-properties, ring-utility, motion, seal-emboss, signature-face]
    every-colour-is-solid: >-
      RATIFIED 2026-09-10.5. Every colour this profile emits is a solid
      value. AN ALPHA IS COMPOSITED AGAINST THE GROUND IT LANDS ON AND
      SHIPPED AS THE RESULT — the rule `viewport`, `quiet` and the paper
      inks already follow, stated once so that an opacity modifier on a
      utility does not quietly reopen the question.
      THE CASE THAT PROMPTED IT: a paper separator written as the rule
      colour at 50% emits `rgb(182,172,151,0.5)` — a four-argument rgb(),
      newer syntax than anything else in the message, and newer than the
      in-client test that cleared the double rule. WHETHER EVERY CLIENT
      ACCEPTS IT IS UNTESTED, and this entry does not claim it fails. It
      removes the question instead: the composite over paper is "#d6d0c1",
      identical on screen, with no client-dependent branch.
      WHY NOT JUST TEST IT: a real-client send settles one syntax in the
      clients one person opened. A solid value settles it in all of them,
      at zero visual cost. When the cheap answer removes the variable,
      measuring the variable is not diligence.
    substitutions:
      viewport: >-
        "#e7edf4" — the three aurora lobes composited over --canvas at their
        mean coverage, then rasterised. A DERIVED value, not a new token, and it
        does not belong in colors_and_type.css: a hex in the token file is a hex
        someone will use on the aurora. Dark: "#0f172a".
      cards: >-
        The reduced-transparency collapse, verbatim: material-thin/ultrathin →
        zinc-50 "#fafafa", material-regular → zinc-100. Cards separate from the
        viewport by RING, not contrast (1.13:1) — exactly as they do on the
        aurora.
        DARK IS OFF THE PRIMARY RAMP, NOT THE NEUTRAL ONE — RATIFIED
        2026-09-10 from a render, replacing zinc-800 "#27272a" / ring
        "#3f3f46". The grey card read wrong on the navy sheet and THE CAUSE
        WAS HUE, NOT SEPARATION: a warm neutral sitting on a cool sheet at
        card size. Measured, the old pair separated 1.20:1 and the new one
        1.22:1 — SEPARATION WAS NEVER THE PROBLEM AND IS ESSENTIALLY
        UNCHANGED.
        THE VALUES ARE NOT NEW, WHICH IS THE WHOLE ARGUMENT: this profile's
        dark viewport is already --color-primary-dark, so the card takes
        --color-primary and its edge --color-primary-light — THE NEXT TWO
        STEPS OF THE RAMP THE SHEET ITSELF COMES FROM. Name the tokens, do
        not quote the hexes; a profile that quotes them acquires a private
        copy of the ramp and drifts off it the next time the ramp moves.
        Edge-to-card measures 1.41:1, holding the lighter-in-dark polarity
        and the magnitude the-edge-is-a-border-here rendered and defended.
        CORRECTION TO THE FIGURE ABOVE: 1.22:1 sits just OUTSIDE the
        1.13-1.20 band this entry states for the light pair. The band
        describes light and was never measured on the navy sheet. Recorded
        rather than widened silently — the honest comparison is old-to-new
        on the same ground (1.20 → 1.22), not the new value against a
        light-mode range.
      paper: >-
        "#f7f3eb" paper-cream, used ONLY for an issued artifact inside the
        message. Paper DOES NOT INVERT in dark mode — paper is lit, not
        swapped — so an issued artifact is the same artifact in both modes.
        The rule in one line: the frame inverts, the artifact does not.
        INK ON PAPER IS THE [data-paper] RAMP, RASTERIZED — RATIFIED
        2026-09-10.5. The system already decided how ink sits on paper
        (colors_and_type.css, [data-paper]: 87 / 55 / 38 black). Email cannot
        composite an alpha reliably, so the profile carries each step
        composited over paper cream, the same move `viewport` makes with the
        aurora:
          paper-primary    87% over paper  "#20201f"  14.73:1
          paper-secondary  55% over paper  "#6f6d6a"   4.66:1
          tertiary         38% over paper   2.64:1 — NEVER ON PAPER, which
                           is why the print block promotes it to secondary.
        NO DARK VARIANTS: email paper does not invert and has no lamp, so
        these are the values in both schemes and color.lamp-lit-paper-inks
        does not apply.
        WHY IT HAD TO BE WRITTEN DOWN: the first implementation inked the
        paper receipt from outside the ramp and missed twice. Its chrome
        label and LEDGER STAMP took a neutral secondary from the frame that
        lands 4.3668:1 on paper — UNDER THE FLOOR, in both schemes, on the
        one line this system calls THE PROOF. And its body ink was an
        invented warm grey with no recorded reason: legal, but a different
        artifact from the product's Receipt, which inks paper from this same
        ramp. An issued artifact is the same artifact in every medium or it
        is not issued. Both are conformance fixes, not decisions.
      action: >-
        Momentum green plate "#08ad72" with the ink label "#01160f" (6.44:1).
        The fill rule transports intact: a green plate is a control, green ink
        is a report. Green INK on cards is --color-success "#047857" (5.25:1);
        the action green as text measures 2.62:1 and is forbidden.
      brand: >-
        RATIFIED 2026-08-28, naming a value that had been running unowned in
        three roles. "#033271" — oklch(0.331 0.119 258) — with the inverted
        counterpart "#60a5fa" (blue-400). MEASURED: as INK on the email
        viewport, 10.49:1 light and 7.02:1 on the dark sheet; as a PLATE
        with a white label, 12.36:1. Both roles clear comfortably; the
        problem was never the value, it was that nobody had chosen it.
        WHY EMAIL GETS A BLUE THE PRODUCT DOES NOT HAVE, and this is the
        part that makes it a substitution rather than a gap in the palette:
        in the product a link is carried by hover, underline, and position.
        EMAIL HAS NO HOVER. A reader decides what is clickable from colour
        alone, and blue is the one convention every client's users already
        hold. Midnight Indigo as a link would be indistinguishable from body
        text at reading size, which is the failure this avoids.
        IT LIVES HERE, NOT IN colors_and_type.css, for the same reason
        `viewport` does: a hex in the token file is a hex someone will use
        on the aurora. The product's one blue is --ink-eyebrow, at one site
        (color.eyebrow-ink-is-one-site). This link blue is a different value
        for a different job and does not leave the email profile.
        BLUE IS FOR A LINK THE READER MUST FIND, NOT EVERY LINK —
        RATIFIED 2026-09-10, narrowing the rule above rather than
        contradicting it. "A reader decides what is clickable from colour
        alone" is an argument about DISCOVERY: a link encountered mid-prose
        has to announce itself, because email gives it no hover and the
        reader is not looking for it. AN UNSUBSCRIBE LINK IS SOUGHT, NOT
        DISCOVERED. It has to be findable WHEN LOOKED FOR, which an
        underline in prose colour satisfies, and blue spends brand emphasis
        on the one link in the message we are not asking anyone to follow.
        SO: prose colour plus a permanent underline, and THE UNDERLINE IS
        THE WHOLE AFFORDANCE — it is not decoration on top of a colour cue,
        it is the only cue, so it may never be removed for tidiness.
        THE CONSTRAINT THAT COMES WITH IT: prose colour means the FLOOR
        APPLIES AT FULL STRENGTH. See footer-prose-switches-rather-than-
        darkens — this link is a functional control and inherits that
        ruling, so it cannot ride under-AA footer ink. Taking prose colour
        is permission to drop the blue, NOT permission to be quiet.
        THE TEST, for the next link in this profile: would the reader have
        to already want it? Sought → prose plus underline. Encountered →
        brand navy.
        A THIRD STATE, RATIFIED 2026-09-10.5: REDUNDANT → MAY BE UNMARKED. A
        link whose destination a visible control already carries is not a
        link the reader has to find. The confirmation cards link their title
        to the same page as the CTA beneath, and it ships unmarked, prose
        colour, no underline — a spare target for the reader who taps the
        title anyway, not an affordance. Marking it would put a second
        call to action beside the primary one. THE CONDITION IS STRICT:
        same destination, and the control carrying it visible in the same
        view. A title linking anywhere else is an encountered link and takes
        brand navy.
        THE CTA IS NOT ONE OF ITS ROLES. Stage 7 moved that to the
        transported action green, correctly — the fill rule transports, so
        the primary act takes the action plate whatever the medium. Brand
        navy is a LINK colour and a badge PLATE, and that is the whole list.
        NOTE ON THE MEASUREMENT: the 12.36:1 reported for "light" is the
        plate-with-label figure, not the ink-on-viewport one (10.49:1). Two
        different grounds, both fine — recorded because
        ink-ground-is-a-placement applies here too, and a profile is exactly
        where a number loses the ground it was taken at.
      motion: >-
        A stopped accrual is a count. Sanctioned motion degrades to the state
        it was animating toward, stated plainly — "319 co-signs", "2,301 of
        2,500". Nothing is lost that the user needed, which is a fair test of
        whether the motion was carrying meaning.
      issuance: >-
        Typesetting, not pressing: the ledger number in mono, a double rule
        "#b6ac97", a signature line. See registers.issued.proof-rule — this
        profile is where that rule came from.
    footer-prose-switches-rather-than-darkens: >-
      RULED 2026-09-10. A shipped footer at slate-500 — measured 3.75:1 on
      the dark viewport and 4.04:1 on the light — WAS REJECTED. It was a
      deliberate call, correctly flagged rather than left for an audit, and
      the design complaint behind it is real: at 6.81:1 the footer read
      louder than the message above it. The floor still holds.
      THE FLOOR IS NOT NEGOTIABLE HERE BECAUSE THIS SPEC HAS ALREADY
      REFUSED THIS EXACT NUMBER ONCE. a11y.contrast.mechanism measured 55%
      ink at 4.10:1 and ruled it "not safe at any rung" — the same value,
      the same conclusion. A profile cannot hold a floor the system spent a
      measurement rejecting.
      AND IT COMPOUNDS WITH THE ENTRY BELOW: once the unsubscribe link
      takes prose colour, under-AA prose puts a FUNCTIONAL CONTROL under
      the floor — the one control in the message a regulator expects to be
      conspicuous. Decorative prose under AA is a defect; an opt-out under
      AA is a different category of problem.
      WHERE THE REASONING WENT WRONG, AND IT IS THE PART WORTH KEEPING:
      the repair was scoped as "one step up the ramp", and A RAMP STEP IS
      NOT SCHEME-SYMMETRIC. Measured: slate-400 lands 6.96:1 on the dark
      sheet — the "7:1, which is where it started" objection, and it is
      correct — but 2.18:1 on the LIGHT sheet, which is not a quieter
      footer, it is an illegal one. Light must go DOWN the ramp where dark
      goes UP. The footer is a FOURTH mark that must SWITCH RATHER THAN
      DARKEN, exactly like the three in dark-mode below, and it was being
      reasoned about as one value with one direction.
      THE RAMP HAS NO RUNG AT AA, which is the honest obstacle: light jumps
      4.04 → 6.43, dark 3.75 → 6.96. So quiet-and-legal is not a ramp step;
      it is a PAIRED DERIVED VALUE, which this profile already sanctions —
      viewport is "a DERIVED value, not a new token" for the same reason.
      Computed, the minimum pair clearing 4.5:1 is 4.53:1 light and 4.56:1
      dark, roughly a quarter step off slate-500 in opposite directions.
      CLOSED 2026-09-10.4 BY THE RENDER, AND CONTRAST WAS THE ANSWER —
      the open question was whether it ever had been, and it was. Rendered
      in the real composition, both schemes: the ramp step reads as body
      text and competes with the message (in light it is heavier than the
      count line above it), while the derived pair recedes exactly as
      intended and sits a hair off where the rejected value sat. The
      difference between 4.5:1 and the rejected 4.04:1 is nearly invisible;
      the difference between 4.5:1 and 6.43:1 is the whole complaint. NO
      SIZE, MEASURE OR COPY CHANGE WAS NEEDED — the fix was available above
      the floor the entire time, and the only reason the first attempt went
      under it is that THE RAMP HAS NO RUNG THERE.
      WHY THE STATUS NEVER COMPETED AT A HIGHER RATIO is now general and
      lives at a11y.contrast.a-ratio-describes-a-pair-of-colours-not-how-
      much-of-the-page-wears-them: loudness is contrast times AREA, and the
      status is the control case.
      THE PAIR IS A DERIVED VALUE AND IS NAMED AS ONE — `quiet` and
      `quiet-dark` in the email config beside `viewport` and `paper`, NOT
      as slate-anything, because they are deliberately off the ramp.
      Naming them for the ramp would invite the next reader to snap them
      back onto it, which is the move this entry exists to prevent.
      AND THE FIRST SHIPPED PAIR MISSED THE FLOOR BY A ROUNDING, WHICH IS
      THE PART TO REMEMBER. Reported as "4.50:1 both schemes"; computed
      unrounded, 4.4761:1 light and 4.4964:1 dark. BOTH UNDER. Corrected by
      ONE RGB STEP per channel — visually identical, and clearing with a
      margin two decimals cannot hide. a-floor-is-reached-with-integers
      predicted this exactly and said so in general terms: "a target the
      transport can round is not reached until the arithmetic is integral."
      It was written about a button's height and THIS WAS THE NEXT FLOOR IN
      THIS PROFILE.
      SO: QUOTE A FLOOR TO ENOUGH PRECISION TO SHOW ITS MARGIN. Two
      decimals is precisely the precision at which a failure becomes
      invisible — 4.4964 and 4.5036 are the same number at two decimals and
      opposite verdicts, and the honest report of a value at the floor
      includes the margin or it is not a report.
    dark-ink-follows-the-same-ramp: >-
      RATIFIED 2026-09-10, the same render and the same cause as the card.
      Header wordmark, status, card eyebrow, byline and count sentence all
      moved zinc → slate: a cool sheet wants cool ink, and a neutral ramp
      over a navy ground reads as a second, dirtier grey. IT COST NOTHING,
      which is why it is recorded as a free consequence rather than a
      trade — measured on the dark viewport, the wordmark lands 12.02:1
      against 12.08 before it and the status 6.96:1 against 6.81. The ink
      ramp is the primary ramp's light end, taken by role, not by hex.
      THE GENERAL FORM, stated with the condition it was measured under:
      A NEUTRAL ON A CHROMATIC GROUND READS AS A MISTAKE WHERE THE GROUND'S
      CHROMA IS PERCEPTIBLE, and hue mismatch is invisible to a contrast
      sweep — both halves of this ratification were reported as "looks
      wrong" by an owner rather than caught by a check.
      CORRECTED 2026-09-10.5 — this said "ONE HUE PER SCHEME", generalised
      from the dark scheme alone. The light scheme has the same structure,
      neutral card and ink on a cool viewport, and was reviewed in both
      schemes without complaint. Measured in oklch, the dark viewport
      carries C 0.040 and the light one C 0.011 — under a third of it, at
      a lightness where that chroma barely registers. The light scheme stays
      neutral. The rule applies where the ground carries chroma a reader
      can see, and a sheet near white mostly does not.
    type-stack:
      # Approved 2026-08-02. NO WEB FONTS: a webfont reaches a minority of
      # clients while blocking render in the rest (reasoning lifted from
      # voyager email/*.tsx). Georgia and Verdana are real answers, not
      # compromises — one is a screen serif, the other is genuinely wide.
      newsreader: "Georgia, 'Times New Roman', serif"
      archivo-body: "'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, 'Helvetica Neue', Arial, sans-serif"
      archivo-chrome: >-
        "Verdana, Geneva, sans-serif" + uppercase + letter-spacing .12–.24em,
        NEVER below 12px. With no axis to expand the face, shrinking it is the
        one move that has nothing left to give.
        AND THE SUBSTITUTE IS TWO-STATE, WHICH IS THE OTHER HALF OF NAMING
        WHAT SURVIVES — ADDED 2026-09-10.3. Verdana ships Regular and Bold
        and nothing between, so the weight ladder DOES NOT CROSS THIS
        TRANSPORT BOUNDARY. Measured at 12px, uppercase, .14em: 300, 400,
        430 and 500 all set to one identical width, 600 and 700 to another.
        Two faces. ANY VALUE FROM 401 TO 599 RENDERS AS 400 AND ANY VALUE
        ABOVE AS BOLD.
        WHY IT IS WORTH A LINE: a profile that says "the weight transports"
        invites an implementation to write a specific weight and believe it
        did something. It did not — the number lands in the markup, changes
        no pixel, and reads as a deliberate measurement to the next person.
        The only weight distinction email chrome can express is REGULAR VS
        BOLD, and it should be written as one.
        GENERAL FORM: when an axis dies and a substitute stands in, name
        WHAT THE SUBSTITUTE CAN EXPRESS, not only what was lost. A ladder
        that stops at the transport boundary stops SILENTLY.
      ibm-plex-mono: "ui-monospace, Menlo, Consolas, 'Courier New', monospace"
      wordmark-metrics: >-
        ADDED 2026-09-10, after a first implementation set the wordmark at
        700 and the owner identified it as a different mark on sight. This
        profile recorded that the WIDTH AXIS is dead on arrival and Verdana
        stands in — and said nothing about the other two properties, so the
        one that survives transport was left to a guess.
        WHAT TRANSPORTS: THE AXIS IS LOST, THE WEIGHT AND THE TRACKING
        TRANSPORT — BUT NOT TO THIS PROFILE, AND THAT CORRECTION IS THE
        POINT. The rule holds for any surface that RE-SETS the wordmark as
        live type. Email is not one: verified in the implementation, the
        wordmark DOES NOT APPEAR IN THE MESSAGE AT ALL. What appears is the
        company name as CHROME TEXT (12px Verdana, uppercase, .14em) and the
        square mark as a 28px RASTER. Type metrics do not reach a raster,
        and chrome text at chrome size is not the mark.
        SO NOTHING BELOW IS AN EMAIL DECISION. It is recorded in this
        profile because this is where the question was asked, and it is
        flagged as belonging to assets/ and the surfaces that set the
        wordmark as type. Tracking is settled AT THE ASSET:
        assets/wordmark.svg sets letter-spacing 2.8 at font-size 56, which
        is 0.05em and scales — and it does not travel here, because there is
        no type here to carry it.
        THE WEIGHT IS OPEN, AND assets/wordmark.svg IS NOT THE AUTHORITY
        FOR IT. The asset carries font-weight 430. THAT IS A RUNG OF THE
        RETIRED READEX LADDER (160/227/295/362/430/497/565/632), and the
        asset predates its retirement: the wordmark was rebuilt 2026-08-01
        and its geometry "measured against the live font", which on that
        date was Readex; the ladder was recalibrated to canonical 100...900
        on 2026-08-13, in the same pass that replaced Readex with Archivo.
        THE FAMILY IN THE FILE WAS SWAPPED TO ARCHIVO AND THE WEIGHT WAS
        NOT — so the mark is drawn at a weight that no longer names
        anything, on a face it was not measured on.
        AND THE viewBox INHERITS THE SAME STALENESS: 490 was tightened from
        an advance of 487.2 units measured at 56 / 430 / 2.8 on Readex, and
        Archivo at 'wdth' 125 measures about 4% NARROWER than Readex did.
        The mark therefore carries roughly 4% of trailing dead space inside
        its own box, which is an off-centre mark anywhere the box is
        centred rather than the glyphs.
        TWO READINGS, AND THEY DISAGREE — this is a measurement someone has
        to take, not a value to derive. By LADDER POSITION the mapping is
        systematic (160→100 ... 430→500 ... 497→600, the last confirmed in
        the recalibration itself), which puts the mark at --sans-medium and
        makes it HEAVIER, because the recalibration deliberately dropped
        Readex's optical compensation. By APPEARANCE the mark should not
        gain weight at all — a brand mark that shifts because a ladder was
        renamed has been redrawn by accident. FOR AN IDENTITY ASSET
        APPEARANCE NORMALLY WINS, but that is the owner's call and not this
        profile's to make.
        UNTIL IT IS SETTLED: transport the mark's weight as whatever the
        re-measured wordmark carries, and NEVER as 430 — quoting it here
        would put a retired rung back into the system through the one file
        every consumer copies from. 700 is wrong regardless, which is the
        only part the render already settled.
        GENERAL FORM, and it is the durable half of this entry: when an
        axis dies in transport, name the properties that DO survive in the
        same breath. A dead-on-arrival list says what is lost and is silent
        on what remains, and the silence is where the mark gets rebuilt
        wrong. Second general form: AN ASSET IS A SPECIMEN AND GOES STALE
        LIKE ONE — this one was cited as the authority precisely because it
        is a drawn file, and drawn files are the last thing a token
        migration sweeps.
    the-edge-is-a-border-here-and-the-class-list-lies: >-
      RATIFIED 2026-09-03, from a render, after the card edge was reported as
      harsh in dark. THE VALUE ON SCREEN WAS NOT THE VALUE IN THE MARKUP. The
      card carried the light ring and a `dark:` ring class beside it; the dark
      class COMPILED TO AN EMPTY RULE, so both schemes shipped the LIGHT ring —
      near-white hairline on the dark card, measured 11.74:1 off the rendered
      pixel. That is ink-level contrast spent on a 1px edge, and it is the
      whole of what looked like a palette problem.
      WHY IT COMPILED TO NOTHING, and this is the general case rather than one
      bug: Tailwind's `ring` utility is implemented through custom properties,
      and CUSTOM-PROPERTIES ARE ALREADY ON THIS PROFILE'S DEAD-ON-ARRIVAL LIST.
      The base utility survived only because it happened to inline a literal
      shadow; the variant, which sets the property alone, had nothing to
      inline. So `ring` joins that list. IN THIS PROFILE THE CARD EDGE IS A
      BORDER — or a box-shadow written out in full — in both schemes.
      THE VALUES WERE NEVER WRONG. Rendered as specified, the dark ring sits
      1.43:1 off the card and reads as an edge, not a halo — the same
      lighter-in-dark polarity every material in this system already declares
      (`materials.one-ring`: `borders.subtle` is a white alpha in dark). Three
      alternatives were rendered against it: a ring DARKER than the card, and
      no ring at all, both dissolve the corner radius and cost the card its
      silhouette against a viewport only 1.20:1 away; a quieter white edge at
      the light pair's own ring-to-card ratio is legible but buys nothing the
      specified value does not already have.
      THE RULE THIS LEAVES: A DARK-SCHEME VALUE IN THIS PROFILE IS NOT SHIPPED
      UNTIL A RENDERED PIXEL HAS BEEN SAMPLED. Every other transport lets you
      read a value out of the class list and trust it. This one emits its CSS
      through a compiler that can silently drop a variant, so the class list is
      a claim about intent and the pixel is the value. `real-client-tested`
      above closed the question of whether the marks SURVIVE the client; this
      closes the one before it — whether what left the build is what was
      written.
    body-paints-the-wrapper-td-and-only-variants-the-body: >-
      RATIFIED 2026-09-10, and it is THE SAME CLASS OF FAILURE as
      the-edge-is-a-border-here: the class list is a claim, the pixel is the
      value. react-email's Body copies its STATIC background inline onto the
      wrapper <td> it emits, but carries the `dark:` class on <body> ALONE.
      So a dark client inverts the ink and KEEPS THE LIGHT SHEET UNDER
      EVERYTHING.
      MEASURED ON AN UNMODIFIED RENDER: body correct at rgb(24,24,27),
      wrapper td rgb(255,255,255), heading flipped to rgb(212,212,216) —
      about 1.5:1. Not a degraded dark mode; light ground with dark-mode ink
      on it, which is worse than shipping no dark mode at all, because the
      variant that was supposed to protect the reader is what breaks them.
      THE FIX: paint a FULL-WIDTH SECTION YOU CONTROL inside Body and let
      Body's own background be irrelevant. Do not attempt to reach the
      emitted <td> — this profile does not author its HTML, it commissions
      it, and the commissioned markup arrives with opinions
      (see a-floor-is-reached-with-integers, same root cause, different
      vendor component).
      WHY IT BELONGS IN THIS FILE AND NOT A CODE COMMENT: an inline style
      on generated markup is invisible to every check this system has and to
      both agents reading the declaration. It is found by sampling a pixel
      or not at all.
      KNOWN DIVERGENCE, SPEC AHEAD — recorded 2026-09-10.5. WELCOME AND
      DONATION-RECEIPT ARE NOT ON THIS PROFILE AND SHIP THIS FAILURE TODAY.
      Confirmed per template in the emitted markup: both put a white
      background inline on the wrapper td and carry dark mode only as a
      class on <body>, with no section of their own painting the viewport.
      In any client that honours prefers-color-scheme their ink inverts onto
      that white: body text 1.48:1, headings 1.10:1. The two templates
      rebuilt on this profile paint their own viewport and are clear.
      The fix is the one above, and the cheapest route to it is moving both
      templates onto the profile's frame rather than patching them in place.
      ONLY THE CONFIRMATION EMAILS WERE REBUILT; this entry is the record of
      what was not.
    a-floor-is-reached-with-integers: >-
      RATIFIED 2026-09-03, the same day and the same class of failure as the
      key above it. The primary CTA was landing short of its floor, and the
      repair on offer was an arbitrary padding computed to close the gap. IT
      DOES NOT CLOSE IT: measured in a render, the computed padding lands the
      plate a hair UNDER the floor, because the value it was solving against
      is itself fractional. A floor approached from a fraction is a floor
      missed, and this one is an accessibility floor — it must not sit one
      rounding away from failing in a client nobody has opened.
      WHY THE PLATE CAME UP SHORT, and it is worth knowing because it is not
      visible in the class list: react-email's Button inlines a proportional
      line-height on an INNER INLINE-BLOCK. That span's box governs the line,
      so the anchor's own line-height does not reach the plate height at all,
      and no step on the padding scale can land the floor from a content box
      that is 4/5 of an integer.
      THE RULE: SET THE METRIC YOU CONTROL, THEN TAKE A SCALE STEP. Give the
      label the body line-height and the plate its scale step, and the floor
      is struck exactly, with integers the whole way down — measured at three
      device pixel ratios, unchanged. An arbitrary padding backed out of a
      target is the same mistake as a literal size on an element: it looks
      deliberate, it survives edits a step name would not, and it encodes one
      transport's font metrics as though they were the system's.
      GENERAL FORM, for the next floor in this profile: a target the transport
      can round is not reached until the arithmetic is integral. Sample the
      rendered box, not the declaration.
      WHERE THE FRACTION CAME FROM, added after the repair and the part that
      outlives this button: A VENDOR COMPONENT'S INLINE STYLE. Not a token, not
      a class, not a line in this file — a value hard-coded inside the library
      that emits the markup, visible in no declaration either agent could read.
      That is why the rendered box is the only honest source here: this profile
      does not author its own HTML, it commissions it, and the commissioned
      thing arrives with opinions.
      AND YOU CANNOT OVERRIDE SUCH A VALUE — YOU CAN ONLY OUTRANK ITS BOX. The
      component's API does not reach the span it wraps children in; `style`
      lands on the anchor, where an ignored line-height was already sitting.
      A `!important` rule in a <style> block appears to win and does not: the
      clients that strip <style> are exactly the population an accessibility
      floor exists for, so that repair fails precisely where it is needed and
      passes everywhere it is not. THE MOVE IS TO GIVE THE CONTENT ITS OWN BOX
      — a box you own, carrying the metric you chose, governing the line in
      place of the vendor's strut. Verified on the shipped template: integral
      at three device pixel ratios, label unchanged.
    alignment-follows-the-emitted-display: >-
      RATIFIED 2026-09-10.2, REPLACING A RETRACTED ENTRY. The retracted
      claim was that `mx-auto` on an Img is inert and that alignment is a
      property of the container, never the child. IT WAS BACKWARDS IN BOTH
      HALVES, and acting on it would have moved a centred logo hard left on
      two live templates.
      WHAT IS TRUE, verified in the component source rather than inferred
      from a render: react-email's Img emits `display: block` in its own
      inline style. A block box with a definite width is the textbook case
      for `margin: auto`, SO `mx-auto` IS THE MECHANISM THAT WORKS — and
      `text-align` on the parent does nothing to it, precisely because it is
      block and not inline. Isolated: `mx-auto` alone centres; `text-align`
      alone does not.
      THE RULE, and it is narrower than the one it replaces: ALIGNMENT HERE
      IS CHOSEN BY THE CHILD'S EMITTED `display`, WHICH A VENDOR COMPONENT
      SETS AND THE CLASS LIST DOES NOT SHOW. A block child takes auto
      margins; an inline-block child takes `text-align` on its parent. Both
      shapes are in these templates — the logo is block, a share-icon row is
      inline-block — AND THEY NEED OPPOSITE MECHANISMS. So the check is not
      "which utility is correct here", it is READ THE EMITTED DISPLAY FIRST.
      THERE IS NO PRODUCTION BUG. welcome and donation-receipt centre
      correctly today, and carry both `mx-auto` and a `text-center` parent —
      belt and braces, which is why the wrong rule was survivable.
      STILL THE SAME FAMILY AS the-edge-is-a-border-here AND
      body-paints-the-wrapper-td: A VENDOR INLINE STYLE DECIDES THE OUTCOME
      AND IS INVISIBLE IN THE DECLARATION. That is the durable half. The
      difference is the direction — here the vendor's inline style is what
      MAKES the utility work, not what defeats it, so "email lacks the
      mechanism" is not a safe default assumption either.
      HOW THE RETRACTED CLAIM SURVIVED A MEASUREMENT, because this is the
      transferable part: the element was selected with
      `querySelectorAll("img").pop()`, which returned the LAST image — the
      fourth share icon in a centred inline row, correctly off-centre. A
      real number was read off the wrong element and a mechanism was
      inferred from it without isolating the variable. A MEASUREMENT
      IDENTIFIES ITS ELEMENT OR IT IS NOT A MEASUREMENT — the companion to
      ink-ground-is-a-placement, which says the same thing about grounds.
    dark-mode: >-
      Required, both modes, in every email — production already ships the
      mechanism (Tailwind dark: variants + both colour-scheme metas); this
      profile supplies the values. THREE MARKS CANNOT SURVIVE INVERSION and
      must switch rather than darken: the indigo plate (→ light plate with
      ink numerals), green ink (--color-success → the bright action green),
      and EVERY LINK — a class on a paragraph does not reach its anchors, so
      an inline indigo link inside inverted body copy vanishes silently.
      RE-MEASURED 2026-09-10.5 against the card as it now is. The figures
      this entry used to carry were taken on zinc-800, and the dark card
      moved to --color-primary. THE INDIGO PLATE IS --color-primary, SO ON
      THE DARK CARD IT IS NOW THE CARD'S OWN COLOUR — 1.00:1, identical. It
      was 1.02:1 and read as a contrast problem; it is now a structural one,
      and the switch is no longer a tuning choice. Green ink on the dark
      card: 2.67:1 (was 2.72). The switched values clear where they land —
      action green as ink on the dark card 5.04:1, brand-inverse 7.02:1 on
      the dark viewport and 5.75:1 on the dark card.
      A value that moves takes every figure measured against it: moving the
      card without re-measuring this entry left three numbers describing a
      ground that no longer shipped.
    the-header-is-a-row-not-a-centred-mark: >-
      RATIFIED 2026-09-10. Wordmark left, status right, chosen over the
      centred logo it replaced.
      THE STATUS CONTRACT, AS SHIPPED — updated 2026-09-10.5, replacing
      examples written before the implementation: the status is ONE
      PAST-TENSE VERB ("Co-signed", "Endorsed") beside a seal-check icon,
      and THE PAIR carries "recorded" — the icon says it, so the words do
      not. Short enough to hold one line at 390 wide. A longer status
      ("CO-SIGN RECORDED") repeats the icon and is the first thing to wrap. Two
      reasons and the second is the real one: it costs less vertical space
      above the message, and THE STATUS DOES A JOB IN THE INBOX-SCAN MOMENT
      THAT A CENTRED MARK CANNOT — a reader triaging a full inbox learns
      what happened from the header without opening the body. A centred
      mark tells them only who sent it, which they already knew from the
      sender line.
      The mark moves to the footer as decoration linking home, where being
      decorative is honest.
      THE STATUS IS CHROME AND TAKES THE CHROME STACK: type-stack's
      archivo-chrome — Verdana, uppercase, .12-.24em, never below 12px.
      It is a designation, not a heading, and the caps are the register
      rather than emphasis.
      AND SO DOES THE NAME ON THE LEFT — RULED 2026-09-10.3, on a question
      that dissolved rather than resolved. It was raised as a genuine
      either/or: does the header wordmark keep the MARK's 0.05em tracking
      at any size, or take the chrome range at chrome size? NEITHER READING
      SURVIVES CONTACT WITH WHAT SHIPS. The header carries the company name
      as LIVE CHROME TEXT, and the mark itself is a raster in the footer.
      There is no wordmark in the header to give its tracking, and a raster
      cannot receive tracking, so the mark's 0.05em has nothing to apply to
      in this transport. The name is chrome at chrome size and takes the
      chrome range; .14em as shipped is inside it and correct.
      WORTH KEEPING AS A METHOD, not just an answer: this was about to be
      settled by rendering the two readings against each other, which would
      have compared the mark's tracking against chrome's ON AN ELEMENT THAT
      IS NOT THE MARK — a real measurement of the wrong thing, the same
      shape as the retracted centring claim. WHAT A COMPOSITION SHIPS
      SETTLES SOME QUESTIONS MORE CHEAPLY THAN A RENDER DOES; read the
      composition before commissioning the pair.
    registers:
      reading: "Bill notices, digests, status changes. The profile that barely degrades — canvas, column, serif lead and motion:none all survive transport."
      issued: "Delivery records, co-sign confirmations, receipts. An inbox is a filing cabinet, which is close to the artifact's intent."
      live: "NO EMAIL FORM. A stream cannot stream into an inbox. What arrives is a summary of live state — the reading profile with a count in it. Green is permitted on the crowd rule: a district summary IS a crowd counted."
      writing: "NO EMAIL FORM. You do not compose in an inbox. An email that invites writing is a reading email whose one action links to the Writing Desk."
    boundary: >-
      An email that is only an artifact is still not the artifact. A sheet in an
      inbox cannot be re-issued, cannot be exported to the three share ratios,
      and dies with the mailbox. Issued mail is the NOTICE of issuance —
      typeset like the thing it reports — and always links to the artifact.
    real-client-tested: >-
      CLOSED 2026-08-28 — the one item in this system that could not close from
      inside the toolchain, and it did not: a person authorised it, a person
      sent it, and a person looked at it in the client. All three templates
      went to a real inbox through the app's own `react:` render path — the
      same path inngest/services/email.ts uses in production, so what was
      checked is production's output rather than a parallel render.
      WHAT HELD, and each of these had a specific failure mode behind it:
        - the CTA's INK label on the Momentum plate, one value in both schemes
        - the indigo step badges SWITCHING under inversion rather than
          darkening — the one with real teeth, since navy on the inverted
          sheet measures 1.43:1
        - THE ISSUANCE BLOCK INCLUDING THE DOUBLE RULE, which this note used
          to predict would be the first thing Gmail Android took. It survived.
      The prediction was the reason to test and it was wrong in the good
      direction. Recorded as a result rather than deleted, because "we
      expected this to break and it did not" is the finding — the next person
      to touch the issuance block should know it has been tested in-client,
      not assume it is fragile and design around a hazard that is not there.
    the-email-mark-is-a-third-variant-and-the-non-text-floor-is-why: >-
      RATIFIED 2026-09-10, sanctioning what is already published rather than
      replacing it. assets/ carries the correct scheme-paired SVGs
      (mark + mark-cutout, wordmark + wordmark-cutout) and NONE OF IT IS
      USABLE HERE: they are SVG, which Gmail and Outlook strip, and they are
      not published under a fetchable URL. What is published is logo.png and
      wordmark.png — a single mid-grey file on a transparent field, serving
      both grounds, which is precisely what "a mark is not scheme-agnostic
      and there is no single file that serves both" says cannot exist.
      IT EXISTS BECAUSE A MARK IS NOT TEXT, AND THAT IS THE WHOLE RULE. Hard
      rule 17 puts a graphical object at a 3:1 non-text floor, not 4.5:1.
      Measured, the published grey lands 3.26:1 on the light viewport and
      4.65:1 on the dark — LEGAL ON BOTH, in a window that exists only
      because the bar is 3:1. No text colour has such a window, which is why
      the ink/cutout pair is right everywhere else in the system and wrong
      here. The single file survives by being neither ink nor cutout, and
      that is a derivation, not a loophole.
      AND THE PAIRED ROUTE IS WORSE IN THIS TRANSPORT, which is the second
      half of the argument: swapping images by scheme works in Apple Mail
      and FAILS IN GMAIL, so a scheme-paired export trades a mark that is
      legal in every client for one that is optimal in some and broken in
      the rest. Correctness in the worst client governs here.
      THE MEASUREMENT STILL WORTH TAKING: 3.26:1 clears the floor by 0.26,
      which is thin enough that any future darkening of the light viewport
      breaks it. One step darker on the grey buys light headroom while
      staying legal on dark — render it before assuming the published value
      is the best one in the window rather than merely inside it.
      ASSET-SIDE FOLLOW-UP, not a spec question: assets/ should carry this
      variant and its README should name it, so the next person does not
      rediscover it by finding a URL that works.
      A SECOND INSTANCE, SAME ARGUMENT — added 2026-09-10.5: the header's
      seal-check icon (Phosphor SealCheck, rasterized) is one tone, slate-500,
      read off the published file's pixels. A PNG cannot switch by scheme,
      and on this ramp slate-500 is the only step clearing the 3:1 non-text
      floor on both viewports — 4.04:1 light, 3.75:1 dark; one step either
      way fails the other scheme. The window is the one the mark uses. It
      is an icon, not the seal: the emboss rules do not reach it.
    open: >-
      Tables, forms, loading states and Spanish are still unaddressed under
      §3.8.

# --------------------------------------------------------------------------
# SURFACES — the five rooms of the same civic building, mapped to the four
# registers above. Each surface carries its own PROSE, examples and accent
# list; its tokens come from its register. Where a surface's tokens and its
# register disagree, the register wins — that disagreement is a bug.
# --------------------------------------------------------------------------
surfaces:
  reading-room:
    register: live                  # merged with commons 2026-08-02, audit §3.5
    purpose: "Conversations, chatbot research, AI dialogue."
    mental-model: "Dialogue in session. A transcript unfolding in real time."
    lead-family: sans
    heading-family: serif
    default-material: material-thin
    canvas: none                    # stays on aurora; a dialogue is not a document
    motion-posture: static          # CORRECTED 2026-08-02. Streaming text is
                                    # content ARRIVING, not interface moving —
                                    # it obeys none of the bloom/accrual
                                    # mechanics. "generous" here was a
                                    # contradiction with motion.rules, which
                                    # sanctions named surfaces only.
                                    # See motion.rules.
    rhythm: loose-vertical
    column-width: "max-width 48rem (3xl)"
    palette-emphasis: "Primary (Midnight Indigo) for user contributions and for inline citations — a citation is a trail into a source. Secondary-text heavy."
    skeuomorphic-accents: []        # intentionally digital — a dialogue, not a document
    examples:
      - conversation view (/conversation/:id)
      - conversation starter hero
      - inline AI analysis embedded in other surfaces
  archive:
    register: reading
    purpose: "Bill pages, statute references, primary-source legal documents."
    mental-model: "The stacks. A document with authority, meant to be read carefully."
    lead-family: serif
    heading-family: serif
    mono-family-presence: high      # bill numbers, statutory citations, line numbers
    default-material: material-regular
    canvas: paper-cream             # bill text sits on opaque warm parchment
    motion-posture: static          # documents do not dance
    rhythm: dense-hierarchical      # title → sponsors → summary → text → history → votes
    column-width: "measure.body for body text, wider grids for metadata"
    palette-emphasis: "Semantic status (success / warning / danger). Rubber-stamp for state — action green for enacted, slate for procedural, amber for vetoed. Slate ink for everything else."
    skeuomorphic-accents:
      - "rubber-stamp status badge (ENACTED / VETOED / IN COMMITTEE / PASSED HOUSE)"
      - "[proposed] postmark-style introduction-date stamp"
      - "[proposed] jurisdiction seal watermark at 8–12% opacity behind the header"
      - "[proposed] ruled-line bill text with [proposed] marginal line numbers (IBM Plex Mono, tertiary) — one artifact, demoted together 2026-08-02"
      - "§ section markers rendered at full serif weight"
      - "amendment redlines: strike-through for deletions, underline for insertions"
      - "progress-ribbon for bill journey"
      - "[proposed] lapel-pin avatars for sponsors (alternative to wax-seal monogram)"
      - "roman metadata for provenance ('started by X', 'representing Y') — metadata is never italic"
    newcomer-lede:                # audit §3.1, resolved 2026-08-01
      required: true              # every bill page has one; not optional chrome
      role: role-lede             # serif, --serif-text, 1.25rem/1.55, measure-lede
      position: "Directly beneath the bill title, ABOVE provenance metadata and above the progress ribbon."
      content: "One sentence, second person, present tense: what the bill would do to the reader. Then three facts — who it affects, where it stands, who represents them — then exactly one action."
      register: >-
        The Archive's type, plainly written. The lede is not a second
        typographic voice; a sans 'plain' role was designed and rejected
        (see CHANGELOG 2026-08-01). Hierarchy does the work the family was
        being asked to do.
    long-statute: >-
      RATIFIED 2026-11-04, decided by Jason 2026-10-30 from preview/law-long.html
      (26 U.S.C. § 501: 12,079 words in 18 subsections), three choices each
      rendered as a pair, both schemes, 390 and 1440. A SECTION TOO LONG TO
      READ IN ONE PASS FOLDS ON THE PAPER AT EACH SUBSECTION: marker, heading
      and length always shown; a paragraph with no heading folds to its first
      line. (1) IT OPENS AT (a) AND AT THE CITED UNIT, the rest folded — a
      reader arriving from a citation lands on it, and a reader arriving cold
      starts where the statute does; all-folded lost. (2) THE STATUTE'S OWN
      HEADINGS ONLY: no summary line we write beside them in v1. An "In brief"
      card of one-line summaries lost; at 390 it pushed the cited unit down
      by about 1,600px. (3) BELOW 64rem THE FIRST MODULE AFTER THE TEXT
      OPENS AND THE REST ARE ONE CARD OF LINKS, rather than every module as
      a fold. Open in RATIFY.md: the disclosure control's own entry, which
      fold apparatus sits on the paper and which on the aurora, and whether
      Expand all is committed-state feedback.
    examples:
      - bill detail (/oversight/:jurisdiction/bill/:bill)
      - bill text viewer
      - bill list (/oversight/bills)
      - jurisdiction landing pages
  writing-desk:
    register: writing               # NOT merged with receipt — see registers
    purpose: "Composing letters to representatives, call scripts, letters to the editor."
    mental-model: "Sitting down to write. Authoring a correspondence that will be delivered."
    lead-family: serif              # produced content is a letter; it should look like one
    heading-family: serif
    default-material: material-regular
    canvas: paper-parchment         # the composition canvas is aged-paper opaque
    motion-posture: minimal
    rhythm: centered-prose-column
    column-width: "measure.body — a letter is a letter"
    palette-emphasis: "Action green on the Send / Seal / Publish button. The blind-embossed seal appears once, on the post-send confirmation, and carries no pigment — the letter is now an issued artifact. Everything else slate ink."
    skeuomorphic-accents:
      - "[proposed] faint horizontal ruling at line-height (4% black) on the letter canvas"
      - "[proposed] folder-tab step markers for the composition flow"
      - "[proposed] signature line with dotted rule and printed-name label beneath"
      - "[proposed] wax-seal confirmation stamp animation on Send (fades in, no bounce)"
      - "[proposed] envelope preview with postage-corner treatment on sent state"
      - "recipient address block formatted as letterhead"
      - "italic serif opening salutation ('Dear Senators & Representatives,')"
    examples:
      - action composer (/action/*)
      - letter preview / editing
      - call-script view
      - letters-to-the-editor composer
  receipt:
    register: issued                # NOT merged with writing-desk — see registers
    purpose: "Post-action confirmations — certificate-style artifacts issued after a civic action completes (letter sent, petition signed, bill tracked, vote recorded)."
    mental-model: "The receipt. The artifact you keep proving you did the thing. A diploma issued by a phone."
    lead-family: serif
    heading-family: serif
    mono-family-presence: medium    # ledger numbers, dates, place codes
    default-material: paper-cream
    canvas: paper-cream             # opaque parchment — this is an issued document
    motion-posture: arrival         # one moment of celebration on issuance, then static
    rhythm: centered-certificate    # wider than tall, like a diploma or banknote
    rhythm-note: >-
      CORRECTED 2026-08-02 (audit §3.7). The Receipt is TWO artifacts, not one
      shape: the artifact the user keeps is portrait HTML on the device it was
      issued to; the artifact the user shares is a rasterised image, and only
      that one is landscape. "A diploma issued by a phone" has to be issued AT
      the phone.
    screen:
      format: html                # live, selectable, linkable, keepable
      geometry: "portrait-native, single column, max-width 34rem"
      canvas: paper-cream
      motion: bloom-at-issuance
      note: "The 56rem landscape column is retired from the screen entirely. It survives only in the export family below."
    export:
      format: raster              # PNG image assets — never live HTML
      why: >-
        Production already ships this: people are given images, in three
        aspect ratios, because the platforms they share to crop differently.
        The system documents it rather than inventing something else.
      ratios:
        - "tall — 1080 × 1920 (9:16), stories and status"
        - "square — 1080 × 1080 (1:1), feeds"
        - "wide — 1200 × 675 (16:9), link previews and timelines"
      authoring: >-
        Each ratio is authored at its 1× pixel size and rendered at 2×, so
        type is set in real pixels and never scales below the 12px floor.
        Never produce a ratio by scaling another one.
      mandatory: "place-of-issue caption · title · ledger number · emboss · guilloche top and bottom"
      droppable: "the attribution line ('Issued to …') may be dropped at the wide ratio only"
      constraints: >-
        Paper is full-bleed in every export — the emboss has nothing to press
        into otherwise. No glass, no backdrop-filter, no aurora, no motion:
        a raster has no bloom. The emboss is never smaller than 44px at 1×.
    column-width: "max-width 34rem portrait on screen; the 56rem landscape proportion lives in the wide export only"
    palette-emphasis: >-
      Restraint everywhere, including the moment of issuance. The seal is a
      blind emboss and carries no pigment at all, so the finished Receipt has
      exactly one coloured mark on it: the signature. Aurora intensifies to its deepest stop
      for the celebration arrival. Otherwise palette-pure — no synthwave,
      no magenta, no off-system gradients. The receipt earns its glow by
      meaning, not by sparkle.
    skeuomorphic-accents:
      - "guilloche line-work border (top + bottom — the unmistakable issued-document signature)"
      - "place-of-issue caption (jurisdiction · date · session) in IBM Plex Mono"
      - "numbered ledger entry (e.g. 'SIGNER NO. 2,301', 'LETTER NO. 14,508')"
      - "[proposed] signature line with optional uploaded user signature"
      - "[proposed] wax-seal stamp at lower-right corner"
      - "[proposed] postmark with issue date in the header band"
      - "italic serif attribution ('Issued to / on behalf of')"
    motion-discipline: >-
      The issuance moment is the single time motion is generous on a
      Receipt. The certificate fades and scales in (250–400ms ease-out),
      the wax seal lands last with a subtle shadow drop. After that, the
      surface is static — receipts do not pulse, animate, or shimmer.
    examples:
      - "letter-sent confirmation (post-Writing Desk)"
      - "petition-signed certificate"
      - "'you tracked this bill' attestation"
      - "vote-recorded receipt"
      - "shareable civic-action card (downloadable / linkable)"
  commons:
    purpose: >-
      Asks, co-signs, candidate responses, endorsements, vote-pledges —
      the public, collective, accountability surface.
    mental-model: >-
      The public square. Where one person's demand becomes a district's,
      and where candidates answer on the record. Freedom of assembly and
      the right to petition, rendered as product.
    lead-family: sans              # present tense — live and social, not an archived document
    heading-family: serif          # on the ask's own page, where its title stands on the canvas; an ask title inside a card is apparatus, role-ui-heading (typography.serif-belongs-to-the-canvas)
    default-material: material-thin
    canvas: none                   # stays on aurora — the Commons is live and public, never an artifact
    motion-posture: accruing       # the one surface besides Receipt where motion is permitted
    rhythm: feed-and-roll          # a vertical feed of asks; within an ask, a roll of co-signers
    column-width: "max-width 48rem for the feed; rolls, tallies, and meters may expand wider"
    palette-emphasis: >-
      TWO accents, not three. Midnight Indigo for your trail. Momentum green
      for everything else that matters here — your own intent AND the crowd's:
      co-signs, endorsements, counts climbing. They are one
      colour on purpose; signing IS joining. Fill carries the difference: a
      filled green plate means DO THIS, an unfilled green mark means THIS
      HAPPENED.
    skeuomorphic-accents:
      - "signature roll — co-signers accumulate as a roll of names/avatars (the petition-sheet artifact)"
      - "on-the-record entry — a candidate response as a dated ledger line (position · bill · date), in neutral ink with no leading mark (registers.live.palette-rule)"
      - "tally — live count in IBM Plex Mono tabular-nums; the one number meant to be watched, not read"
      - "district threshold meter — an accruing slate bar that turns emerald when a district reaches its threshold (color.action.climbing-is-slate-threshold-is-green)"
    motion-discipline: >-
      Momentum motion must reflect REAL aggregate state — a count that
      actually rose, a co-sign that actually landed, a threshold actually
      neared. Never decorative, never an idle loop. The aurora may warm up
      to ~10% chroma toward emerald as a threshold approaches, then holds
      at the new level (it does not pulse). Distinct from the Receipt's
      one-shot bloom: the Commons ACCRUES; the Receipt is ISSUED.
    examples:
      - asks feed (/asks)
      - ask detail with co-signer roll
      - candidate response / position card
      - endorsement + vote-pledge
      - campaigns strip
    known-divergence-legislator-notification: >-
      SPEC AHEAD, recorded 2026-10-11, decided by Jason. Notifying an ask's
      legislators when it crosses the public-count threshold is a PLANNED
      product behaviour, so a threshold is a goal that changes what the
      product does, and the share loop's goal-bar exception covers it. The
      ask-rail artboards 3A/3B/3C ("…before your legislators are notified")
      draw that intended state. PRODUCTION DOES NOT SEND IT: canSeeAskCount
      compares the ask's national count against PUBLIC_COUNT_THRESHOLD, and
      no notification path exists. UNTIL IT SHIPS, NO SHIPPED CAPTION NAMES
      THE NOTIFICATION — a caption may not promise what the product does
      not do. Not decided here: whether the threshold is per district, as
      the artboards draw it, or per ask, as production counts.

# --------------------------------------------------------------------------
# TACTILE ACCENTS — the rules that govern skeuomorphic detail.
# Tactile accents are garnish, not wallpaper. The system is primarily flat,
# translucent, and modern. Tactile references appear sparingly and only
# where they communicate meaning.
# --------------------------------------------------------------------------
tactileAccents:
  rule: >-
    A tactile accent must reference a real civic artifact (rubber stamp,
    embossed seal, signature line, postmark, ruled statute page,
    jurisdiction seal, envelope) AND serve a communicative purpose (status, authority,
    confirmation, identity). Ornament without meaning is forbidden.
  register: >-
    Accents are drawn in a 2026 register — vector-constructed with slight
    imperfection, never photographic. Textures stay below 4% noise.
    Ink-break on stamps is subtle (≤ 15% alpha variation). Paper grain
    is monochromatic and barely perceptible.
  dont:
    - "No drop-shadow faux-3D (iOS 6 skeuomorphism is a museum piece)."
    - "No gradient bevels, inner glows, or drop-shadow depth faked on a flat element. This is NOT a ban on the blind emboss: the canonical wax seal IS an emboss. As written this line forbade it from 2026-08 until running the promotion gates caught the conflict. What is forbidden is fake depth on something that is not paper; what is sanctioned is a real press into a real paper canvas."
    - "No American-flag accents, eagle icons, or other nationalist iconography — civic is not partisan. Scoped 2026-08-31: this bans DECORATION. A jurisdiction's own flag or chamber seal at badge scale, identifying that jurisdiction's records, is sanctioned — see Icons → Jurisdiction identity marks."
    - "No photographic paper textures. Grain is procedural and monochromatic."
    - "No tactile accent without meaning — ornament is forbidden."
  # ------------------------------------------------------------------------
  # CANONICAL — three accents. Built, enforced, and safe to reach for without
  # asking. EVERY entry here carries `owner:` and `implementation:`. A
  # canonical entry without both is a bug — see `promotion.evidence`.
  #
  # The inventory was cut from twelve to four in 2026-08 because
  # documented-but-unbuilt is the worst state a component can be in. But the
  # cut was made from the document, not from the code: when the gates were
  # finally RUN against resistbot/voyager on 2026-08-02, six of thirteen
  # statuses were wrong in both directions. Three "canonical" accents had no
  # implementation at all (wax-seal, ruled-page, signature-line — demoted
  # below); two "proposed" accents were shipped and load-bearing (guilloche,
  # progress-ribbon — promoted here). See `explorations/Running the Gates.html`.
  # ------------------------------------------------------------------------
  canonical:
    rubber-stamp-status:
      description: "Rubber-stamp treatment for bill status on Archive surfaces."
      geometry: "Rectangular border, 2px stroke (`ring-2 ring-inset`), 2–4° rotation applied via inline transform so each render lands at a deterministic angle per status."
      typography: "role-label-caps — the status stamp is one of its two sites (typography.chrome-sites-are-closed)."
      ink-break: "Alpha noise 0–15% varying across the mark. Clean geometry."
      when: "Bill detail page, sits adjacent to the title row. One stamp per bill."
      vocabulary: >-
        RATIFIED 2026-11-09, decided by Jason. A stamp's word and register
        come from ONE MAP PER RECORD KIND, wherever that record's status is
        stamped (bill page, law page, a card, an MCP App widget), never from
        a source's free-text label. Bills: the shipped RubberStamp map
        (enacted, vetoed, procedural, dead; e.g. "Enacted" in the enacted
        register). A bill that has passed one chamber stamps that chamber,
        "Passed House", "Passed Senate" (a state's own chamber names), in
        the procedural register, and list rows and counts use the same
        words; the ribbon's marker stays "Chamber passed", which fits
        either. A bill both chambers have passed, not yet signed, stamps
        "Passed Congress" (a state bill: "Passed legislature"), procedural.
        Clerk's terms ("Engrossed", "Enrolled") are never shown.
        A resolution that is adopted stamps "Adopted" in the
        enacted register, never "Enacted": it is the resolution's
        successful end, and its ribbon is complete. Law units: active "In force" (enacted register), repealed
        and expired (dead), reserved, pending "Not yet in force",
        transferred and omitted (procedural), as `preview/law-pages.js`
        renders them; a renumbered or transferred unit the data marks
        superseded stamps "Superseded" (procedural) and names its new
        location beside the stamp. A sitting member: "Incumbent", neutral register
        (--text-secondary), as voyager's politician page. A word that is
        not in a map is a missing entry in the map, not a coinage for
        one surface. On a card the stamp is bare `role-label-caps` in its
        status ink, with no ring and no rotation; the geometry above is the
        bill and law pages' (Governance, “A hosted card's shape”).
      owner: "Jason — head of product & design, The Governance Company"
      colors: "Green ink for positive status (enacted, signed) — per color.action.fill-rule-which-green that is --ink-success (color.green-ink-is-one-token), NOT action green on light, which is 2.62:1 as text. Success and action are one hue, so a red ENACTED would contradict the palette; slate-700 for procedural (in committee, introduced, engrossed, enrolled); warning amber-700 for vetoed; danger red (--color-danger) only for truly dead/failed. On paper in the dark room the same tokens carry darker values (color.lamp-lit-paper-inks); a stamp writes no dark variant there. Oxblood left the stamp palette in 2026-08. CORRECTED 2026-08-28: this field said \"action green\" flat, which the 08-28 which-green ratification forbids as ink."
      implementation: "app/(data)/oversight/[jurisdiction]/bill/[bill]/components/RubberStamp.tsx"
      divergence-resolved: >-
        CLOSED 2026-08-28. This entry recorded oxblood (`text-red-900`) shipping
        for enacted/signed and called it Spec ahead. The code migrated:
        RubberStamp.tsx now ships success ink on light and action under
        inversion, which is the which-green rule applied. The divergence is
        gone and the record is deleted rather than softened — a resolved
        divergence left standing teaches the next reader that none of the
        others can be trusted either.
    guilloche:
      owner: "Jason — head of product & design, The Governance Company"
      description: >-
        Engraved-line-work border in the tradition of banknotes, diplomas,
        stock certificates, and passports. The visual signature of an
        *issued document* — a piece of paper that proves something
        happened. Used exclusively on Receipt surfaces.
      promoted: >-
        2026-08-02, the first accent ever walked through `promotion.gates`.
        It had cleared IMPLEMENTATION, SPECIMEN and PURPOSE since before the
        gates were written; the only thing it lacked was a named owner, which
        is what had blocked every accent in the inventory.
      geometry: >-
        Two horizontal bands at top and bottom of the receipt artifact,
        drawn as overlapping low-amplitude sine waves at varying phases.
      density: >-
        20–40 lines per band, stroke 0.5–0.75 px, slate-700 at 20–30%
        opacity. Bands are 24–40 px tall on standard-size receipts.
      rules:
        - "PROCEDURAL ONLY — generate via SVG path or CSS pattern at the width the band is rendered at. Never import one fixed drawing and scale it."
        - "Used only on the Receipt surface. Never on Reading Room, Archive, or Writing Desk."
        - "Density tuned to mid-band: too dense reads as Federal Reserve cosplay; too sparse reads as decorative trim."
        - "Color stays inside the Living Document palette — slate-700 ink, never magenta or synthwave gradient lines."
      why-procedural: >-
        The rule used to justify itself as legal risk (do not trace a real
        banknote) and laziness. Both are true and neither is the reason. The
        reason is STROKE WEIGHT: a band authored once and scaled to fit takes
        its stroke weight with it. Production imports an 800×44 SVG and scales
        it, so the specified 0.6px engraving renders at 0.29px on a 390pt
        phone — under a device pixel at 1×, where the band greys into a smear.
        This is the Receipt's own history repeating: the ledger number reached
        5px the same way (audit §3.7). A procedural band is redrawn at its
        rendered width and its stroke is constant everywhere.
      when: "Top and bottom borders of every Receipt-surface artifact."
      implementation: "components/receipt/GuillocheBand.tsx (+ .stories.tsx)"
      specimen: "preview/brand-guilloche.html"
      owed: >-
        The shipped implementation is a scaled raster-style import and violates
        `rules[0]`. Promotion was granted on the artifact existing, not on it
        being correct; the redraw is owed. Do not close this by relaxing the rule.
    progress-ribbon:
      owner: "Jason — head of product & design, The Governance Company"
      description: >-
        Horizontal ribbon progress indicator for bill journeys
        (introduced → chamber passed → final passage → complete). Thicker
        and more physical than a standard UI progress bar — evokes a
        filing strip or stamp-progression sheet.
      promoted: >-
        2026-08-02. Shipped in four call sites with two variants, a story and
        a specimen, and had been labelled `proposed` the whole time. Nobody
        had ever nominated it; the spec nominated guilloche instead, on the
        strength of how interesting it was rather than what existed.
      steps: >-
        RATIFIED 2026-11-09, decided by Jason. Four steps for every bill in
        every jurisdiction: Introduced, Chamber passed, Final passage,
        Complete. The ribbon claims only steps that happened, and most
        legislatures, Congress among them, have no prefiling, so a reached
        Prefiled step was untrue on nearly every bill. A bill not yet
        introduced draws an empty ribbon and its stamp says “Prefiled”. A
        source's milestone label ("Passed both chambers", "Became law") is
        data mapped onto a step, never a marker. Every width draws the same
        steps; only the marker row collapses (below-width).
      height: "8px"
      rounded: "full per segment, 1px gap between segments"
      tokens: >-
        RATIFIED 2026-10-12. The fills are tokens, light and dark:
        --ribbon-completed, --ribbon-active, --ribbon-track. Success and
        failure take the semantic tokens. A consumer paints the tokens, never
        a slate step.
      fill-track: "--ribbon-track"
      fill-active: "--ribbon-active, the strongest fill, static. RATIFIED 2026-10-11: the active segment does not pulse — motion is never an idle loop (motion)."
      fill-completed: "--ribbon-completed, one step below active"
      fill-success: "--color-success / --color-success-soft (dark) — entire bar"
      fill-failure: "--color-danger / --color-danger-soft (dark) — only the segment where the bill died"
      on-paper: >-
        RATIFIED 2026-10-11, decided by Jason; scoped 2026-10-12. WHERE a
        ribbon sits on paper, which stays light paper in both schemes
        ([data-paper]), it TAKES THE LIGHT FILLS IN BOTH — [data-paper]
        resets the --ribbon-* tokens. The dark fills on light paper put the
        middle fill near 2.4:1 against it, the light fills near 4.3:1.
        THE TRACK IS GROUND, NOT A BOUNDARY: it fails 3:1 on every ground
        and is exempt like a material's edge (materials.material-chrome.edge)
        — the segments and their labels carry the status.
      below-width: >-
        RATIFIED 2026-10-12, decided by Jason; replaces the 2026-10-11 "no
        narrow form". A MARKER NEVER WRAPS (RATIFIED 2026-10-16, decided by
        Jason): a two-line marker made the row busy, and a bill's status is
        not something a reader needs in full every time the page opens. The
        row holds only while every segment is as wide as its widest marker,
        and a marker may be two words ("Chamber passed").
        Below that, the row gives way to ONE caption: the active step in
        role-metadata-sans at primary ink and --sans-semibold, its date
        beneath in role-metadata-sans, centred. The switch is the ribbon's
        own width — a container query at 38rem of ribbon — not a viewport
        breakpoint. 38rem IS A DELIBERATE MARGIN (measured 2026-10-16 on
        production's markers in role-metadata-sans): the segments are equal,
        so the widest marker in any state governs, and "Chamber passed" as
        the active marker in semibold set the segments and the 1px gaps at
        about 37rem, measured on the former five-step ribbon; four steps
        set narrower. The extra rem absorbs a wider label or a font fallback.
        Phones and small tablets take the caption; the row shows where the
        ribbon has 38rem.
      dark-ladder: >-
        RATIFIED 2026-10-16, decided by Jason; reorders the 2026-10-12
        ladder. ACTIVE IS THE STRONGEST FILL, completed the middle, the track
        the faintest, in both schemes: the ribbon's loudest mark says where
        the bill is now. Under the 2026-10-12 order the dark completed
        segment was near-white and the loudest thing in the bill header,
        and the present step read second. Dark --ribbon-active takes
        --text-nav-active's value. The two values swapped tokens and did not
        change, so the measured steps hold: the strongest fill about 8:1
        against the ground and 2.7:1 (dark) and 3.4:1 (light) from the middle.
      contrast: >-
        RATIFIED 2026-10-12. THE SEGMENTS ARE NOT HELD TO 3:1. The middle
        fill (completed, since 2026-10-16) sits near 2.3:1 on the light
        aurora and near 3:1 on the dark one; the marker row (or the narrow
        caption) and the RubberStamp both name the status, so the fill is a
        redundant cue, like the track.
      markers: >-
        role-metadata-sans, sentence case, centred beneath each segment
        (typography.uppercase-has-two-homes, chrome-sites-are-closed). The
        active marker takes primary ink at --sans-semibold. RATIFIED
        2026-10-16: at role-caption in secondary ink the markers were too
        faint to name the steps.
        Earlier versions added a 2px tick mark above each label, but
        segments + labels alone are sufficient to encode the milestone
        positions; the ticks were a third graphic claim on the same
        row and read as redundancy.
      status-redundancy: >-
        The ribbon renders status alongside a RubberStamp that spells
        out the same value (ENGROSSED / ENROLLED / VETOED / ENACTED).
        Do not also caption the ribbon with "{status} on {date}" — the
        stamp + active segment + label already encode the status. The
        narrow form is the exception: its caption IS the marker row
        (below-width). The *date* is real new information; render it in
        role-metadata-sans beneath the active marker, the same voice as the
        marker it dates (typography.notes.a-heading-belongs-to-whoever-it-works-for,
        "apparatus ink is sans"), not as a chrome
        caption.
      failure-honesty: >-
        All failure statuses fuzzy-match to one terminal step, so the stage
        of death is not known. Production renders a single red pin at the
        first segment and replaces the milestone row with one caption rather
        than implying progress through unverified stages. Keep this when the
        stage is unknown. When the record names the step a bill reached
        (RATIFIED 2026-11-09, decided by Jason), the reached steps keep
        their fill and the red takes the step where it stopped
        (fill-failure).
      variants:
        ribbon: "8px segmented bar + role-metadata-sans marker per step. Used on bill detail pages."
        compact: "Mini-bar (h-2) without milestone labels. Used in bill list tables."
      when: >-
        Archive bill detail pages, in the header ON THE AURORA
        (BillDetailHeader), above the paper. Production ahead, recorded
        2026-10-12: the header's chrome rows sit outside paper. The compact
        variant runs in bill lists and attachments.
      implementation: "app/(data)/oversight/bills/components/bill-status-progress-bar.tsx"
      specimen: "preview/progress-ribbon.html"

  # ------------------------------------------------------------------------
  # PROPOSED — described, not sanctioned. Do NOT ship one of these from the
  # spec alone. Each must clear `promotion.gates` first. A surface's
  # skeuomorphic-accents list marks these entries [proposed].
  #
  # EVERY entry here carries `blocked-on:` naming the gate it is stuck at.
  # An entry with no `blocked-on:` is a bug — see `promotion.evidence`.
  # ------------------------------------------------------------------------
  proposed:
    postmark:
      blocked-on: IMPLEMENTATION
      description: "Introduction-date stamp on bill pages."
      geometry: "Circular or date-roller rectangle. Slight rotation (2–6°)."
      typography: "IBM Plex Mono, uppercase. Jurisdiction abbreviation curved above; date straight below."
      ink-break: "Moderate — postmarks are imperfect by nature."
      when: "Near the top of a bill page. One per bill."
    jurisdiction-seal:
      blocked-on: PURPOSE            # the form is undecided, not just unbuilt
      description: "Jurisdiction seal as background watermark on bill pages."
      placement: "Centered behind the document content, on the paper-cream canvas (not on aurora chrome). The seal is what the document is *printed on* — it sits behind the title block."
      opacity: "5–8% — paper provides its own background contrast. Visible on inspection, invisible to scan."
      form: "Pending custom design. Earlier iterations tried (1) the JurisdictionFlag SVG passed through `saturate-0`, which read as a chromatic decal because flags are graphic-rectangular even when desaturated; and (2) a generic capitol-dome circular seal, which read as decorative ornament rather than civic mark. Both were pulled. The right form needs to dissolve into the cream paper as background ink, not compete with content as artwork. SCOPE (2026-08-31): this 'pulled' verdict is about the WATERMARK use only — badge-scale jurisdiction identity marks are separately sanctioned (Icons → Jurisdiction identity marks) and were once wrongly removed on the strength of this entry."
      status: "Implementation removed; design TBD. Its absence is deliberately commented in production (BillContentSection.tsx) — the one entry in this inventory the system has always been honest about."
    line-numbers:
      blocked-on: IMPLEMENTATION     # blocked with ruled-page; they are one artifact
      description: "Statute-style line numbers in the left margin."
      typography: "IBM Plex Mono 12px, tertiary text"
      alignment: "right-aligned in a 2rem gutter"
      when: "Bill text viewer only. Numbers reset per section."
      counts: >-
        RATIFIED 2026-10-11. A number counts SOURCE lines — the enrolled
        bill's lines — not visual lines. A line that wraps keeps its one
        number on its first row and its continuation rows are unnumbered.
        That is how a statute is cited ("page 2, line 14"), and a number
        that moved with the viewport could not be cited at all.
    ruled-page:
      blocked-on: IMPLEMENTATION
      demoted: >-
        2026-08-02, from canonical. There is no ruled-page implementation and
        there never was. Its only trace in production is a comment inside the
        `paper-cream` utility — "Pairs with ruled-page and line-numbers per
        spec" — a canonical accent cited in the codebase as though it existed.
        Canonical has to mean built or the next contributor ships their own
        ruling. Ships with line-numbers when it ships.
      description: "Faint horizontal ruling behind serif body text on statute views."
      stroke: "rgb(0 0 0 / 4%) / rgb(255 255 255 / 4%)"
      spacing: "line-height (every text baseline)"
      when: "Bill text canvas, Writing Desk letter canvas."
    wax-seal:
      blocked-on: IMPLEMENTATION
      demoted: >-
        2026-08-02, from canonical. The blind emboss is not built. What ships
        on the Receipt (`AmendmentEmblem.tsx`) is the brand mark at 40% opacity
        in `mix-blend-multiply` — a watermark, nearer the proposed
        jurisdiction-seal than the accent it was filed under. The emboss is
        still the right design; it is just not a fact yet. Do NOT let the
        watermark become the seal by default.
      description: "A blind emboss — the seal is PRESSED into the paper, with no ink at all. ISSUED ARTIFACTS ONLY: the post-send confirmation, the Receipt, an envelope's postage corner. Not on avatars (those are Midnight Indigo) and never in persistent chrome. It needs paper beneath it; an emboss has nothing to press into on glass."
      geometry: "Full circle with an inner rule (the die's raised border), monogram at centre. Everything is the paper's own surface — highlight up-left, warm shadow down-right."
      monogram: >-
        The monogram OWNS ITS PROPORTIONS — it does not inherit the ceremonial
        text register, and this was a real bug until 2026-08-13. A die is drawn
        to fill a circle, so the glyph size is a function of the die, not of
        whatever the body copy's widest preset happens to be. MEASURED at the old
        settings (26px, inheriting the ceremonial preset): the A spanned 24.9px
        inside a 63.8px inner rule — 39%, a monogram rattling around in its own
        seal. Under Readex's HEXP 100 it filled far more, which is the whole
        reason the spec art read wider than the render. Now sized to ~54% of the
        inner rule at every size (36px on the 84px die, 24px on --sm, 44px on
        --lg), at an explicit "wdth" 125. Letter-spacing is ZERO: on a single
        glyph, tracking is pure trailing space, so the 0.06em it used to carry
        shoved the letter left of the die's centre.
      ink-break: "None. There is no ink."
      minimum-size: "44px. Below that the highlight and shadow stop resolving as one pressed form and the seal reads as a smudge. On portrait the emboss sits INLINE WITH THE SIGNATURE RULE rather than in a far corner: a notary presses over the signature, not beside it."
      when: "Post-Send confirmation on Writing Desk; the Receipt."
    signature-line:
      blocked-on: IMPLEMENTATION
      demoted: >-
        2026-08-02, from canonical. No dotted rule or printed-name label
        exists anywhere in the product. Running the gates also surfaced what
        looked like a contradiction — the Receipt renders typed names in the
        script face, which this entry's old rule appeared to forbid — and the
        answer went the other way: production was right, and the rule was
        aimed at a different worry. See `signature.definition`. What is left
        here is a genuinely separate artifact: the DOTTED RULE at the close of
        a composed letter on the Writing Desk, which says *a person signs
        here* on a document that is still being written. The Receipt records
        an act already taken; the letter's rule anticipates one.
      description: "Horizontal dotted rule with 'Your Name' label below."
      stroke: "dotted 1px rgb(0 0 0 / 30%)"
      label: "the printed name, role-metadata, centred under the rule (registers.issued.signature)"
      when: "Writing Desk — end of composed letter, preview mode."
      optional-user-asset: >-
        Users may upload a signature image (PNG with transparency) that
        renders above the dotted rule at ≤ 60px height. Default state is the
        dotted rule + printed name. See `signature` for what the script face
        may and may not render — the short version is that it records an act,
        so it belongs on the issued artifact rather than on the blank rule of
        a letter still being composed.
    folder-tab-step:
      blocked-on: IMPLEMENTATION
      description: >-
        Numbered step marker that juts out of a section header like a
        manila-folder tab. Used for multi-step Writing Desk flows
        (choose destination → choose topic → compose → preview → send).
      geometry: >-
        Rounded-corner polygon jutting 24–32px above the section header
        baseline. The tab is attached to the top-left of its section, not
        floating. Subtle shadow underneath the jut.
      typography: "sans-chrome 16px semibold, centered in the tab"
      color-active: "Midnight Indigo fill with white number — active is where you ARE, which is the trail"
      color-complete: "Action green fill with ink number — complete is a thing that HAPPENED"
      color-upcoming: "paper-cream fill with tertiary-text number"
      rotation: "0 — steps are filed, not stamped"
      when: >-
        Writing Desk composition flows; Archive pages with strongly
        ordered chapters (Title → Sponsors → Text → Votes) may also
        adopt this, but only when the order is semantically load-bearing.
    lapel-pin:
      blocked-on: IMPLEMENTATION     # votizen.svg exists but ships as the Receipt emblem, not as an avatar
      description: >-
        Circular vector illustration avatar for featured civic entities —
        bill sponsors, campaign leads, jurisdiction landing pages. An
        alternative to the monogram avatar, used when the entity deserves
        iconographic rather than monogram treatment.
      geometry: "Full circle, 48–80px. Vector illustration inside with 1px hairline ring."
      ink-break: "None — pins are printed clean."
      when: "Archive sponsor cards, jurisdiction landings, home-page hero."
      forbidden:
        - "No photographic rendering (no chrome, no bevel, no gloss)."
        - "No flag, eagle, or partisan iconography."
        - "No campaign-poster typography inside the pin."
    envelope-preview:
      blocked-on: IMPLEMENTATION
      description: "Envelope-shaped preview of sent correspondence."
      form: "Rectangular card with 3:4 aspect, subtle fold shadow along horizontal center."
      postage-corner: "Small stamp shape in slate ink in upper-right with bill number or campaign ID — permitted because a sent envelope is an issued artifact."
      when: "Writing Desk — post-Send state."

  # ------------------------------------------------------------------------
  # RETIRED — removed from the inventory rather than carried. An accent that
  # cannot state a communicative purpose is ornament, and the system forbids
  # ornament. Recorded here so it is not re-proposed from memory.
  # ------------------------------------------------------------------------
  retired:
    paper-grain:
      retired: "2026-08-02"
      was: "Procedural monochromatic noise overlay (≤ 2%) for the Writing Desk composition canvas."
      why: >-
        Failed the PURPOSE gate, alone in the inventory. Every other accent
        states a communicative job — status, authority, confirmation, identity.
        Grain states atmosphere. `tactileAccents.rule` forbids ornament without
        meaning, and this was the entry the rule was describing.

  # ------------------------------------------------------------------------
  # PROMOTION — the route from proposed to canonical. There was no such
  # route before 2026-08, which is how twelve accents accumulated.
  # ------------------------------------------------------------------------
  promotion:
    rule: >-
      An accent moves from `proposed` to `canonical` only when all four
      gates are met. Meeting three is not a partial promotion; it stays
      proposed. Demotion runs the same way in reverse: an accent whose
      implementation is removed goes back to `proposed` in the same
      change that removes it — never left described as if it exists.
    gates:
      - "OWNER — a named person accountable for the accent, recorded in CHANGELOG.md."
      - "IMPLEMENTATION — shipped in the product. A spec paragraph is not an implementation."
      - "SPECIMEN — a rendered example in preview/, so the accent can be seen before it is used."
      - "PURPOSE — a stated communicative job (status, authority, confirmation, identity) that passes tactileAccents.rule. Ornament without meaning is forbidden."
    owner: "Jason — head of product & design, The Governance Company"    # one owner for the whole inventory; thirteen owners is how you get zero
    evidence: >-
      A STATUS IS A CLAIM, AND A CLAIM CARRIES ITS EVIDENCE. Every `canonical`
      entry must carry `owner:` and `implementation:` naming a real file.
      Every `proposed` entry must carry `blocked-on:` naming the gate it is
      stuck at. An entry missing its evidence key is a bug, and — unlike a
      status typed from memory — it is greppable. Added 2026-08-02, because
      the inventory had gone a full month with statuses nobody could check.
    first-run: >-
      The gates were written on 2026-08-01 and first RUN on 2026-08-02, against
      resistbot/voyager@e3d5242e. Six of thirteen statuses were wrong in both
      directions: three canonical accents had no implementation, two proposed
      accents were shipped and load-bearing, and one failed PURPOSE outright.
      Zero of thirteen had an owner — so OWNER, the only gate that costs
      nothing, was blocking every promotion in the system. A gate nobody has
      ever walked through is not a process; it is a moratorium with paperwork.
      Working file: `explorations/Running the Gates.html`.
    priority: >-
      Guilloche was promoted 2026-08-02 and this recommendation is spent. The
      lesson it left is worth more than the nomination was: guilloche was
      nominated three times in this document on the strength of how
      interesting it is, while the progress ribbon — shipped in four call
      sites — was never nominated at all. An accent's status had been tracking
      HOW MUCH HAD BEEN WRITTEN ABOUT IT, not what existed. That is the exact
      failure the gates were invented to stop, and the spec fell into it about
      the very accent it nominated. Next promotions in line: ruled-page and
      line-numbers together (one artifact, one implementation).
    jurisdiction-seal-note: >-
      The jurisdiction seal is the most evocative entry here and has the
      least design. Two attempts were pulled (a desaturated flag SVG, which
      read as a chromatic decal; a generic capitol dome, which read as
      ornament). It stays proposed with no ship date until someone owns the
      form. Do not improvise one on a bill page in the meantime.

# --------------------------------------------------------------------------
# OPEN QUESTIONS — things the system has NOT decided, kept here so they are
# not accidentally closed by a design decision. Each needs a named owner and
# an answer, not a token. Do not resolve one of these by picking whichever
# rule is more convenient to the change you are making.
#
# Closed 2026-08-02: what-is-a-signature. Production was right — see
# `signature.definition` below.
# --------------------------------------------------------------------------
openQuestions:
  who-writes-the-plain-sentence:
    opened: "2026-08-01, audit §3.1"
    owner: "Tyler — owns the summarization pipeline (named 2026-08-02)"
    status: >-
      OWNED, NOT ANSWERED. The role is filled; the mechanism is not yet
      reconciled with this spec.
    question: >-
      464,269 bills each need one plain sentence. Who writes it? Generated
      then reviewed, generated and labelled, or authored?
    what-is-known: >-
      Lightweight summaries are already generated in code, in `resistbot/deepspace`
      (backend), likely by a small model. The prompt that governs them has
      not been read against this spec. Access to deepspace was requested
      2026-08-02 and had not landed by end of session — repo 404s under
      `resistbot`, `putorti` and `deepvest-ai`, consistent with a pending
      org approval.
    next-move: >-
      Read the generating prompt and hold it against `surfaces.archive.newcomer-lede`:
      one sentence, three facts, one action; second person, present tense;
      no jargon left unglossed. Three outcomes, three different fixes —
      (1) the prompt already encodes the rules, in which case cite it as the
      lede's `implementation:` the way accents now cite theirs; (2) it is
      reasonable but was not written against the spec, in which case
      reconcile and let the spec own the wording; (3) there is no rule, only
      a summarize instruction — in which case the newcomer's voice is an
      UNOWNED DEFAULT written by whoever typed the prompt, which is the same
      shape as the email brand navy and the urgent kind.
    the-stake: >-
      A plain sentence that is WRONG is worse than jargon that is opaque,
      because the newcomer cannot tell. Production answers this for asks —
      the user writes their own title and the subject line is that title
      verbatim — and it does not extend to bills.

# --------------------------------------------------------------------------
# PROFILES · CLERK — the second user of the profile mechanism. Written down
# 2026-08-02, audit §3.8. Clerk needs no new tokens; it needs ours, handed
# over one variable at a time. Same tokens, poorer machinery — a profile.
# --------------------------------------------------------------------------
profilesClerk:
  what-it-furnishes: >-
    Every account, sign-in, and profile form in the product. Our own form
    layer is three utilities (`input-text`, `input-textarea`, `input-label`)
    wrapped by three components so thin they are almost nothing —
    `input.tsx` is 499 bytes. Everything else a user types into is Clerk's.
  mechanism: "Nineteen `--clerk-*` custom properties in globals.css mapping our palette, weights and semantics onto their components."
  the-test: >-
    Session 3's rule, second application: if a transport needs new tokens it
    is a register; if it needs the same tokens rendered by poorer machinery,
    it is a profile. Clerk invents nothing. It is a profile, and writing it
    down here makes the mapping a design artifact instead of nineteen lines
    in a stylesheet that no one reviews.
  correct-mappings: >-
    Primary, neutral and input text all map to Midnight Indigo and the slate
    ramp correctly, and the three font weights (500 / 600 / 700 — restated
    2026-08-27 from the retired 430/497/565 ladder) were taken from the sans
    scale deliberately. This mapping had care in it; it
    simply had no spec to check against.
  divergences:
    warning:
      ships: "yellow-500"
      system: "amber-700 (--color-warning)"
      verdict: >-
        FIXED IN SPEC 2026-08-02. Contradicts a standing rule — amber is
        warning, and yellow is not in the palette at all. The code migrates.
    success:
      ships: "emerald-500"
      system: "emerald-700 (--color-success); emerald-500 is --color-success-soft"
      verdict: >-
        Maps to the FILL value where the INK value is meant. Adopted as a
        deliberate profile value: Clerk renders success mostly as small solid
        indicators rather than as text, where the soft stop is correct.
        Recorded rather than silently kept.
    danger:
      ships: "rose-500"
      system: "--color-danger"
      verdict: >-
        A different red from the only red the system has left. Adopted as a
        deliberate profile value — Clerk's danger is inline validation on
        their lighter input grounds. Recorded rather than silently kept.
  material-note: >-
    Clerk inputs are OPAQUE (slate-50 / slate-600); ours are translucent
    (`bg-black/5` on glass). Nobody decided the product's two form registers
    should differ in material — the variable only accepts a colour, so a
    colour was supplied. Known Divergence, low priority; no clean fix is
    available through the variable surface.

# --------------------------------------------------------------------------
# LOADING — what a loading state owes the user. Specified 2026-08-02, audit
# §3.8. The system had a rule about whether loading may animate (yes —
# "streaming is not motion") and no rule about what it should SAY.
# --------------------------------------------------------------------------
# --------------------------------------------------------------------------
# PRINT — the mailed letter. Decided 2026-08-04, explorations/The Printed
# Letter.html. A PROFILE by session 3's test: no new tokens, the same ink
# layer rendered by poorer machinery — with one addition no profile has
# needed before, `requires`, because paper has content requirements the
# screen has no equivalent for. Paper is not a degraded screen; it is this
# register's home. paper-cream, the emboss, the guilloche, the ledger number
# and a Scotch roman are all imitations of it, so print is the one transport
# where the ink layer is literally true and the aurora cannot exist — which
# costs nothing, because the aurora never carried meaning.
# --------------------------------------------------------------------------
profilesPrint:
  status: canonical
  scope: >-
    IN SCOPE AS AN ARTIFACT, not merely a copy of something sent. A
    constituent whose representative ignores email has no other path, and it
    is the one surface where an actual signature happens.
  applies-to: >-
    The mailed letter (registers.issued, composed output). Receipt and bill
    PDFs inherit `canvas`, `ink` and `measure`; folds, continuation headers
    and postal blocks are the letter's alone.
  canvas: >-
    THE SHEET IS THE PAPER CANVAS. `paper-cream` / `paper-parchment` do not
    print — a cream fill is an ink wash across a whole page, it bands on
    consumer printers, and the stock already has a colour. This is not
    "restore solid surfaces"; the canvas token was always standing in for
    this.
  ink: >-
    RE-BASED, NOT FLATTENED: primary 100%, secondary 45%, tertiary does not
    print — it promotes to secondary or is dropped. `* { color: #000 }`
    deletes the 87/55/38 scale, and that scale is how ink sits on a page,
    not a screen affordance.
  measure: >-
    6.5in — 1in margins on US Letter. Paper takes its measure from the
    margin; see spacing.measure.rule for why `ch` does not travel. The
    character count is then whatever the face makes it, which is correct for
    correspondence at that width.
  emboss: >-
    DOES NOT PRINT. An emboss is a deformation of a sheet; a printer can only
    print a picture of one. RENDERED RATHER THAN ASSUMED (2026-08-12,
    preview/print-profile.html): on a white sheet the real .seal-emboss comes
    out a PALE GREY RING — not the grey mud this line predicted, which was a
    guess. The correction strengthens the rule rather than softening it: the
    failure is not that it prints badly, it is that it prints as a picture of
    relief and therefore carries no authority at all. A faint ring is worse
    than a smudge, because a smudge at least looks like an accident. The
    ledger number carries the proof instead — registers.issued.proof-rule
    load-bearing in a third transport.
  signature: >-
    HERE THE DOTTED RULE IS CANONICAL, NOT PROPOSED: on screen it anticipates
    an act, on paper the act happens. 0.4in minimum clear space above the
    printed name, and the printed name is mandatory — a hand-signed name is
    not always legible and the recipient has to know who wrote. THE PRINTED
    NAME IS role-metadata (ratified 2026-10-12): the letter's own serif
    voice, roman, in sentence case. Caps would make the one line the
    recipient must read the hardest to read.
  ledger-number: >-
    Printed, as a single line in the closing — and this is THE ONE PLACE A
    USER MAY SUPPRESS IT, because on a mailed letter it also discloses that
    the letter came through a platform.
  pages: >-
    `break-inside: avoid` is unobeyable past one sheet. Continuation header on
    every sheet after the first: surname, subject, ledger number, page n of m.
    Never strand a single line, and never break between the closing and the
    signature.
  folds: >-
    Tri-fold at 3⅔in and 7⅓in. Nothing consequential on a fold line — not the
    ask, not the bill number, not the signature.
  requires:
    - >-
      THE USER'S POSTAL ADDRESS — confirmed present 2026-08-04. The product
      holds it to place the user in the correct districts and displays it to
      nobody but them. The return block is therefore PRINTED, not ruled for a
      pen; printing the user's own address on the letter that user mails
      discloses nothing new.
    - >-
      The recipient office's postal address, not just the representative the
      screen picked.
  supersedes: >-
    proposed/design-system/patterns/print.md. Its `* { color: #000 }` and
    "restore solid surfaces" lines are wrong per `ink` and `canvas` above.

profilesSocialVideo:
  status: canonical       # RATIFIED 2026-12-14; decided by Jason 2026-11-04 and 2026-11-05
  scope: >-
    A 9:16 clip for Reels, TikTok and Shorts (the floor-audio audiogram),
    authored at 1080x1920. Explanation, not interface
    (registers.explanation-is-outside-the-table), so its motion is free in
    kind within that entry's bounds.
  scale: >-
    ROLE SIZES SCALE BY FRAME WIDTH / 390, because a 1080-wide frame plays
    at about 390pt. The 12px floor is 33px at 1080. No role is set below it.
  safe-area: >-
    MEASURED on the published clip against the Reels tab and the home feed
    (2026-11-05): content sits in y 280-1500; the quote column in x 72-880,
    under the Reels right rail; a plate may run to x 940, because the rail
    starts below it. The playing frame carries no lockup; the end card does.
  quote-pages: >-
    A quote page is laid out whole from its first frame, at most 4 lines,
    broken at a sentence. The attribution follows the quote.
  captions: >-
    WORDS CHANGE INK AS THEY ARE SPOKEN, never appear as spoken (Jason,
    2026-11-04): spoken words --text-primary, unspoken --text-secondary,
    never dimmer, because unspoken words are still text.
  waveform: >-
    A static amplitude profile whose fill advances: a progress meter, under
    the meter rules.

loading:
  rule: >-
    A LOADING STATE PROMISES THE SHAPE OF WHAT IS COMING, NEVER HOW MUCH OF
    IT. The shape of a row — title, meta line, status mark — is fixed by the
    component and known before any fetch. The number of rows is not known
    until the data lands, and the front end must not pretend otherwise.
  count-is-unknowable: >-
    Treat the count as UNAVAILABLE. It is a load-time fact and resolving it
    earlier is an architectural question, not a design one — so the design
    must be correct without it. Do not build a loading treatment that needs
    a count, a cached count, or a guess at one.
  the-direction-rule: >-
    UNDER-RESERVE, SO THE SETTLE IS ALWAYS DOWNWARD. Render ONE skeleton row
    — the shortest plausible item — in a container sized by its content, with
    no minimum height. One row is the floor of what can arrive, so the card
    can only ever grow. Growth pushes the page down, which is what a page
    does as it loads and which nobody experiences as a fault. A shrink pulls
    content UP under a reader's eyes and under a thumb that is already
    moving, and that is the failure people actually notice.
  why-not-a-spinner: >-
    A spinner does not avoid the height claim; it makes an uninformative one.
    The shipped fallbacks reserve `min-h-48` — a fixed 192px box guessed
    without a count, exactly like a five-row skeleton, but carrying no
    information about what is coming. It also over-reserves, so it usually
    settles by shrinking. This is the correction to the first pass: the
    spinner was a REASONED answer to unknown cardinality (a five-row skeleton
    is a lie when one row arrives) and not an unowned default. The reasoning
    was right and the conclusion over-corrected — the fix for "do not claim
    five" is "claim one", not "claim nothing and take 192px to do it".
  spinner-scope: >-
    The spinner keeps one job: an in-place indeterminate wait where there is
    no shape to promise — a button mid-submit, a control resolving, an inline
    action. Never a route-level content fallback. Its ink is ONE value in
    both modes; the shipped 20% light / 55% dark split is not an optical
    adjustment, it is two people guessing.
  zero-results: >-
    No loading treatment fixes the empty case, and the spinner is worse at
    it: the user waits in an empty box and is then handed an empty box. That
    is what `card-empty` is for. A one-row skeleton resolving into an empty
    state is the smallest possible wrong promise.
  header-first: >-
    A card's header is static and known. Render it immediately and let only
    the body be skeletal, so the region that moves is as small as possible.
  tokens:
    block: "One skeleton block role. Ships today as bg-black/5, /8 and /10 across six files at heights h-2.5 / h-3 / h-3.5 / h-5 — invented per component."
    motion: "Pulse, not shimmer. Sanctioned by motion.rules — a skeleton resolving is CONTENT ARRIVING, not the interface moving."
  naming: >-
    A component called Skeleton contains a skeleton. `TrackedSkeleton`,
    `ActionsSkeleton` and `ConversationsSkeleton` are spinners.

# --------------------------------------------------------------------------
# OUT OF SCOPE — surfaces the system deliberately does NOT design, with the
# reasoning, so a future session does not re-open them as unmet obligations.
# A gap and a decision look identical in a list of missing things.
# --------------------------------------------------------------------------
outOfScope:
  spanish:
    closed: "2026-08-02"
    finding: "There is no Spanish anywhere in the product."
    why-not: "Not an unmet obligation. Do not design for it speculatively."
    when-it-lands: >-
      Start with VOICE, not layout. The audit costed this as a rendering
      problem — chrome-width labels, prose measures, fixed-width badges — and those
      are real but cheap. The expensive part is that the newcomer's lede is
      specified as one sentence, three facts, one action, in English idiom,
      second person, present tense. That is a claim about how English carries
      plain meaning and it may not survive translation intact.

# --------------------------------------------------------------------------
# SIGNATURE — what the script face asserts, and when it may be used.
# Resolved 2026-08-02. Production was ahead of the spec here.
# --------------------------------------------------------------------------
signature:
  definition: >-
    A SIGNATURE IS A NAME THE CONSTITUENT AFFIRMED — by co-signing an ask,
    endorsing a candidate, pledging, or sending a letter. The act of signing
    is what makes it a signature. It is not a handwriting sample, and the
    system is not claiming it is one.
  therefore: >-
    Rendering an affirmed name in --font-signature is correct, and the
    Receipt has been right all along. The old rule — "no system handwriting
    font substitutes this; signatures are authored, not simulated" — was
    written about a different worry (a decorative script face standing in for
    a person's mark) and it read as a ban on what the product actually does.
    Narrowed rather than deleted; the worry it was protecting against is real
    and is stated below.
  the-line: >-
    SECOND PERSON ONLY. The script face renders YOUR name, on YOUR receipt,
    for an action YOU took. Nowhere else. It is not a style for names — it is
    the record of your own act, shown back to you.
  never:
    - "Another person's name in script, shown to you. A co-signer roll, a signer list, an endorsement feed — those are other people's names and they set in the normal register. Someone else's signature rendered for your eyes is a facsimile of their mark."
    - "A name the user did not affirm: pulled from a data source, a bill sponsor, a legislator receiving a letter, a placeholder, or decoration."
    - "Any surface that is not the user's own issued artifact. The Commons counts a crowd; it does not sign for them."
  why-second-person: >-
    A signature is evidence that a specific person did a specific thing.
    Shown to that person on their own receipt, it is a record. Shown to
    anyone else, it is a picture of someone's mark that they did not draw and
    cannot correct — and the artifact may be screenshotted and shared. The
    audience is the constraint, not the typeface.
  uploaded-asset: >-
    A user may still upload a real signature image (PNG with transparency,
    ≤ 60px height). It is an alternative rendering of the same affirmation,
    not a truer one — the typed-and-affirmed name is a signature on its own.
  implementation: "components/receipt/ReceiptCertificate.tsx (font-signature, animate-signature-write); app/layout.tsx loads AmerikaSignature-Regular.otf"
  anonymous: >-
    Where no name exists, production prints a serif fallback attribution
    ("A constituent") rather than script. Correct: there is no name to have
    been affirmed, so there is nothing for the face to record.
  not-system-typography: >-
    Unchanged and load-bearing. Script is banned everywhere else in the
    system — headings, UI, chrome, body. This block is the entire licence.

# --------------------------------------------------------------------------
# CELEBRATION — the one moment in the system where motion and intensity
# are permitted to bloom. Reserved for the issuance of a Receipt — the
# instant a civic action completes — and never used elsewhere.
# --------------------------------------------------------------------------
celebration:
  rule: >-
    Restraint is the rule across every surface — except two, different in
    kind. The Receipt's one-shot BLOOM at issuance (this block), and the
    Commons' ongoing ACCRUAL under collective action (see
    surfaces.commons.motion-discipline). This block governs the Receipt
    bloom: for 250–400ms the system pays off the user's commitment with
    intensified light and a settled seal, then the receipt is static.
  mechanics:
    - "Aurora deepens by ~15% chroma at all three Blue Hour stops, then settles back."
    - "The embossed seal scales in from 0.8 → 1.0 with a 100ms shadow lag, landing last — the press of a die, arriving after the page has settled."
    - "The guilloche border draws on left-to-right (250ms) — like ink applied across the page. ON PORTRAIT IT FADES INSTEAD (audit §3.7): a 320pt rule drawing left-to-right reads as a loading bar, which is the one thing an issued artifact must never look like."
    - "Numbered ledger entry counts up to its final value (~600ms, ease-out)."
  forbidden:
    - "No magenta, synthwave, or off-palette gradients — the palette already does the work."
    - "No bounce / overshoot / spring physics — the receipt is being issued, not delivered by a confetti cannon."
    - "No sound effects."
    - "Never reuse the BLOOM mechanics (one-shot aurora deepen + seal drop + guilloche draw-on) on non-Receipt surfaces — that is what makes Receipts feel issued. This is distinct from the Commons' ACCRUAL motion (counts/rolls climbing under real collective action), which is a different mechanic with its own discipline — not a leak of the bloom."

a11y:
  reducedTransparency:
    description: >-
      When the OS sets prefers-reduced-transparency, all glass materials
      collapse to opaque surfaces and backdrop-filter is removed: zinc-50 /
      zinc-100 in light, and in dark the canvas's own family lifted toward
      white (--canvas-live mixed with white), never zinc, which is warm on a
      cool canvas (material-chrome.bg-dark-was). The layout does not shift;
      only the material does.
  highContrast:
    description: >-
      prefers-contrast: more boosts secondary text from 55% to 75% opacity
      and swaps glass for solid surfaces.
  reducedMotion:
    description: "All animations and transitions clamp to 0.01ms."
  targetSize:
    rule: >-
      THE FLOOR IS 24×24 CSS px — WCAG 2.2's 2.5.8 Target Size (Minimum),
      level AA — MET BY SIZE OR BY SPACING: a target smaller than 24 passes
      when a 24px circle centred on it overlaps no other target. A TARGET IS
      A HIT AREA, NOT OPEN SPACE: it never sets a row's height or a list's
      leading. Each control's own size is a component decision stated in its
      entry (component-sizes), not a floor every target is padded up to.
    floor-is-24: >-
      RATIFIED 2026-10-28, decided by Jason, retiring the 44px floor. The 44
      was Apple's HIG RECOMMENDATION for controls, adopted here as a minimum
      for every target, and the mistake was in where it reached: applied to
      links with their own line box it turned a list of 24px lines into 44px
      rows (the delivered ledger's ask titles at min-h-11, rendered and
      rejected as too much space), and the same reading padded data-line and
      list links throughout. A touch target is the area a tap lands in; it
      is not a demand for 44px of empty layout around the thing tapped.
      2.5.8 is the criterion this system is accountable to, and it measures
      the target or the spacing between targets, never the layout.
    text-links: >-
      A TEXT LINK'S TARGET IS ITS LINE BOX — inside a sentence, on a data
      line, or on its own line in a list. role-body's line box is 24px and
      meets the floor by size, so stacked links set at their role's own
      leading pass with no min-height, no padding and no expanded hit area.
      A link on a tighter line box (role-caption, role-metadata-sans) meets
      it by spacing — the gap to the next target — or by a hit area expanded
      to 24 that overlaps no neighbouring target. Never by a min-height that
      spaces the text out. WCAG exempts a target "in a sentence" or
      "constrained by the line-height of non-target text" outright, and that
      exemption stands.
    component-sizes: >-
      Controls keep the sizes their entries declare — buttons, inputs,
      row-action, button-icon and the tab bar at 44, button-cta and
      button-fab at 48 — because those are the right sizes for those controls
      (a thumb-reached, consequential act goes larger), not because a floor
      makes them. A control's entry is the only place its size is stated.
      A NEW CONTROL CHOOSES ITS SIZE IN ITS OWN ENTRY and clears the floor;
      44 is not inherited by anything that did not choose it.
      A PAIR TAKES THE CTA'S SIZE (RATIFIED 2026-12-14, decided by Jason
      2026-12-10 on the voyager home hero): a button-secondary set beside a
      button-cta takes the cta's 48 and the pair shares a width. A lone
      button-secondary keeps 44. This lives in the Button component, not
      in a page override.
    units: >-
      Target sizes are CSS pixels. On a mobile viewport with a correct meta
      viewport, 1pt = 1 CSS px, so a size measured at 390pt and specified in
      px is not a unit error.
    enforcement: >-
      **A COMPONENT WITH A TOUCH TARGET DECLARES ITS OWN SIZE.** Do not rely
      on type size, icon size, or padding to arrive at it by accident — the
      tab bar once shipped 40px because a bare link inherits whatever its
      content measures. Measure it; if the number is not in the component's
      spec entry, it is not enforced.
    how: >-
      DECLARE `min-height` ON A CONTROL'S PLATE, DO NOT ADD PADDING. Padding
      changes a plate's proportions and the optical centring of its label; a
      declared minimum leaves an already-compliant control untouched. Where a
      control's visible size must stay smaller than its target — the
      breadcrumb's caption, a toggle track that has to read as a switch, a
      chrome-scale button — EXPAND THE TARGET AROUND IT: a transparent hit
      area, centred, that overlaps no neighbouring target. Appearance and
      target are two geometries; this rule governs only the second, and the
      second never moves the first.
    cited-by: >-
      button-default (and secondary/ghost by inheritance), button-cta,
      button-fab, button-icon, input, toggle, breadcrumb, card-select,
      tabbar, row-action. Specimen: preview/touch-targets.html.
  focusRing:
    rule: >-
      2px --color-functional. A RECESSED CONTROL TAKES THE RING INSET; A
      RAISED ONE TAKES IT OUTSET AT 4px OFFSET.
    why: >-
      STATED 2026-09-03 as an UNOWNED DEFAULT that turned out to be right,
      which is the only reason it is ratified rather than corrected.
      components.input.focusRing was the sole focus specification in the
      system, so every other control took whatever the global default
      produced. MEASURED on preview/forms.html: the input resolves to a 2px
      slate-500 outline at offset -2px, and the segments and the CTA to the
      same 2px slate-500 at +4px. Two geometries, chosen by nobody, and
      coherent — a ring inside a recess and outside a plate is what each
      shape can actually show.
      THE VALUE THAT REACHES A RENDERED SURFACE IS THE VALUE THE SYSTEM
      MEANS. Recording it makes it checkable; leaving it unwritten meant the
      next control to declare a focus state would have invented a third.
    inside-beats-raised: >-
      RESOLVED 2026-09-03, same day, by the render the entry above asked for.
      IT DOES NOT SURVIVE, AND THE VIEWPORT WAS NEVER THE VARIABLE — the
      question was filed as "does 4px survive at 390pt" and the answer is
      that it fails identically at every width, because the geometry that
      breaks it is the track's 2px inset and the segments' shared edges,
      neither of which is responsive.
      MEASURED on preview/segmented.html, track 459x48, segment 227.5x44,
      adjacent segments at gap 0, track overflow visible so nothing clips:
      a +4px ring on a segment paints 6px INTO ITS NEIGHBOUR'S BOX — the
      outer edge is offset PLUS width, which is the part the arithmetic
      misses if only the offset is counted — and 4px past the track's own
      edge onto the card. Two adjacent focus targets contend for the same
      strip. Re-measured at -2px: zero overhang into the neighbour, zero
      past the track, the ring sitting 4px inside the track edge and
      touching nothing.
      SO A SEGMENT TAKES THE RECESS GEOMETRY, NOT THE PLATE'S. And the rule
      stays at TWO geometries rather than growing a third, because the
      correction is to the TEST, not to the taxonomy: THE RING IS CHOSEN BY
      WHAT A CONTROL SITS IN, NOT BY WHAT IT LOOKS LIKE. A selected segment
      looks raised — that is exactly what components.selection-is-ink says
      the plate is for, confirming — but it lives inside another control's
      box, so it rings inward. Anything inside a recess or a track rings
      inset; only a free-standing control rings outset.
      THE SAME REASONING PUT THE TRACK ON components.input's RECESS in
      components.segmented-control.track, which is the tell that this was
      one decision the entry had been making in two halves.
  contrast:
    # The old rule claimed the aurora was MONOCHROMATIC and that opacity-based
    # text depended on that. Both halves were false. Production has shipped a
    # five-lobe chromatic curtain (hues 150-290, chroma to 0.21, violet
    # included) above the fold for some time, and monochrome was never the
    # mechanism. PLACEMENT is.
    #
    # Measured on a 26x14 grid, both aurora stacks composited in order
    # (explorations/The Aurora Constraint.html):
    #
    #                    inside the band    below the band    needs
    #   87% ink  light        10.23             14.19          4.50
    #   87% ink  dark          3.53             12.80          4.50
    #   55% ink  light         4.10              4.58          4.50
    #   55% ink  dark          2.32              5.89          4.50
    #
    mechanism: >-
      Opacity-based text is safe BELOW the curtain, where the canvas has
      fallen back to the plain three-lobe Blue Hour. Inside the band it is
      not safe at any rung, in either room — in the dark room even 87% ink
      drops to 3.53:1. The band is light, not a text surface.
    a-ratio-describes-a-pair-of-colours-not-how-much-of-the-page-wears-them: >-
      RATIFIED 2026-09-10.4, measured in profiles.email and hoisted here
      because it is not an email fact. A footer at 6.81:1 was reported as
      reading LOUDER than the message above it, while a status mark at
      6.96:1 on the same sheet drew no complaint. HIGHER CONTRAST, NO
      COMPLAINT — so the ratio is not what made one of them loud.
      THE DIFFERENCE IS AREA. The status is 12px uppercase tracked chrome,
      17 characters, in a corner. The footer was 13px sentence case, about
      60 characters, centred at full measure — the same ink wearing roughly
      NINE TIMES the surface. The status is the control case that proves it:
      identical contrast, no competition, because there is almost none of
      it.
      SO LOUDNESS IS CONTRAST TIMES QUANTITY, and a ratio alone does not
      predict whether an element competes. This is the companion to
      ink-ground-is-a-placement: that rule says a number without its ground
      is not a measurement, and this one says a number without its AREA
      does not describe what the reader sees. Both are ways a contrast
      figure can be correct and still answer the wrong question.
      WHAT IT DOES NOT LICENSE: this is not an argument for going under a
      floor. Measured in the real composition, 4.50:1 recedes and 6.43:1
      does not, so the fix was available ABOVE the floor the whole time —
      the reason the first attempt went under it was that the ramp has no
      rung there, not that the floor was in the way. When quantity is the
      cause, the other axes are size, measure and how much copy there is,
      and they are all cheaper than a floor.
    a-token-with-no-consumers-is-not-a-token: >-
    RATIFIED 2026-08-29, on the THIRD instance of the same shape in one week
    and the second in one hour. A value lands correctly in the token layer, a
    COPY is what the product paints, and the token change reports success
    while no rendered pixel moves.
      --canvas      declared here, unused; the body painted its own literal.
      --aurora      generated into the consumer, CONSUMED BY NOTHING.
      THE INK RAMP  --text-primary / -secondary / -tertiary: VERIFIED, ZERO
                    consumers of any of the three. The product paints
                    `text-black/55` — a `secondary-text` utility that expands
                    to the literal at 225 sites, plus 178 more hardcoding it
                    directly.
    SO A CORRECT VALUE, CORRECTLY COMMITTED AND CORRECTLY REGENERATED, CHANGED
    NOTHING A USER SEES — and every check passed: design:tokens:check green,
    the diff shows the intended value, the stamp advances. THIS IS
    composed-register-fails-silently AT THE TOKEN LAYER rather than the class
    layer, and it is worse, because the token layer is where this system
    tells everyone to look.
    HOW IT WAS CAUGHT, and the method is the rule: THE CONSUMER WENT TO RUN A
    VISUAL PASS AND COULD NOT FIND THE CHANGE ON ANY SURFACE. Not a failing
    test — an absent effect. Independently corroborated here by an attempt to
    probe live elements whose computed colour equalled the token's: ZERO
    MATCHES, because the token had moved to 60% and every surface was still
    painting 55%. The failure to find anything WAS the finding.
    THE CHECK IS ONE GREP AND IT BELONGS IN CI: for every token this file
    declares, does anything read var(--it)? A token nothing reads is not a
    token, IT IS A COMMENT WITH A COLON IN IT — and it is worse than a
    comment, because tooling reports it as infrastructure.
    THE FIX IS NOT ALWAYS A SWEEP. Where a utility already gathers the call
    sites, pointing THAT at the token reaches all of them at once: one line
    changing `@apply text-black/55 dark:text-white/55` to
    `color: var(--text-secondary)` reaches 225 sites AND handles both schemes,
    because the token already resolves per-scheme. The remaining hardcoded
    sites are the sweep, and afterwards a lint rule banning the literal
    outside the token layer keeps them from returning.
    AMENDED 2026-08-30, AND THE AMENDMENT IS THAT NOTHING HAS CHANGED — which
    is the finding. The consumer session re-derived this independently while
    landing the token artifact: `var(--text-primary)`, `var(--text-secondary)`
    and `var(--text-tertiary)` have ZERO consumers in voyager, they are
    declared in `:root` rather than `@theme` so Tailwind generates no utility
    from them either, and the ink still comes from `text-black/55` literals
    at roughly 690 sites. The fix named above — one line pointing
    `secondary-text` at the token — has not been taken.
    THE STRUCTURAL CAUSE, which the first version of this entry did not name:
    THE ROLE LAYER WAS IMPLEMENTED WITHOUT ITS INK HALF. A role is supposed
    to be the whole type decision in one class, colour included; the
    consumer's `role-*` utilities set family, variation settings, weight,
    size and leading AND NO COLOUR AT ALL. A parallel literal system grew to
    supply the missing half. The tokens are not unused because nobody got to
    them — they are unused because the thing that was supposed to consume
    them shipped with a hole exactly their shape.
    WHY IT IS NOW LOAD-BEARING RATHER THAN UNTIDY. The 55%-to-60% hardening
    was ratified as a CONTRAST FIX on a band that measured 4.42:1. It is in
    the generated artifact, the guard is green, and SECONDARY INK IN THE
    PRODUCT IS STILL 55% EVERYWHERE. The token file agrees with the spec and
    the product never asks. SO: A CONTRAST CLAIM ABOUT THE CONSUMER MUST BE
    MEASURED ON A RENDERED SURFACE, NEVER ON THE TOKEN FILE — the artifact is
    a statement of intent until something reads it.
    THAT IS THE THIRD RING OF THE SAME FAILURE IN THREE DAYS. The guard could
    not run; then it ran without looking at every scope; now it is complete
    and green over an artifact with no consumers. EACH RING ASSERTED
    AGREEMENT ABOUT SOMETHING IT NEVER ASKED, and each was invisible from
    inside the ring below it.
    AND A THIRD INSTANCE OF THE WRONG-ARTIFACT CHECK. The command I handed
    over for finding design commentary read `git diff main...HEAD`, which
    sees COMMITTED state only. The owner had uncommitted work on the branch,
    and one of the heaviest passages in the pass was invisible to it. When
    auditing a working branch, diff the WORKING TREE (`git diff main`), not
    the merge base. A check that reads the wrong bytes cannot come back
    false — stated once about a checklist, once about a token scope, and now
    about a diff range.
    AND AN INERT TOKEN ACCUMULATES, contributed by the consumer session as the
    sequencing consequence. While nothing consumes a token, every ratified
    change to it is QUEUED RATHER THAN SHIPPED, and the whole queue lands on
    the day it gains a consumer. So the conformance pass that wires it is A
    VISUAL CHANGE WEARING A REFACTOR'S CLOTHES — here, one line pointing
    `secondary-text` at the token darkens secondary ink across roughly 690
    sites. Measured honestly, the queue is ONE CHANGE DEEP today: the 55%-to-60%
    hardening and nothing else. It is not a backlog, and saying so matters more
    than the drama of the general case. But it grows in silence, which is the
    second reason to take the one-line fix early rather than to wait for the
    sweep: the shorter the token stays inert, the smaller the thing that
    eventually ships unannounced.
  the-aurora-is-three-things: >-
    RECORDED 2026-08-29, and it narrows a gate this file has been overstating.
    THREE AURORA DEFINITIONS EXIST IN THE CONSUMER:
      --aurora            generated from this file. THREE lobes, low chroma.
                          CONSUMED BY NOTHING — dead in the token layer.
      --aurora-curtain    the consumer's own. FIVE lobes, chroma to 0.20.
                          Consumed at EXACTLY TWO SITES, both MarketingHome.
      the body background hardcoded in globals.css. THREE lobes, same
                          geometry as this file's token lobe-for-lobe, but
                          roughly 1.7-1.8x the chroma and 1.2-1.4x the alpha.
                          THIS IS WHAT NEARLY EVERY PAGE PAINTS.
    SO THE FIVE-LOBE CURTAIN MEASURED AT 4.02/1.95 IS THE MARKETING HOME
    PAGE, NOT THE PRODUCT. The claim that the band change "replaces the
    background of every page" was wrong, and so was the framing that the
    five-lobe divergence is product-wide: it is scoped to one route, which is
    outside the register table anyway.
    AND THE 4.53/5.96 "TOKEN BAND PASSES" FIGURE WAS TAKEN ON VALUES THE
    PRODUCT DOES NOT SHIP. The band under nearly every surface is a THIRD set
    of values that neither side has measured. Both of the numbers this file
    has been reasoning from describe bands that are not the one users see.
    THE TOKEN CARRIES `in oklab` ON EVERY LOBE, as the shipped body gradient
    does — declared 2026-08-29 and actually applied 2026-09-14. ~~Adopting the
    token without it would have lost a correctness property, a gray halo
    toward black at the lobe edge~~ — killed by measurement 2026-09-14: a
    gradient with any non-legacy stop already interpolates in Oklab, and
    Chromium paints these lobes pixel-identical with and without the keyword.
    It is kept for explicitness, not correctness; nothing renders differently.
    MEASURED 2026-08-29, and it settles the question in the opposite
    direction from everything this file had assumed. The shipping band was
    read off the running app, repainted in isolation so no app content could
    contaminate the sample, and swept at every point:
      SECONDARY 55%   light 4.42:1 FAIL    dark 4.28:1 FAIL
      SECONDARY 60%   light 5.24:1 PASS    dark 4.77:1 PASS
      PRIMARY   87%   light 12.67:1        dark 8.12:1
    THREE CONSEQUENCES, AND THE FIRST IS A CORRECTION OF THIS FILE'S OWN
    RULINGS.
    (1) THE 55%->60% MOVE IS A FIX, NOT HARDENING. This file called it
        optional twice, in writing, and told the owner not to spend attention
        on it — "a gate stops a ship; a hardening is a backlog item". THAT
        WAS MEASURED ON THE TOKEN BAND, WHICH NOTHING PAINTS. On the band
        users actually see, 55% FAILS IN BOTH SCHEMES. The owner asked for
        the change anyway and was right to; the argument against it was mine
        and it was built on the wrong band.
    (2) DARK FAILS TOO. This file said "dark needs no change: 55% white is
        5.96:1". That was the token band. The shipping band is 4.28:1.
        RE-MEASURED 2026-09-14, after CHANGELOG v2026.08.29.5 withdrew the
        dark figure: swept at every pixel of the shipping dark band, 55% is
        4.22:1 at the centre of the blue lobe, at 1440 and 390 alike, and 60%
        is 4.73:1. The withdrawal's 5.96 was the token band a second time.
        Dark `--text-secondary` moved to 60% at v2026.09.14.3, so the ink
        alone satisfies the invariant in both schemes.
    (3) THE BAND DOES NOT NEED TO CHANGE AT ALL. At 60% secondary the
        shipping values PASS in both schemes, so the invariant is satisfied
        by the ink alone. THERE IS NO SECOND VISUAL MIGRATION: no page
        background moves, nothing needs a sweep at both widths and schemes,
        and the "one real gate" this file has been carrying for days
        dissolves into a token change that has already landed.
    SO WHOSE VALUES WIN: THE BODY'S. They ship, they pass, and forcing every
    page to a lighter band to match a token nothing consumes would be a
    visual change bought for nothing. THE TOKEN IS THE THING THAT IS WRONG —
    it should be corrected to match what ships, or deleted, so it stops being
    a competing definition.
    CORRECTED 2026-09-14 (v2026.09.14.13): the token now carries the body's
    three lobes in both schemes, geometry and all, so the spec, the
    specimens and the product paint one band. Every figure above marked
    as measured "on the token band" describes the retired values. That is the --canvas lesson exactly, and this is
    the second time the same shape has appeared in this file.
  the-aurora-is-the-page-ground: >-
    RATIFIED 2026-12-14 (Jason). THE AURORA IS ONE FIXED LAYER INSET TO THE
    VIEWPORT, BEHIND THE WHOLE PAGE, on every surface that carries it,
    marketing included. It does not end with the hero, fade out, or scroll
    as a stretched page-long band. `.amendment-app::before` already paints
    it this way. Every section sits on the band, so the band's ink rules
    (`color.ink-needs-an-opaque-ground`) bind every section, not only the
    hero.
    WHY: measured on preview/home-grounds.html at 390 and 1440 in both
    schemes. `--text-secondary` clears its floor under all three readings,
    so ink did not decide it. Cards did. Off the band, a dark
    `material-regular` or `material-thick` card is the ground's own colour
    (1.00:1, fill against ground) and separates by its ring alone. On the
    band it separates as glass should. A hero-only band would have needed a
    second, opaque card tier for everything below the hero. A page-long band
    stretches its lobes over the page height, so long pages get a thinner,
    different ground from the product.
    So a card on a marketing page takes `material-regular`, as it does in
    the product, and no page paints a card in a raw opaque colour.
  one-scheme-per-page: >-
    RATIFIED 2026-12-15 (Jason). A page renders in one colour scheme. No
    section inverts to the other scheme; a marketing page sets one group of
    sections apart with a full-bleed material band, which is canvas
    (`typography.serif-belongs-to-the-canvas`), never a dark band under a
    light page. WHY: the aurora is one fixed layer behind the whole page in
    one scheme (`the-aurora-is-the-page-ground`), and an inverted section
    would need a second ground, a second card tier and a subtree-scoped dark
    token set the generator does not emit. The band already does the
    separating job inside the system.
  a-story-proves-what-it-rendered: >-
    RATIFIED 2026-08-29, from a stub bug that had EVERY SIGNED-IN STORY IN
    THE CONSUMER RENDERING SIGNED-OUT — not failing, PASSING, in the wrong
    state.
    THE MECHANISM: @clerk/nextjs was aliased to a stub in the Storybook
    config, but VITE PRE-BUNDLES BARE PACKAGE SPECIFIERS BEFORE ALIASES
    APPLY. Components resolved the pre-bundled real package; the preview file
    imported the stub by relative path. TWO MODULES, TWO state VARIABLES. The
    decorator set isSignedIn on one and the hook read the default off the
    other. Found only by instrumenting the decorator and seeing it report
    {isSignedIn: true} while the hook returned false — which rules out the
    parameter merge and points at module identity. optimizeDeps.exclude gives
    both sides one module.
    THIS IS THE COMPANION TO a-material-is-only-verified-in-the-app AND IT IS
    THE MORE DANGEROUS OF THE TWO. There, the story was RIGHT and the app was
    wrong. Here THE STORY WAS WRONG AND LOOKED RIGHT: a signed-out surface is
    a plausible surface. Nothing about it announces that it is the wrong
    state, so a review of it is a review of something real — just not the
    thing named on the tin.
    SO: A STORY PROVES WHAT IT RENDERED, NOT WHAT IT CLAIMS TO RENDER. Any
    story whose state comes from a MOCKED MODULE must ASSERT THAT STATE
    before asserting anything downstream of it, or it can pass vacuously —
    an empty list satisfies every assertion about its contents.
    THE PATTERN THAT FIXES IT, from the story that found this: assert the
    surface is PRESENT AND UNHIDDEN first, then its contents. A stub
    regression then fails loudly instead of passing over zero items. And do
    not assert a geometry the headless environment cannot produce — a
    fixed inset-x-0 bar has zero width there, so a slot ratio is 0/0 and an
    assertion on it is noise. Record such measurements in the doc comment at
    the width where they mean something.
  a-material-is-only-verified-in-the-app: >-
    RATIFIED 2026-08-29, from a regression that shipped every glass surface in
    the product as a FLAT WASH WITH NO BLUR, and that no story caught.
    THE MECHANISM: a token rewrite replaced @apply backdrop-blur-[…] with
    backdrop-filter: var(…) plus its -webkit- twin. Lightning CSS treats the
    prefixed and unprefixed forms as ONE property and keeps the last, so the
    build emitted only -webkit-backdrop-filter — and Chrome does not support
    that form. VERIFIED IN THE RUNNING APP: CSS.supports('-webkit-backdrop-
    filter', 'blur(10px)') is FALSE while the standard form is true. All five
    materials rendered as their background colour alone.
    STORYBOOK RENDERED IT CORRECTLY THE WHOLE TIME, because its pipeline keeps
    both declarations. So every story review passed, the source read
    correctly, and the token values were right. THE INSTRUMENT AGREED WITH
    THE INTENT AND BOTH WERE WRONG ABOUT THE PRODUCT.
    THERE ARE THREE CSS PIPELINES IN THIS SYSTEM AND ONLY ONE IS THE PRODUCT:
      1. THIS REPO'S colors_and_type.css, linked raw — what preview/
         specimens use. Proves the stylesheet, nothing else.
      2. STORYBOOK'S build — what story review uses. Proves the component
         under a different compiler.
      3. THE APP'S Lightning CSS build — the only one users get.
    A SPECIMEN AND A STORY BOTH PROVE THE FIRST TWO AND NEITHER PROVES THE
    THIRD. That is not a caveat on this system's method; it is a hole in it,
    and it sat under an entire migration's worth of review including my own.
    SO: A MATERIAL — anything whose appearance depends on a COMPILED property
    rather than a token value — IS VERIFIED IN THE RUNNING APP OR IT IS NOT
    VERIFIED. Read the computed style there, not in a story and not in a
    specimen. Token values, type registers and contrast survive the pipelines
    intact; backdrop-filter, and anything else a compiler may rewrite or
    collapse, does not.
    THIS IS THE SILENT-FAILURE FAMILY'S LAST MEMBER AND ITS WORST: the first
    four describe a value, an assembly, a surface and a check going wrong
    quietly. This one is THE REVIEW ITSELF passing on a thing that was never
    in front of it.
  measure-by-painting-not-by-parsing: >-
      RATIFIED 2026-08-28, and it is about THE INSTRUMENT rather than the
      system — which matters because almost every number in this file now
      comes from an in-browser measurement.
      getComputedStyle SERIALISES oklch() VERBATIM. Chrome returns
      "oklch(0.66 0.148 160)" for a colour authored that way, so a regex
      that expects rgb() and pulls the numbers out yields [0.66, 0.148, 160]
      — which, read as RGB, is a near-black blue. NO ERROR, NO WARNING, AND
      THREE PLAUSIBLE NUMBERS. Since this system authors in oklch by rule,
      every token in the colour layer is exposed to it.
      THE OBVIOUS WORKAROUND ALSO FAILS. Assigning the string to a canvas
      context's fillStyle and reading fillStyle back returns the SAME oklch
      string; the echo normalises nothing. A measurement built on that reads
      as if it resolved the colour and did not.
      WHAT ACTUALLY RESOLVES IT: paint and read the pixels back —
      fillRect() then getImageData() — or sample a screenshot. VERIFIED:
      oklch(.66 .148 160) paints to rgb(8,173,114), which is --color-action,
      and --canvas paints to rgb(244,244,245). Both match values derived
      independently, which is the check that the method is sound.
      SHARPENED 2026-08-28, and the sharper form is the useful one: THE
      CANVAS IS ONLY AN INSTRUMENT WHEN YOU PAINT WITH IT. Touching a canvas
      API is not the safeguard. THREE OF THE FOUR WAYS TO ASK A COLOUR
      QUESTION RETURN THE STRING — getComputedStyle, a regex over it, and
      the fillStyle echo — AND ONLY THE FOURTH RETURNS A PIXEL. The two
      failing canvas paths LOOK MORE RIGOROUS than the naive regex while
      being identically wrong, which is exactly why "I used a canvas" cannot
      stand in for the check.
      AND THE FAILURE PROPAGATES INTO AN ACTION, not just a reading. The
      number is not wrong-looking, it is PLAUSIBLE: [0.66, 0.148, 160] read
      as RGB is a near-black blue, so A GREEN WOULD REPORT AS FAILING
      CONTRAST ON LIGHT AND PASSING ON DARK — the exact shape of a real
      finding in this file. Someone would then "fix" a colour that was
      already correct, and the fix would be the damage.
      SO: MEASURE BY PAINTING, NEVER BY PARSING. This is the silent-failure
      family pointed at the tool — a number that is wrong, confident, and
      shaped exactly like a right answer. It is worth stating here because
      a contrast figure taken this way would pass every review in this
      file's history: it has a ground, a position, and a scheme, and it is
      simply false.
    band-is-bounded: >-
      REPLACES the no-bare-text rule below, 2026-08-28, as the consequence of
      recession-ratified. The old rule protected the ink scale BY FORBIDDING
      OVERLAP — placement, not monochrome, was the mechanism. Recession makes
      overlap the norm, so the protection moves from PLACEMENT to THE GROUND.
      THE NEW RULE: the aurora is authored, not photographic, so its lightness
      range is knowable and must be BOUNDED such that --text-secondary clears
      4.5:1 over EVERY POINT of the band, in both schemes. Text on the aurora
      is then safe by construction rather than by placement. Existing limits
      stay and become load-bearing rather than advisory: chroma <= 0.22, at
      most five lobes.
      AND: text that carries meaning keeps the 4.5:1 floor. BLENDING IS
      ACHIEVED BY REMOVING THE PLATE, NEVER BY LOWERING INK — a label at 38%
      over a gradient is not an aesthetic, it is an unmeasured contrast
      failure. A decorative text register, if one is ever wanted, needs its
      own entry and its own floor.
      THE MEASUREMENT THIS WAS GATED ON, run 2026-08-28 on a 1440 frame,
      sampling every point of both bands and taking the worst:
        SPEC TOKEN BAND (three lobes)   light 4.53:1   dark 5.96:1   PASSES
        SHIPPED CURTAIN (five lobes)    light 4.02:1   dark 1.95:1   FAILS
        shipped, lobe alphas x0.5       light 4.36:1   dark 3.76:1   fails
        shipped, lobe alphas x0.3       light 4.48:1   dark 4.99:1   light still fails
      TWO RESULTS, AND THE SECOND IS NOT THE ONE THE TASK EXPECTED.
      (1) THE FIVE-LOBE CURTAIN CANNOT BE TUNED INTO COMPLIANCE. In light it
          fails at every alpha tested and approaches, never reaches, the bar
          as alpha goes to zero. The three-lobe token band already passes.
          So the bound is not a new alpha — IT IS THE TOKEN BAND, and the
          divergence between the two auroras closes in its favour. This is
          the same shape as the --canvas divergence closed at v2026.08.28.6.
      (2) THE BINDING CONSTRAINT IS NOT THE AURORA. IT IS --text-secondary.
          Measured on the LIGHT canvas WITH NO AURORA AT ALL, 55% black is
          4.65:1 against a 4.50 bar. The entire band budget in light mode is
          0.15 OF CONTRAST. The token band spends 0.12 of it and passes by
          0.03, which is not a bound anyone can rely on — the next lobe tweak
          breaks it silently, which is precisely the failure this invariant
          exists to prevent.
          SO --text-secondary MUST DARKEN IN LIGHT, 55% -> 60%. Measured, that
          moves the worst point from 4.53:1 to 5.40:1 and the bare canvas from
          4.65:1 to 5.59:1, which gives the band real room. Dark needs no
          change: 55% white is 5.96:1 on the token band's worst point.
      CORRECTED 2026-08-28 — THIS ENTRY OVERSTATED THE SECOND ITEM AS A GATE.
      It said the invariant is only true once both land. IT IS TRUE WITH THE
      BAND CHANGE ALONE: on the three-lobe token band the worst point with
      --text-secondary AT ITS CURRENT 55% measures 4.53:1, which CLEARS the
      4.50 bar. The invariant holds.
      SO THERE IS ONE GATE, NOT TWO, and it is not a decision: the five-lobe
      curtain cannot be tuned into compliance at any alpha and the three-lobe
      token band already passes, so the band change is FORCED BY MEASUREMENT.
      THE 55% -> 60% MOVE IS HARDENING, NOT COMPLIANCE. It buys margin — 4.53
      becomes 5.40 at the worst point, 4.65 becomes 5.59 on the bare canvas —
      and margin is worth having when the pass is by 0.03, because the next
      lobe adjustment breaks it silently. But it is OPTIONAL, it is a one-line
      token change, and IT NEEDS NO VISUAL REVIEW: slightly darker secondary
      ink is not a composition question, and the existing story a11y
      assertions verify it.
      CONFLATING "COMPLIANT" WITH "HAS HEADROOM" AND PRESENTING BOTH AS
      BLOCKING is the error here, and it is worth naming because it spends
      someone else's attention. A gate stops a ship; a hardening is a
      backlog item. Calling the second one the first makes every real gate
      cheaper to ignore.
    rule-superseded: >-
      SUPERSEDED by band-is-bounded above. Kept because the grid below is the
      measurement that justified it, and it is still correct about the
      five-lobe curtain — which is why that curtain is the thing being
      retired rather than the rule being simply repealed.
      NO BARE TEXT INSIDE THE CURTAIN BAND. Headlines, prose, captions, form
      labels and metadata all sit below it. This ratifies how the home page is
      already composed — the hero headline and both buttons clear the band —
      rather than changing it. What it forbids is the thing nobody has done
      yet: setting a caption or a control in the light.
    band-exception: >-
      Chrome that must overlap the band (the navbar, the research eyebrow
      strip) carries its own material. material-chrome is opaque enough to
      re-establish a ground, so its text is measured against the material and
      not against the curtain. Never place bare text on the band.
    limits:
      max-lobe-chroma: 0.22
      max-lobes-per-stack: 5
      hue-range: "free — hue was never the mechanism"
      band-geometry: "narrow, tall lobes anchored near 12% down the page; the band ends by ~34%"
    tertiary-rung: >-
      38% ink is decorative only — placeholders, disabled states, hairline
      dividers. It clears 4.5:1 nowhere, on any aurora, and never did. This
      predates the curtain and is not a curtain problem.
    do-not: >-
      Do not widen the band or move it down the page without re-measuring.
      Its safety comes entirely from where it is.
---

# Living Document

This is the design system for Amendment. Amendment's thesis is that the
rule of law is a *living document* — and that **the people are its
authors**. The Constitution's own mechanism for change is the amendment;
the document stays alive because citizens keep writing it. The product
exists so an ordinary person can put a demand on the record, gather their
neighbors behind it, and make the candidates who would represent them
answer for it.

This system began as a way to *read* the law, and it still reads
beautifully — the Archive and the Reading Room are unchanged and
excellent at it. But the product's center of gravity has moved from
**understanding to acting**: from the solitary reader to the constituent
who wants to be heard, and from one letter to a district that gathers
behind a single demand. The system now has two jobs that used to be one.
It must hold the calm authority of a document *and* carry the momentum of
a movement.

Ink beneath, living breath above — and now, the crowd.

## Two Layers

Every screen is composed of two stacked layers:

**The Ink Layer** is permanent. It is Newsreader for headings, Archivo
for chrome and body, Midnight Indigo for the user's own trail through
the product, and Momentum green for every moment of intent. It is the
signature, the statute number, the chamber vote — and, on an issued
artifact and nowhere else, the blind-embossed seal. The ink layer does not
move, does not brighten, does not dance. It holds.

**The Aurora Layer** is alive. It is a three-stop *Blue Hour* gradient —
indigo, slate, and a warm parchment lowlight — painted in oklch behind
every surface. It breathes; it is the reason the page does not feel
printed. Glass cards sit on top of it and let some of it through. This
is the "living" part of a living document: the institutional substance
is unchanged, but the light on it moves.

These two layers describe the *institution*. There is a third thing they
do not, by themselves, capture: the **people acting on it**. In the
original product that action was implicit — a reader, alone. In this one
it is the point, and it is collective. Momentum and the crowd are not a
new layer of paint; they are what the aurora was always standing in for.
The light moves because people are moving it.

These two layers are the entire system. Every decision below is a
consequence of them.

## Color as a Civic Register

**Two accents carry the brand, not three.** Midnight Indigo is the ink and the
user's trail. **Momentum green is everything the user does and everything the
crowd does** — the CTA, the co-sign, the count, the threshold, the answered
position. Oxblood is retired entirely: first from every interactive surface,
then from the seal, which is a blind emboss with no pigment.

The merge was the point. Separating *your intent* from *the crowd* was a
distinction without a difference: co-signing **is** joining, and a constituent
putting their name to a demand and the counter moving by one are the same
event seen twice. One colour states the thesis; two hedged it.

The green is not authored from nothing — it is sampled from the product's own
`--aurora-curtain`, brought down to button lightness. And its label is **ink,
not white**, which inverts the relationship with the ink button: navigation is
dark-with-light-type, action is light-with-dark-type. The two can never be
confused at any size, in any room, or in grayscale — desaturated, the action
button separates from the navigation button at 5.04:1, where a deep green
would manage 2.53:1. An action belongs to the living half of the system, not
the institutional half. Deep green is more ink; bright green is more light.

The section below describes the palette as it stood before this change; the
three-accent framing is superseded.

Three accents carry the brand, each with one job — plus a fourth,
**Emerald**, sanctioned as a brand color on the Commons surface only:

- **Midnight Indigo** (`slate-700/800/900`) is the primary. It is the
  default button, the active nav, the selected card border, the ink on
  the tab bar. If the user made something happen — answered, navigated,
  committed — the trail is Midnight Indigo. The color reads *ink on
  archival paper*, which is the register we want for a product about law.
- **Momentum green** (`oklch(.66 .148 160)`) is the action *and* the
  crowd — the CTA, the FAB, the co-sign, the count, the threshold, the
  answered position. Its label is ink, not white, which makes it the one
  control on any page whose type polarity is inverted. Fill carries the
  action/success distinction: filled means *do this*, unfilled means
  *this happened*.
- **The seal has no colour at all.** It is a **blind emboss** — pressed
  into the paper, highlight up-left, warm shadow down-right. Oxblood is
  retired from the system entirely: first from the CTA, then from the seal
  itself, because a mark that appears once on an already-earned artifact
  should not be the heaviest object on the page. There is now no red in
  this system except semantic danger.

**The fill rule.** Because action and success share a hue, fill carries the
difference: **a green plate is a control; green ink is a report.** Fill means
*press me*. A numeral, a chip, a stamp, a rule, a check — anything green that
is not a filled plate is stating a fact that is already true. Meters and
ribbons are exempt; they encode quantity, not affordance. The alternative —
filled-means-done, outline-means-available — reads fine on a checkbox and
fails here, because it ghosts the primary action and turns every state on the
page into something that looks pressable.
- **Slate Blue** (`slate-400/500/600`) is functional. It is the focus
  ring, the page-load progress bar, the icon-button hover. It never
  carries brand meaning — it only confirms attention.
- **Emerald** (`emerald-500/700`, `emerald-400` dark) is *the crowd* —
  co-signs, endorsements and counts climbing. It
  is the Momentum Accent, and it is a **brand** color only on the Commons
  surface (asks, co-sign rolls, accountability). Everywhere else emerald
  stays strictly semantic (success). This is deliberate: "a demand
  advancing" and "a bill enacted" are the same meaning, so the user
  learns one color once. Emerald belongs to neither party — which is what
  makes it the right hue for civic participation.

Semantic states (success emerald, warning amber, danger red) are
reserved for their conventional meanings and never pressed into service
as brand decoration — with the single, scoped exception of emerald as
the Commons' Momentum Accent above, where "success" and "the demand is
working" are the same idea.

Text color is expressed through **opacity on black or white** following
the Apple HIG three-rung scale (87% / 55% / 38%). This works here
because the Blue Hour aurora is monochromatic and low-chroma by design;
a rainbow aurora would break the invariant. The palette and the backdrop
are built to support each other.

## Typography as an Institutional Gesture

Three families, all intentional, all carried over from the original system
because typography was not the problem:

- **Archivo** — variable sans, 100–900 weight, with a width axis from 62 to
  125 and a true italic at every weight. Body runs at `wdth` 100. The width
  axis has three discrete chrome registers:

  - **`wdth` 125 · chrome** — institutional chrome. Two sites only: the section divider
    and the status stamp (`typography.chrome-sites-are-closed`). Reads clerical, calm, like the
    engraved label tape on a filing cabinet drawer. The axis goes
    further but going further changes the *gesture's intent*, not just
    its size.
  - **`wdth` 120 · display** — display register. The letters themselves are the
    visual gesture. Reserved for big stat numerals on hero callouts
    (the marketing coverage section's "52 Legislatures",
    "464,269 Bills Tracked"), display headers in monumental positions,
    and hero callouts that are meant to be *looked at* before they're
    *read*.
  - **`wdth` 125 + 0.20em tracking · ceremonial.** Once-per-page maximum. Reserved for the
    Receipt's place-of-issue caption and any typographic moment where the type
    is the visual event. **Not** the embossed seal's monogram, which sets its own
    size and width against the die — see `skeuomorphic-accents.seal.monogram`.

  Chrome is the load-bearing register and should not become ambient
  noise — use it for true chrome, not for every caption. Display and
  ceremonial are escalations, not "more chrome." Note that chrome now sits at
  Archivo's width ceiling, so ceremonial cannot go wider: it is separated by
  tracking and size, and the presets are therefore not a monotonic ladder —
  chrome (125) is wider than display (120).

  **Italic policy.** Serif italic remains the italic of *record* — quoted human
  voice, 18px and up, never metadata. What Archivo changes is enforcement, not
  the rule: Readex had no italic at all, so an `<em>` inside sans copy got a
  browser-*synthesized* oblique — a mechanical slant with wrong joins. The old
  "every italic is serif" line was partly a description of that constraint.
  Archivo ships a drawn italic at every weight, so inline emphasis in sans copy
  is now real and needs no role of its own. This is not a licence for sans
  italic display or sans pull quotes; quoted voice is still serif.
- **Newsreader** — variable Scotch roman with a real optical-size axis
  (`opsz` 6–72), used for every heading. A serif for the ink layer is a
  deliberate civic gesture: this is a document, not an app — and a Scotch
  roman is specifically the face of the printed record. Always set an
  optical stop: `--serif-display` for headings, `--serif-text` for body,
  `--serif-quote` for quoted voice. One value for both ends is the mistake
  the axis exists to prevent.
- **Serif italic is reserved for quoted human voice** at 18px and up — a
  constituent's words, a pull quote, an epigraph. Never for metadata, and
  never below 1.125rem. Metadata is serif roman at 420.
- **IBM Plex Mono** — reserved for **machine identifiers in body
  prose**: statutory citations inline with text (`§ 791.02(1)`,
  `42 U.S.C. § 1983`), line numbers in a left gutter, debug strings
  meant to be copy-pasted (Clerk user IDs, env-var names), and `<code>`
  spans inside markdown. The test: if a code is a *signpost* the user
  is *navigating by*, it's chrome-width sans, not mono. If a code is a
  *literal verbatim string* the user is *reading or copying*, it's
  mono. Bill numbers and jurisdiction abbreviations are **not** mono
  in the general case — they're referent names, and they take their
  type from the host context: serif inside serif headings (matching
  how the actual artifact prints them), chrome-width sans inside chrome (table
  columns, breadcrumbs, badges, status stamps).

  **Conventional exceptions**: animating numeric counters and small
  counts next to headings can use `font-mono tabular-nums`
  even though the value isn't being copied — the typewriter contrast
  against typeset prose reads as a deliberate counter badge, and
  tabular figures keep the digits from jittering as the count
  changes. Reserved use only.

The sans ships **one** weight scale. An earlier version dual-calibrated
it — a light scale and a dark scale, the dark one shifted about 7/8 to
offset optical bloom — and the system called that *brittle but correct*.
It was brittle, and it was not correct. It doubled every weight decision
forever, the delta was imperceptible below display sizes, and a scale that
half the components track and half don't is worse than either choice. The
bloom is real, but only at display sizes, so it is corrected once in the
CSS layer on the display roles. Component code names one weight and moves
on.

### Icons

Icons are **Phosphor Icons** (`@phosphor-icons/react/ssr` for the
component, `@phosphor-icons/react/lib` for the `Icon` type). The system
deliberately avoided Lucide because Lucide's stroked-path rendering
causes visible sub-pixel overlap and `currentColor` darken-on-intersect
on dense glyphs (X, search, settings). Phosphor draws each icon as a
single merged outline path, eliminating the bleed.

Weight register:

- **`weight="regular"`** — default. Outline icons for navigation,
  inactive state, and most chrome. Reads as ink.
- **`weight="fill"`** — reserved for *active* states (selected tab,
  current sidebar item, selected `CardSelect` option). Carries the same
  "user's trail" signal as Midnight Indigo ink — fill = the user is here.
- **`weight="light"`** — illustration weight. Reserved for the large
  empty-state hero glyph in `EmptyState` (48 px stroke-1 thin).
- **`weight="bold"`** — for tiny inline icons that need to read at
  12–14 px (button leading-icon glyphs at `size={16}`).

**The reward unit's glyph is `BroadcastIcon`** (RATIFIED 2026-12-09,
decided by Jason 2026-11-21): the signal going out, for “reach”
(`MESSAGING.md` Words). It has no colour of its own. In a balance, spend
or rate line it takes the line's ink. On a report line, where reach has
landed ("You earned 25 reach"), the glyph alone takes `--ink-success` and
the words keep theirs. It is never green on a rate or a promise
(`registers.explanation-is-outside-the-table`), and never gold or violet.
RATIFIED 2026-12-10, decided by Jason with the earn-line ruling.

**A glyph takes its line's ink** (RATIFIED 2026-12-10, decided by Jason
from a rank badge with its trend glyph green and in the badge's ink, both
schemes). A rank or recency badge ("Most co-signed", "Active this week")
reports a position, not a counted crowd, so its `TrendUpIcon` is
`--text-secondary` with its words. A glyph is green only where its line
reports a crowd or a landing, as above; a card's green stays on its count.

Phosphor names use the `Icon` suffix (Phosphor v2.1+):
`MagnifyingGlassIcon`, `EnvelopeIcon`, `CaretDownIcon`, `GearIcon`,
etc. Bare names (e.g. `MagnifyingGlass`) are deprecated by the library.

#### Jurisdiction identity marks

RATIFIED 2026-08-31, by the owner's direct call, reversing a removal made
the same morning on the unqualified rule. **A jurisdiction's own flag, or
an official chamber seal, rendered at badge scale adjacent to that
jurisdiction's designation on that jurisdiction's records, is an IDENTITY
mark — sanctioned.** The no-flags rule was always aimed at DECORATION —
nationalist imagery as accent, wash, background, or emotional ornament
("civic is not partisan") — and as written it could not tell a Colorado
"C" identifying a Colorado bill from an American-flag wash setting a mood.
The owner's words: a state's own flag, or senate/congress seals, are not
partisan marks.

**The test: does the mark IDENTIFY the jurisdiction of the record beside
it, or does it SET A MOOD?** Identity is sanctioned; mood stays banned.

Scope, stated tightly so the next sweep doesn't re-remove them:

- Sanctioned: badge-scale marks beside a `role-designation` or on a
  jurisdiction hero — the four shipped surfaces (oversight jurisdiction
  heroes, elections state hero, bill cards) are the specimens.
- Still banned: flag/eagle ACCENTS, washes, red-white-blue treatments,
  any nationalist imagery doing decoration; flags inside illustrated
  pins (that entry's forbidden list stands unchanged).
- The `jurisdiction-seal` WATERMARK verdict stands: the desaturated
  flag-as-watermark experiment failed as a chromatic decal and remains
  pulled *for that use*. That entry's "pulled" is about the watermark
  form, and is not a verdict on badge-scale identity use — the two were
  conflated in the 2026-08-31 morning removal, which is what this
  ratification untangles.

**An identity mark is reproduced as issued.** RATIFIED 2026-11-04, decided
by Jason from the Voted record card rendered three ways in both schemes:
full-colour seal, greyscale seal, no seal. *"Flags should be exempt from
color rules, same as photos are."* A sanctioned identity mark keeps the
jurisdiction's own colours — the red in the US flag and in most state seals
included — and the accent rules (no red outside `--color-danger`, no amber
outside warning, no violet, pink or magenta) do not reach it, because the
system did not choose those colours: the jurisdiction did. This is the
reasoning `color.rules-bind-the-system-not-the-user` already applies to what a
person writes, extended to a third party's emblem. **It never sets a colour for
anything around it:** no ring, wash, tint or ink is taken from the mark, and
outside its own bounds the colour rules bind as before.

#### When icons earn their place

Icons are signal, not decoration. The system is restrained on purpose —
when every card title gets an icon, users go blind to all of them. An
icon belongs in the UI only when it does one of these jobs:

1. **Replaces text.** Icon-only buttons (close X, search magnifier,
   chevron toggle, hamburger). The icon *is* the label.
2. **Disambiguates text.** Thumbs-up/down for For/Against position,
   D/R caucus badges on sponsors, jurisdiction seals on bills, status
   dots on activity. The icon carries information the text alone
   cannot.
3. **Signals state.** Checkmark for completed step, warning triangle
   for errors, spinner for loading, ping for live. Semantic glyph,
   not decoration.
4. **Aids wayfinding at a glance.** Primary navigation with a small,
   stable set of destinations (sidebar). The user scans by shape, not
   by reading. Limited to durable nav — not every list of links.
5. **Is content, not chrome.** Emoji on conversation cards, brand
   logo, jurisdiction seal on bill detail. The icon is data the user
   came for.

Icons become noise when they:

- Sit next to a clear text label that already names the thing.
  "Conversations" does not need a chat bubble — it's literally the
  word "Conversations." Card titles, section headers, and form-row
  labels stand on text alone.
- Repeat on every item in a homogeneous list. If every group header
  in a settings page gets an icon, the icons stop functioning as
  signal and become wallpaper.
- Decorate a button that already has a descriptive verb. A leading
  icon on "Save" is noise; a leading icon on "Track" or "Generate"
  may earn its place if it carries action semantics the verb alone
  doesn't (a bookmark glyph for tracking, a sparkle for generation).

Test: if the user can tell what something is from the text label
alone, the icon is decoration — drop it. If the icon is the *fastest*
path to recognition (nav, status, action affordance, content), it
earns the pixels.

## Elevation Without Motion

Elevation is strictly a function of **shadow depth and ring opacity**.
The system's cardinal rule: hover states never transform. No `scale()`,
no `filter: brightness()`, no lift animation. A button on hover
brightens its background by one step and bumps its shadow one tier —
that is the entire vocabulary. This was chosen after observing that
`filter: brightness()` promotes elements to a new compositing layer and
causes sub-pixel icon wobble, and that `scale()` on cards causes layout
jitter on constrained screens.

The system is still *at rest* — but not inert. **Streaming is not
motion**: text arriving token by token, a typing indicator, a skeleton
resolving — that is content arriving, not the interface moving, and it
costs nothing from the budget below. The test is whether the thing being
animated is already on screen and already correct. Three surfaces are
permitted to move, and only three: the **Receipt** blooms once at
issuance, the **Commons** accrues under collective action (a count
climbing, a co-signer roll growing, the aurora warming as a district
nears a threshold), and the **map locator** pulses three times around
the latest delivery's tile when the map enters view, then holds. All are
governed by the same discipline — *no
motion without meaning*: motion reflects something a person actually
did, never decoration. Everywhere else, and on every hover anywhere, the
system holds. The navbar is always chrome (`material-chrome`)
and does not animate on scroll. An earlier version used a scroll-driven
animation to fade the navbar in from transparent past the first 48 px,
but it broke on app routes whose content scrolls inside an inner
container rather than the document root — the navbar would never
advance past `blur(0)`, leaving the chrome looking unblurred over
content. Static chrome everywhere is the correct register: a living
document does not bounce, and the chrome does not wait to arrive.

## Pressed States

A bright fill with an ink label cannot darken far on press: the label breaks
before the fill reads as pressed. `action-active` at `oklch(.60 .145 160)` is
about six points of lightness below rest, which is the whole available budget
— below roughly L .58 the ink label drops under 4.5:1.

Six points is a real but shallow press. Where a component needs a stronger
pressed signal than that, it must come from **ring or inset shadow**, never
from more fill darkening. This is a genuine constraint the previous
dark-fill-with-white-label CTA did not have, and it is the honest cost of the
inversion.

## Shape

Radii collapse to a short, meaningful scale:

- `radii.sm` — status pills, chrome fragments, the segments inside a
  track. Sharper, because they are pieces of something larger.
- `radii.md` — controls (buttons and fields alike), cards, most content
  surfaces. Friendly but not novelty-cute. A field beside its button
  shares the button's corner.
- `radii.lg` — modals, FABs, floating overlays. Softer to signal their
  temporary, floating status.
- `radii.full` — pills, toggles, avatars.

No 2xl, no 3xl. If a surface is bigger than a modal, it is a page, and
pages don't have corners.

## Accessibility Is a Hard Line

Three OS-level preferences are honored at the CSS layer:

- **Reduce Transparency** — glass collapses to solid zinc-50 / zinc-100
  (light) or zinc-800 / zinc-900 (dark). The layout does not shift.
- **Increase Contrast** — secondary text opacity rises from 55% to 75%
  and materials solidify.
- **Reduce Motion** — all animations and transitions clamp to 0.01 ms.

Focus is always slate, always visible, always at 2 px with a 4 px offset
(8 px on inline links). Focus is *never* removed for cosmetic reasons;
it is suppressed only when focus arrives from a mouse click
(`:focus:not(:focus-visible)`).

Interactive targets clear 24 × 24 px — WCAG 2.2's 2.5.8 (AA) — by size or by
spacing. A target is a hit area, not open space: it never sets a row's height
or a list's leading, and a text link's target is its line box. Each control's
size is chosen in its own entry; a thumb-reached, consequential act goes to 48.
**A component with a touch target declares its own size** — arriving at one by
way of padding and icon size is how the tab bar shipped 40. See
`a11y.targetSize`.

## Dark Mode: Paper Islands

Dark mode is class-based, not system-preference-based. A `.dark` class on
an ancestor (set by the theme toggle, persisted to local storage)
switches the entire tree. This is deliberate — the operator chooses
the room's lighting; we do not flip on them mid-session because the OS
changed.

**The Paper Islands Rule.** Inside dark mode, the `paper-cream` and
`paper-parchment` canvases — and every descendant of them — opt out.
Paper stays light and warm in both modes. The room around the page
dims; the page itself does not. This is enforced at the variant level
in `app/globals.css`:

```css
@custom-variant dark (&:is(.dark *):not(
  .paper-cream,
  .paper-cream *,
  .paper-parchment,
  .paper-parchment *
));
```

So `dark:` utility classes on anything inside a paper canvas are
**inert**. Ink on paper stays dark in both modes. This is the
point — statutory text, composed letters, and long-form analysis
should feel like paper under a lamp regardless of how the surrounding
chrome is lit.

**Paper in the dark room is lit, not swapped.** This corrects both prior
accounts. The rule used to say ink renders *identically* on paper in both
modes; `colors_and_type.css` meanwhile darkened paper to near-black. Neither
is what ships. The sheet stays light and **warms to lamp temperature** —
`oklch(.78 .058 68)` cream, `oklch(.77 .067 64)` parchment — under two radial
light pools anchored to the viewport with `background-attachment: fixed`, so
scrolling passes the page beneath a stationary desk lamp rather than dragging
a cone of light along with it. Deep warm shadows, a warm inset ring. Ink stays
dark on warm paper, which is the part the original rule got right. The lit sheet
is darker than the daylight one, so its secondary and status inks take darker
values under `[data-paper]` (`color.lamp-lit-paper-inks`). Source:
voyager `globals.css`; see `RECONCILIATION-2026-08.md` §4.

**Canvas pairing.** The body's canonical pair is `bg-slate-100` →
`dark:bg-slate-900`. Both are stops of the Blue Hour aurora; the dark
canvas is not a separate palette but the deeper end of the same one.
Default border color flips from `oklch(0 0 0 / 0.05)` to
`oklch(1 0 0 / 0.2)` automatically — components that rely on the
default border do not need a `dark:` modifier.

**Materials in dark mode.** Every glass tier in the `materials:` token
block ships both `bg-light` and `bg-dark` variants. They are not
symmetric: light glass is white at high opacity; dark glass is the
canvas's own hue at lower opacity (`dark-glass-takes-the-canvas-hue`),
because a dark ground needs less veil to read as a distinct surface.
Every tier takes the one ring, `borders.subtle` (`one-ring`).

| Tier | bg-light | bg-dark | Notes |
|------|----------|---------|-------|
| ultrathin | 10% white | 2% canvas-live | Toggles, hover states |
| thin | 45% white | 26% canvas-live | Cards, ghost buttons |
| regular | 85% white | 41% canvas-live | Primary content cards |
| thick | 95% white | 60% canvas-live | Modals, dropdowns |
| chrome | 35% white | 45% canvas-live | Mobile tab bar and AskSignDock — glass over scrolling content; its labels set the fill (`material-chrome.description`) |

**What `dark:` modifies — and what it does not.**

- ✅ Glass/material backgrounds, rings, text opacity ramps, default borders, semantic state colors
- ❌ Anything inside a paper canvas (the paper-islands rule above)

**The code-side consequence, stated 2026-08-28.** This rule is written as a
*rendering* guarantee, and it has a second effect nobody had written down: inside
a paper canvas every `dark:` utility is **inert**. It does not lose — it never
runs. Counted on the statutory surface alone: **39 in `BillFullText`, 13 in
`BillSummaryContent`, 6 in `BillSection`**, with more under `BillContentSection`
and `ReceiptCertificate`. They render correctly, because the light value was always
going to win, so nothing looks wrong.

**An inert utility is dead code, and dead code that reads as intent is worse than
none.** The next person to adjust a dark ink colour on a paper surface will change
it, see no difference, and have no way to know why. When a paper surface is
touched, strip the `dark:` classes inside it — that is a grep, and it is the only
part of this rule a reader can act on.
- ❌ Brand colors — Midnight Indigo and Momentum green have no dark variants. They are *the ink* and *the light* in both modes, and they hold regardless of room lighting.

## Surfaces: Five Rooms of the Same Building

The product has five distinct modes of use. Each deserves a different
register — but *not* a different system. Think of them as five rooms in
the same civic building, lit by the same Blue Hour and furnished in the
same ink. What changes between them is which material is the default,
which font family leads the content, and how much motion is permitted.

Four are *ongoing surfaces* the user can return to indefinitely — the
Reading Room, the Archive, the Writing Desk, and the Commons. The first
three are *solitary*: you read or write alone. The Commons is *plural*:
it is where the crowd gathers behind a demand and a candidate answers on
the record. The fifth, the Receipt, is different in kind from all of
them: it is *issued once* and kept. A diploma or a banknote, not a
workspace.

### The Reading Room — Conversations

The Reading Room is where someone asks a question and gets a grounded,
cited answer. It is *dialogue in session*: a transcript unfolding in
real time. This is the one surface where motion is generous — tokens
stream, citations appear, a typing indicator pulses — because it is
the one surface that is genuinely alive rather than authored.

- **Lead family:** sans for the turn-taking mechanics; serif for AI
  prose where the model is writing something that will be read rather
  than scanned.
- **Default material:** `material-thin`. Messages float; the transcript
  is not meant to feel like a static document.
- **Rhythm:** loose vertical, generous gap between turns, a single
  centered column at ≤48rem.
- **Palette emphasis:** the user's own contributions sit on a faintly
  Midnight Indigo–tinted plate — the user's trail is the primary color.
  Model responses are neutral on glass. Inline citations are Midnight
  Indigo (small, numeric, superscripted) — a citation is a trail into a
  source, which is what the primary ink means. They were oxblood until
  2026-08; a citation is also clickable, and oxblood no longer touches
  anything interactive.
- **Tactile accents:** none. A conversation is a live exchange, not an
  artifact. The Reading Room stays digital.
- **Blockquotes (in AI prose):** italic Newsreader at `--serif-quote`, full ink
  weight (`text-black/87 · /white/87`), indented behind a 4 px Midnight
  Indigo (`primary/60`) left bar. **No plate, no fill, no rounded corners.**
  The bar marks "an external voice / cited source" — distinct from
  slate, which is reserved for the system listening. Quotes flow inline
  with the transcript per "messages float / intentionally digital,
  not a document." A blockquote is a citation in long form, not a
  callout box.
- **Auto-suggested follow-ups (`SegmentFollowups`):** rendered as
  `button-secondary` (`material-regular` plate, `rounded-md`, primary
  ink), `size="sm"`, `text-sm`, wrapped flex row with
  `whitespace-normal text-left` so each button sizes to its content.
  Follow-ups are *the dialogue continuing* — the system holding the
  door open to the next likely question — so they sit at the AI
  message's content weight, not below it. Wrapped widths (rather than
  full-width vertical stacks) preserve visual rhythm in the row and
  let the user scan options naturally. **Distinct from home-page
  sample-question chips**, which stay `button-ghost`
  (`material-ultrathin`, `rounded-lg`, secondary ink) per the
  sample-question pattern in §Components.

### The Archive — Bill Pages

The Archive is where the primary source lives. Bill titles, sponsor
lists, chamber histories, vote tallies, full statutory text. This is a
*document with authority*, meant to be read carefully. It is the one
surface that deliberately echoes the physical legislative record.

- **Lead family:** serif throughout — bill titles are Newsreader at
  `--serif-display`, body analysis at `--serif-text`, and any structural metadata
  (bill number, session, line numbers, section markers) is IBM Plex
  Mono. This is the only surface where the monospace family has
  prominent visual presence.
- **Default material:** `material-regular`. The "paper" is more opaque
  here. The aurora still bleeds through, but faintly — you are reading,
  not chatting.
- **Rhythm:** dense and hierarchical. A bill page moves top-down through
  title, jurisdiction, sponsors, status, summary, text, history, votes.
  The column for body text holds to `measure.body`; metadata grids expand
  wider.
- **Palette emphasis:** semantic status drives the color. Enacted bills
  carry a green-ink **ENACTED** rubber stamp, `--ink-success`
  (`color.green-ink-is-one-token`);
  success and action are one hue, so a red ENACTED would contradict the
  palette. Vetoed bills carry a
  warning-amber **VETOED** stamp. In-committee bills carry a slate
  procedural stamp. The primary visual accent is the status stamp, not
  a button.
- **Tactile accents:** this is where skeuomorphism earns its keep. Bill
  pages can carry a faint jurisdiction-seal watermark, a postmark-style
  introduction-date stamp with a 2–6° rotation, ruled lines behind the
  statutory text with IBM Plex Mono line numbers in the left margin,
  and redline amendments where strikes are deletions and underlines
  are insertions. These are not ornaments — each signals something a
  reader needs (authority, provenance, reference, edit history).
- **Paper is reserved for the verbatim bill text view.** Only the
  `view=text` rendering of `BillContentSection` (statutory language as
  it appears in the legislative record) uses `paper-cream` parchment.
  That's the actual legislative artifact — what the user came to read
  when they want the bill's literal language. The **Summary & Analysis
  view** is AI-authored content *about* the bill, not the bill itself,
  and sits on a glass `material-regular` card. Putting paper under our
  analysis falsely claims "this is the document" when the user is
  reading our prose, not the legislature's.
- **Header summary sits flat — no plate.** The browser viewport
  already frames the page; the header (title + progress ribbon +
  temporal caption) is metadata about the bill, not an artifact, and
  doesn't need its own card chrome. Document accents (stamp,
  watermark) belong on the bill text paper below, not here.
- **Where document accents live:** rubber-stamp status,
  jurisdiction-seal watermark, postmark, ruled lines, line numbers —
  these belong **on the bill text paper canvas**, not on the
  Summary view, not on the header, and not on aurora chrome. A real
  legislative document carries its stamps and seals on the document
  itself; that's how a bill copy looks when it leaves the chamber.
  Per spec line 776, the rubber stamp sits at the top-right of the
  paper; the watermark sits centered behind the preamble at 6–8%
  opacity.
- **Temporal caption beneath the ribbon.** Don't repeat the active
  ribbon segment + RubberStamp ("INTRODUCED on 4/16/26"). Instead
  surface forward-looking signal when available — `Next: hearing on
  X` if there's an upcoming `calendarEvent` — or humanized recency —
  `Introduced 12 days ago` — with the exact date in the `title`
  attribute. Set in `role-metadata-sans`, roman, like the ribbon's own
  markers: the caption is apparatus, and serif italic is quoted human
  voice only.

### The Writing Desk — Take Action

The Writing Desk is where the user *produces* something: a letter to
their representative, a call script, a letter to the editor, an op-ed.
This is *authoring correspondence that will be delivered*. The surface
should feel like sitting down with good paper and a pen.

- **Lead family:** serif for the produced content. A letter should look
  like a letter — Newsreader `--serif-text` body, 700 addressee,
  Archivo sans for the UI chrome around the composition canvas (save
  state, recipient picker, send button).
- **Default material:** `material-regular`. The canvas itself is more
  opaque than the surrounding UI — it is the "paper" you are writing on.
- **Rhythm:** a single centered prose column at `measure.body`, generous
  margins,
  no sidebars crowding the canvas. The letter is the hero.
- **Palette emphasis:** the **Send / Seal / Publish** button is action
  green — it is the most consequential control in the product. The
  post-send confirmation is an **embossed seal**, pressed into the letter
  paper with no pigment at all. Slate ink everywhere else.
- **Tactile accents:** the canvas carries a procedural paper grain at
  ≤2% noise and faint horizontal ruling at line-height (4% black). The
  closing of the letter includes a dotted signature line with a
  letter-spaced "Your Name" label beneath it. On Send, a wax-seal stamp
  fades in (no bounce, no rotate) to confirm the correspondence has
  been sealed — pressed into the sheet, no pigment. Post-send views can show an envelope preview with a
  small slate-ink postage corner — the envelope has been issued.

### Room Tints

The ongoing rooms share one light source (the Blue Hour aurora) but not
one surface color. Reading Room stays on the aurora directly — glass
cards, translucent transcript flow, never landing on paper. The
**Commons** stays on the aurora too, for the same reason in reverse: an
ask is *live*, still gaining signatures and awaiting a reply, so it
belongs on breathing glass, not on settled paper. Archive introduces an
opaque **paper-cream** canvas where bill text actually lives — the aurora
still lights the room around it, but the statute itself sits on parchment
because you cannot read long prose through colored glass without fatigue.
Writing Desk uses a slightly warmer **paper-parchment** for the
composition canvas — the letterhead stock register, aged a shade beyond
the Archive's reading paper.

The rule: glass is for chrome, cards, modals, and navigation. Paper is
for statutory text, composed correspondence, and long-form analysis.
The choice is functional, not decorative — if the user is reading or
writing for more than thirty seconds, they need paper beneath the text.

### The Receipt — Post-Action Surface

The Receipt is the surface the user receives *after* a civic action
completes. A letter sent to their representative produces a Receipt. A
petition signed produces a Receipt. A bill tracked, a vote recorded, a
piece of correspondence delivered — each one mints an artifact the user
keeps. It is a *diploma issued by a phone*, a *banknote of
participation*. The Receipt is the only surface in the system whose job
is to commemorate.

Receipts do not behave like the other rooms. They are issued *once*,
and they are kept. They sit on opaque parchment so the
artifact reads as paper, not a glass interface. They borrow every
tactile accent the system has — wax seal, postmark, signature line,
ledger numbering, ruled-page provenance — though the seal is now an
emboss rather than a wax disc — and they introduce one
exclusive accent of their own: the **guilloche** line-work border,
the unmistakable visual signature of an issued document since the era
of engraved banknotes.

The Receipt is also the one place in the system where motion is
permitted to bloom. The aurora intensifies briefly at the moment of
issuance; the embossed seal lands last with a small shadow; the
guilloche border draws on left-to-right; the ledger number counts up
to its final value. After about 400 ms, the receipt is static — a
piece of paper the user can keep, share, screenshot, or download. On
portrait the guilloche **fades** rather than drawing left-to-right: a
320pt rule drawing across the screen reads as a loading bar, and an
issued artifact must never look like it is still loading.
Crucially, this *celebration moment* lives only on the Receipt. If
the same intensification leaked onto Reading Room messages or bill
pages, it would lose its meaning. Restraint everywhere else is what
makes the Receipt feel issued.

The palette stays disciplined even here. There is no synthwave
gradient, no magenta, no off-system color. The Receipt earns its glow
by *meaning* — the user just did something worth marking — not by
sparkle. The system already has the colors it needs to make a moment
feel ceremonial: deepened Blue Hour, a seal pressed into the sheet,
parchment that catches more light. Anything more would make the
Receipt look like a coupon.

#### The Receipt is two artifacts

*Corrected 2026-08-02, audit §3.7. The spec said landscape, max-width 56rem.
A landscape certificate on a portrait phone is not a layout problem to solve
later; it is the surface most likely to be screenshotted, and it was the
contradiction blocking the register collapse in §3.5.*

**The kept artifact is portrait HTML.** Live, selectable, linkable, on
`paper-cream`, single column at 34rem, bloom at issuance. It is issued at the
phone because that is what *a diploma issued by a phone* has to mean. The
caption stacks, the title sets around 27px, and the emboss moves inline with
the signature rule — where a notary actually presses, over the signature
rather than beside it.

**The shared artifact is a rasterised image, in three ratios.** This is not a
new idea; it is what production already does, because platforms crop
differently and a person sharing to a story and a person posting a link are
not doing the same thing.

| ratio | size at 1× | where it goes |
|---|---|---|
| tall | 1080 × 1920 (9:16) | stories, status |
| square | 1080 × 1080 (1:1) | feeds |
| wide | 1200 × 675 (16:9) | link previews, timelines |

Each ratio is **authored at its own pixel size and rendered at 2×** — never
produced by scaling another one, which is exactly how the ledger number ended
up at 5px on a phone. Every ratio carries the place-of-issue caption, the
title, the ledger number, the emboss and the guilloche. Only the wide ratio
may drop the attribution line, because it is read at thumbnail size in someone
else's feed.

**Paper is full-bleed in every export.** No glass, no backdrop-filter, no
aurora, no motion — a raster has no bloom, and the emboss has nothing to press
into unless the paper reaches the edges. The emboss is never smaller than 44px
at 1×.

### The Commons — Asks & Accountability

The Commons is the surface the other rooms were missing. The Reading
Room, Archive, and Writing Desk are all things you do *alone* — read
alone, write alone. The Commons is where you are **not** alone. It is
where one person's demand becomes a district's, where neighbors co-sign
the same words, and where a candidate has to answer for them on the
record. If the Writing Desk is the First Amendment's right to petition
exercised privately, the Commons is the **right of assembly** — the same
impulse, made plural and made public.

- **Lead family:** sans for the live, social mechanics (counts,
  co-signers, candidate responses, timestamps) — this is the present
  tense, not an archived document. Serif carries the *ask itself* on its
  own page, where its title stands on the canvas: a demand a constituent
  authored deserves the same weight a bill title gets. In a feed card the
  ask's title is apparatus and takes `role-ui-heading`, like every title
  inside a container.
- **Default material:** `material-thin` on aurora. The Commons never
  lands on paper — paper is for issued and archived artifacts, and an ask
  is *live*, still gaining signatures, still awaiting a reply. Glass keeps
  it breathing.
- **Rhythm:** a vertical feed of asks at ≤48rem; inside a single ask, a
  **roll** of co-signers and a ledger of responses that can run wider
  than the prose column.
- **Palette emphasis — two accents, as everywhere.** Midnight Indigo is
  *your trail* (where you've navigated, what you've selected). **Momentum
  green is your act and the crowd's alike** — putting your name to a
  demand and the count moving by one are the same event: the co-sign
  plate, co-signs, endorsements and counts
  climbing. Green appears where a crowd is counted
  (`registers.live.palette-rule`), and per the fill rule it is a plate
  only on the act itself; everywhere else it is ink.
- **Tactile accents:** the **signature roll** (co-signers accruing as a
  roll of names and avatars — the petition sheet), the **on-the-record
  entry** (a candidate's reply as a dated ledger line: position · bill ·
  date), the **tally** (live count in IBM Plex Mono tabular figures — the
  one place a number is meant to be *watched*), and the **threshold
  meter** (a slate bar that climbs toward the district's threshold and
  turns emerald when it is reached).
- **Motion — momentum, not ceremony.** This is the second and last
  surface where the system is allowed to move (the Receipt is the first).
  But the two are different in kind. The Receipt's motion is a *one-shot
  bloom* at the instant of issuance, then static forever. The Commons
  **accrues**: a count ticks up because a real signature landed, the roll
  grows by one real avatar, the aurora warms a notch as a real threshold
  nears — and then *holds* at the new state. It never pulses idly and it
  never invents motion that doesn't correspond to something a person
  actually did. The rule that keeps it honest is the same rule that
  governs every tactile accent: *no motion without meaning.* A moving
  number that isn't really moving is the Commons' version of
  ornament-without-meaning — forbidden.

The Commons is loud the way a full town hall is loud: not from
decoration, but because the room is full. The system's job here is to
make a single voice feel joined, and an answer feel owed.

### Where surfaces meet

Some screens sit at a boundary. The **Conversation Starter** on the home
page is a Reading Room artifact embedded in a marketing surface — the
textarea carries the Reading Room's loose rhythm but sits on a
marketing-hero material. Inline **AI analysis on a bill page** is a
Reading Room snippet embedded in Archive — it should visibly adopt the
Archive's serif body while keeping the Reading Room's citation
treatment. The rule: when a surface is quoting another surface, it
borrows the quoted surface's family but keeps its own material.

## The Newcomer's Lede

The system had a voice for institutions (Archive — clerical, exact) and a voice
for the crowd (Commons — present tense, live). It had no voice for the person
who has never read a bill, who is the user the product exists for. Every
default optimised for gravitas and prolonged reading; the newcomer arrives from
a text message, on a phone, and leaves in ninety seconds.

**The fix is not a fourth typographic register.** That was built and rejected —
a sans, larger, looser "plain" role read flat: lede, facts and action all landed
at one value and nothing told the eye where to begin. Plainness had been
assigned to the *typeface*, which then had no range left to build hierarchy
with. The newcomer is not failed by the serif. They are failed by the **words**
and by the **order**.

So the register is a writing rule and a hierarchy rule, in the Archive's own
type:

**One sentence.** Second person, present tense, what it would do to the reader.
`.role-lede` — Newsreader at `--serif-text`, 1.25rem / 1.55, `measure-lede`. It sits
directly beneath the title, above provenance. *"If you rent and you get an
eviction notice, this bill gives you 30 days to respond instead of 10."*

**Three facts.** Who it affects · where it stands · who represents you.
Secondary ink, one line each. The stage answers the newcomer's actual question
— *is it too late?*

**One action.** A single filled green plate. Everything else green on the page
is a report, per the fill rule.

**The statute is a destination, not the landing state.** Paper begins where the
statutory text begins; that transition is the door from the register into the
artifact, and it should feel like one.

### The jargon rule

The jargon term never appears alone. Either it is replaced, or what it means
follows immediately, in the same sentence, in the same voice. **A tooltip is not
a gloss** — it is jargon with a lid on it, and it fails the newcomer exactly
where they are least able to ask.

| Instead of | Write |
|---|---|
| Engrossed | Passed the House. The Senate votes next. |
| Referred to committee | A small group of legislators is deciding whether it goes to a full vote. |
| Sine die | The session ended. This bill is dead until someone files it again. |
| Fiscal note pending | Nobody has priced it yet. |
| The bill was amended on second reading | They changed it before the vote — *[what changed]*. |
| "Concerning the creation of…" | Start with the reader: *"If you rent…"* |

Sentences under 25 words. No exclamation. No second-person imperative outside
the action itself. Numbers are facts, never emphasis — *1 in 3 households*, not
*a THIRD of renters*. **Plain is not peppy**; the forbidden register still
holds. This asks the system to be legible, not friendly.

### The thirty-second path

A first-class flow, so the register has somewhere to live.

| When | What | Register |
|---|---|---|
| **0–5s · arrive** | The lede. What this does to you, before anything else paints. | newcomer |
| **5–20s · orient** | Three facts. The stage answers *is it too late*. | newcomer |
| **20–30s · act** | One green plate. | newcomer |
| **after · go deeper** | Statute, sponsors, history, full text on paper. | **Archive — the plain voice stops at this door.** |

The lede does not persist past the door and never overwrites the record. The
Archive's clerical voice is correct for the artifact; it was only ever wrong as
the *entrance*.

### Open: who writes the sentence

Every bill needs one and there are 464,269 of them. Generated then reviewed?
Generated and labelled as such? **A plain sentence that is wrong is worse than
jargon that is opaque, because the newcomer cannot tell.** This is the part of
§3.1 that is not a design decision and must not be closed by one. Unassigned.

## Tactile Accents

The system is primarily flat, translucent, and modern. Tactile detail is
permitted — encouraged, even — but only as garnish. The rule:

> A tactile accent must reference a real civic artifact (rubber stamp,
> embossed seal, signature line, postmark, ruled statute page, jurisdiction
> seal, envelope) **and** serve a communicative purpose (status,
> authority, confirmation, identity). Ornament without meaning is
> forbidden.

Accents are drawn in a 2026 register, not an iOS-6 one. They are
vector-constructed with slight imperfection — never photographic.
Textures stay below 4% noise. Ink-break on rubber stamps is a subtle
0–15% alpha variation across the mark; the geometry stays clean.

The inventory is deliberately short, and its statuses are now checkable.
It was thirteen entries in July 2026 — the audit said twelve and listed
thirteen, which tells you how carefully anyone had counted — most of them
unbuilt and one carrying the words *design TBD*. A described-but-unbuilt
accent is worse than a missing one: it reads as available, and the next
four people who need it each build a different version.

The list was cut in August. But it was cut **from the document**, and on
2026-08-02 the promotion gates were run against the codebase for the first
time. Six of thirteen statuses were wrong, in both directions. Three
"canonical" accents had never been built; two "proposed" accents were
shipped and load-bearing. The status of an accent had been tracking how
much had been written about it rather than what existed — which is the
exact failure the gates were invented to prevent.

So the rule now is: **a status is a claim, and a claim carries its
evidence.** Every canonical entry names the file it ships in. Every
proposed entry names the gate it is stuck at. A status with no evidence is
a bug, and unlike a status typed from memory, it is greppable.

**Canonical — build these, reach for them freely:**

- **Rubber-stamp status** — rectangular or oval border, 2 px stroke,
  2–4° rotation, chrome-width uppercase typography, used for bill status on
  Archive surfaces. One stamp per bill. Green ink for enacted/signed —
  `--ink-success`, never the action green — amber for vetoed, slate for procedural,
  --color-danger only for dead. It carries real information and it appears on
  every bill. *The oxblood divergence recorded here is closed: the code
  migrated 2026-08.*
- **Guilloche** — engraved line-work bands, top and bottom, on every
  Receipt artifact. Overlapping low-amplitude sine waves, 20–40 lines per
  band, slate-700 at 20–30%. The visual signature of an issued document
  since the era of engraved banknotes, and the single thing that most
  makes a Receipt read as *issued* rather than *rendered*. **Drawn
  procedurally at the width it is rendered at** — a band authored once and
  scaled takes its stroke weight with it, and at phone scale a 0.6 px
  engraving lands under one device pixel and greys into a smear. That is
  the ledger-number bug wearing a different hat.
- **Progress ribbon** — 8 px segmented bar with a chrome-width milestone label
  beneath each segment, on Archive bill pages. It encodes where a bill
  actually stands. On a failed bill it deliberately refuses to draw a
  journey it cannot verify: one red pin, one caption, no milestone row.

**Proposed — described, not sanctioned. Do not ship one from this
document alone:** postmark, jurisdiction seal, ruled page, line numbers,
the seal, the signature line, folder-tab step, lapel-pin, and envelope
preview. Each is fully specified in `tactileAccents.proposed`, each names
the gate it is blocked at, and every one of them is blocked at
IMPLEMENTATION except the jurisdiction seal, whose form is still undecided.

Three of those were canonical until the gates were run. **The seal** is
specified as a blind emboss and ships as a 40%-opacity watermark. **The
ruled page** has no implementation at all — its only trace in the codebase
is a comment saying what it pairs with. **The signature line** is not
built, and the Receipt simulates signatures in a script face, which that
accent's own rule forbids; see `openQuestions.what-is-a-signature`.
Canonical has to mean built, or it means nothing.

**Retired:** paper grain. It was the one entry that could not state a
communicative purpose — grain states atmosphere — and the system forbids
ornament without meaning.

What is forbidden: drop-shadow faux-3D, gradient bevels, inner glows,
fake depth on an element that is not paper (this is *not* a ban on the
blind emboss — the seal is a real press into a real paper canvas, and the
old wording forbade the accent the system had just specified),
photographic paper, American-flag accents, eagle
icons, or any nationalist iconography. Civic is not partisan. Ornament
without meaning is not civic — it is decoration, and decoration belongs
in a product that does not care whether its users act.

## Celebration

The system is restrained on every surface, every interaction, every
state — *with two exceptions, different in kind*. The first is the
Receipt's **bloom**; the second is the Commons' **accrual** (described
in its surface section). This section governs the bloom. When a Receipt
is issued, the system is permitted, for 250–400 ms, to bloom. The Blue Hour aurora deepens by
about 15% chroma at all three stops and then settles back. The embossed
seal scales in from 0.8 to 1.0 with a small shadow lag,
landing last so it reads as *applied* rather than *drawn*. The
guilloche border draws on left-to-right like ink applied across the
page. The numbered ledger entry counts up to its final value. After
that moment, the receipt is static — a piece of paper the user can
keep, share, or download.

This bloom is exclusive to the Receipt — the only place where the aurora
*intensifies in a single arc* and where the seal lands as a *visual
event* — pressed, not painted. Restraint everywhere
else is what gives this moment its weight. If the same bloom leaked into
Reading Room messages or Archive bill pages, it would stop meaning
anything. The Commons also moves, but it does not *bloom* — it
**accrues**, a slow gathering that reflects real collective action
rather than a one-shot payoff. The two are not the same motion, and
neither dilutes the other; the bloom marks an *issuance*, the accrual
marks a *gathering*.

What is forbidden in the celebration moment: magenta, synthwave,
off-palette gradients (the existing palette already does this work);
bounce or overshoot or spring physics (the receipt is *issued*, not
delivered by a confetti cannon); sound effects; reuse of the
celebration mechanics on any non-Receipt surface.

## Patterns

- **The Conversation Starter** — a serif-headed hero sits above a
  `material-regular` plate containing the jurisdiction picker and the
  question textarea. It is the canonical entry point. Every question
  starts here.
- **Bill Cards** — `material-thin` tiles with a small semantic status
  dot, a `role-designation` bill number, and a short title. (Corrected
  2026-08-31: this entry said "mono" while the IBM Plex Mono rule above
  had already ruled a bill number is a signpost, chrome-width sans, not
  mono — the Patterns section was an uncontrolled copy of a decision
  that had moved.) They tile in a responsive
  grid. They do not cast heavy shadows; they float on the aurora.
- **The Map** — a state-level hex grid where population weight is
  encoded as slate opacity (previously violet). Active jurisdictions
  fill; out-of-session ones fall to a pale zinc hex with a thin ring.
- **Empty States** — never blank. A Phosphor illustration icon at
  `weight="light"` sits centered inside a `card-empty` (content that did
  not arrive) or a dashed `card-placeholder` (a slot awaiting someone's
  input), under a sans-serif label that names the missing thing.
- **The FAB** — `button-fab`, the action colour with an ink label, fixed
  bottom-right. It appears only on screens where the primary action is
  ambiguous or discovery-driven, and it is that screen's one green plate.

## What NOT to Do

- Do not use violet, pink, magenta, or fuchsia as a **brand accent** — a
  button, badge, chip, stamp, or type colour. They read as consumer-SaaS
  and conflict with the civic register, and that is what the ban was
  always about. It does **not** extend to ambient light: the aurora
  curtain's 290 lobe is low-opacity gradient, not an accent, and it is
  permitted. Narrowed 2026-08 to match what shipped and what the rule
  actually meant.
- Do not use amber as a brand accent. Amber's job in this system is
  *warning*, nothing else.
- Do not color text with named grays. Use `text-black/87 · /55 · /38`
  (or the dark-mode inverse) exclusively.
- Do not use `scale()` or `filter: brightness()` in hover states.
- Do not use `transition-all` on interactive elements. Enumerate
  `background, box-shadow, color, ring` explicitly so layout-sensitive
  transitions never fire.
- Do not render headings in all-caps. The serif provides gravity; caps
  are reserved for chrome-width sans labels.
- Do not use solid paint fills for cards. If a surface needs to be
  opaque, it should feel like a modal, not a card.
- Do not author shadows outside the five elevation tiers
  (`flat`, `whisper`, `raised`, `floating`, `chrome`), and never
  tint shadows by content
  category. Shadow ink is sourced from slate-900 — one color across
  the system. Statistical marks (map tiles, status pills, sparklines,
  hex grids) get no shadow at all; color, opacity, and ring carry the
  read.
- Do not use arbitrary font-size values like `text-[9px]`,
  `text-[10px]`, `text-[11px]`, `text-[15px]`. Stay on Tailwind's
  named scale: `text-xs` (12px) is the floor for any text the user
  reads, and there is **no chrome exception** — tab-bar labels,
  signature-line labels, ribbon milestone labels, and gutter line
  numbers all sit at 12px. (Each of those was silently below the floor
  until 2026-08; if a label no longer fits at 12px, the layout is the
  problem.) Anything below 12px fails accessibility and signals that
  the design is asking the type to fix a layout problem instead of
  fixing the layout. The rare exception — a `text-[number]px` for a
  display-register treatment that genuinely needs an off-step value
  — must round up to a named step on the next lower viewport (i.e.
  never below `text-xs` even at the smallest breakpoint).
- Do not let a value's wrapped lines spread further apart than the gap
  between the value and its label. Vertical space encodes grouping: a
  label and its value are one unit, so the label→value gap must read
  as tighter than the value's own line-height (and than the gap to the
  next field). When a value can wrap — status notes, vote lines,
  addresses — tighten its leading (`leading-tight`/`leading-snug`) and
  add a hair of space under the label (`mb-1`) so the wrapped value
  coheres as one block instead of the label reading orphaned.
- Do not set bare text inside the aurora curtain band. Hue was never what
  protected opacity-based text — placement was. Below the band every rung
  behaves as documented; inside it, in the dark room, even 87% ink measures
  3.53:1. Chrome that must overlap the band carries `material-chrome`,
  which re-establishes a ground. See `a11y.contrast`.
- Do not use guilloche line-work outside the Receipt surface. The
  border is what makes the receipt feel issued; if the same line-work
  appears on bill pages or chat surfaces, it stops signaling
  *issuance* and becomes ambient ornament.
- Do not borrow the Receipt's *bloom* motion (aurora deepen, seal drop,
  guilloche draw-on) on any other surface — with the Commons as the
  deliberate exception, whose *accrual* motion (counts and rolls climbing
  under real collective action) is a distinct mechanic, not the bloom.
  The bloom makes Receipts feel issued; if it leaks elsewhere, it
  dilutes.

## Known Divergence: font-weight scales

The spec holds **one** sans weight scale. Production has **four** —
`:root` sans, `.dark` sans, `.font-serif`, and `.dark .font-serif`, each a
full nine values, the dark pair shifted ~7/8 for optical bloom.

This is recorded as a divergence rather than resolved in either direction,
and the direction is settled: **the spec is right and the code migrates.**
Deleting the three extra scales is a one-file change in `globals.css` plus a
visual pass on display type in dark mode. Do not let the spec drift back to
match the code — parallel scales are how it reached four in the first place,
and the audit's finding stands: contributors cannot track them, so half the
components eventually stop.

Until the code catches up, treat any dark-mode weight in production as
legacy. Author new work against the single scale.

## Governance

The system had none of this until 2026-08, which is how it accumulated
twelve tactile accents, two font-weight scales, and six clauses that
contradicted each other. The rules are short on purpose.

**Ownership.** The system has one owner, named in `CHANGELOG.md`. The
owner is not a gate on using the system — reach for anything marked
canonical without asking — but is the tiebreaker on anything that changes
a token, adds a role, or promotes an accent.

**How a change lands.** In this order: the change ships in the product,
then the spec is updated in the same week, then `CHANGELOG.md` records it
with a date and a one-line reason. Spec-first is how the twelve accents
happened. A spec entry with no implementation behind it must say so in
its own text — `[proposed]`, or a `status:` key — never sit alongside
built things as though it were one of them.

**Promotion.** An accent, a role, or a surface moves from proposed to
canonical only through `tactileAccents.promotion.gates`: a named owner, a
shipped implementation, a specimen in `preview/`, and a stated
communicative purpose. Demotion runs the same way in reverse and in the
same change that removes the implementation.

**Reconciliation.** This document is spec-derived, not source-derived,
and it will drift. Once a quarter someone reads it against the codebase
and marks what is real. Anything that survives two reconciliations
unbuilt gets cut, not re-promised.

**Specimens.** A specimen may print a value it resolves at render time,
because a value read off the live stylesheet cannot go stale the way a
typed one does. It must be measured the way the spec measures — a set
line, a painted pixel — and never derived, such as a width divided by an
average glyph. Ratified 2026-10-11.
A specimen is held to the rules it shows. Its frame (`preview/_card.css`)
is not exempt from the role layer: its section labels take
`role-label-caps`, its row labels `role-caption`. Its prose is a
reading surface and stops at `measure.body` at every viewport, so a
specimen rendered at 1440 is judged as rendered, not at the viewport its
card declares. Ratified 2026-10-11.
A specimen that shows both schemes side by side in its own panes is
rendered in the light page only. Under a dark page its light pane
inherits dark ink, and the stylesheet keeps no element-level light scope
outside paper; a specimen showing both schemes needs no second page.
Ratified 2026-10-12.

**Scope.** This spec binds every surface that renders Amendment, whoever
builds it and whatever frame it renders in. That includes the MCP App
widgets (`resistbot/deepspace`, `apps/mcp/.../widgets/`), which draw
inside a host's conversation. A depiction of a product surface on a
marketing page is drawn to the spec, not to what ships, and the shipped
surface conforms. A divergence in such a surface is conformance owed by
its owning repo, never a reason to bend the spec. Ratified 2026-11-09.
One exception is scoped below: a card inside a host's conversation.

**Conversation hosts.** A card drawn inside a host's conversation
(Claude, ChatGPT, any MCP Apps host) takes the host's type and its
structural colours (ground, text, borders, icons) from the host's style
variables, and keeps Amendment's status, action and chart colours and
its content: the words, the stamps, the record. It paints no ground of
its own. The page is transparent, declares both colour schemes, and asks
the host for no border, so the host's surface is the card's ground in
either scheme. A record title in a host is set in the host's sans; the
serif record title (`typography.serif-belongs-to-the-canvas`) applies
off-host. The follow-up act is one ask-next line: Phosphor
`ChatCircleText` and the question, underlined in host ink, sent to the
host's chat input. It takes no plate and no green, because a
conversation stays green-free (`registers.live.palette-rule`). Where the
host's own design guidelines are stricter (Claude's inline card holds at
most two actions), the host's guideline binds. On our own pages a
depicted conversation is the host, and a card inside it takes the
frame's ground. Ratified 2026-11-09.

**A depicted third-party UI takes that party's values.** Where an
Amendment page illustrates someone else's interface (a Claude
conversation on a marketing page), the depiction takes that party's
published structural values (text, borders, type) inside one bounded
window with a plain text label, never the party's logo or wordmark.
Amendment's status, action and chart colours and the record stay ours.
The values live raw in one scoped utility, each line citing the source
token it copies, and are exempt from the no-raw-value rule. Ratified
2026-12-14, decided by Jason 2026-12-10 on the voyager home's readers
band.

**A hosted card's shape.** The card takes its colour scheme from the
theme the host reports, on load and on change, never from the operating
system; the operating system's setting applies only outside a host. Its
coloured inks clear their contrast on every background colour the host
documents, worst case. Type takes the host's scale: its heading, body
and caption sizes and its two weights (regular and emphasized). The
status stamp keeps `role-label-caps` and its status ink as the card's
one Amendment mark; the designation is set at caption size, emphasized,
untracked. The inline card is a summary of at most five data points,
and detail (a vote's party split, a full list) belongs to the fullscreen
view. Fullscreen is the card's expansion affordance, an icon at the top
right, and does not count toward the host's action cap; the two actions
at the foot are the ask-next line and the link out. A meter or chart
track is a structural colour: the host's primary text at 10% opacity,
a dark wash on a light ground and a light wash on a dark one. A tally
bar spans votes cast, yea filled in `--ink-success` and nay drawn as the
track, in the progress ribbon's anatomy: full-round segments, 1px apart.
Under dark, a hosted card's danger ink is `--color-danger-light`, because
`--color-danger-soft` fails text contrast on the hosts' raised dark
grounds; our own pages keep `--color-danger-soft`.
Every bar on a card takes that radius and that track. Off-host, tracks
stay `--ribbon-track`. A card's other bar charts (spend by year, a
ranking) take two neutral steps: the one highlighted bar (the last full
year, the first rank) in `--ribbon-active`, the rest solid in
`--color-functional`, `--color-functional-light` under dark, which clears
3:1 against the hosted track where the ribbon's translucent fill does
not. The highlight is also named in emphasized type, since the two
fills are close in dark. A vertical column is as wide as the ribbon is
tall and stands at its true height; a value shorter than the column is
wide draws as a dot at its height, never stretched to a pill. Wherever a bar chart shows periods, on a card
or off it, an incomplete period (a year to date) draws as an outlined
bar on the track, ringed in the rest bars' fill, and its label names the
period it covers (“2026 · Q1–Q3”); a solid short bar would read as a
decline. The status stamp on a card is bare caps in its
ink, with no ring and no rotation. A short list on a card (three bills)
is rows separated by spacing alone: no header, no divider; the stage is
caption, emphasized once a chamber has passed the bill; introduced and
in committee stay regular, since referral comes with introduction. Secondary text
(an eyebrow's context, the ribbon's step names and dates, the source
line) is set at the host's caption size; the record's content (byline,
vote rows, lists, the ask-next line) at body. An eyebrow that runs out
of room drops whole clauses from its end, never characters. At narrow
widths (a card under 30rem) a period chart gives way to its headline
and a one-line change from the previous full period; the chart stays in
the fullscreen view. The five data
points count each stat or labelled value as one and a short list as
one. To stay within the host's inline height at narrow widths, a list
may show fewer rows, never fewer than two, and keeps its “All N” link
to the full list. A long excerpt (a law's lead text) clamps at six
lines inline; the rest is the fullscreen view's. The link out is “Open on
Amendment” and appears only when the card's subject has a page of its
own on Amendment; a card without one keeps the ask-next line and the
source, and never links a near substitute. An official source page
(sec.gov, congress.gov) is linked in the fullscreen view beside the
record's identifier, not at the foot. A card drawn on Amendment's own site, outside a depicted
conversation, is not hosted: it takes the system's own roles and
grounds. The source line keeps its source at every width; at narrow
widths it drops only “via Amendment” (“Congress.gov · as of Oct 20,
2026”) and wraps before it loses the source. When several bars tie for
first, every tied bar takes the highlight, and the ranks show the tie.
Wherever a law unit's history is listed, on a card or a page, enacted
changes read in the past tense (“Amended by P.L. 119-21”) and pending
ones in the conditional (“Would amend”), so the verb tells law from
proposal. A bill's text versions take plain names inline (“As passed by
the House”, “Final text sent to the President”); the official version
name (“enrolled bill”) appears in caption in the fullscreen version
list, where researchers cite it. Ratified 2026-11-09.

**Versioning.** Dated entries in `CHANGELOG.md`, newest first. No
semantic version — the system is not consumed as a package, and a version
number would imply a stability contract nobody is keeping.

## Heritage

This system has ancestors, and it is worth naming them so future
contributors know what is being honored and what is being left behind.

The closest ancestor is **Votizen** (2011–12) — a civic platform from
the late skeuomorphism era that figured out, in advance of most of the
industry, what a letter-writing interface could feel like if it took
the metaphor of a letter seriously. Votizen is where the wax-seal
confirmation stamp, the folder-tab step markers, the italic-serif
metadata voice, the rubber-stamp accent on the letter body, and the
parchment-canvas-for-composed-content patterns come from. Wherever
this system uses an opaque paper surface under serif prose, a faint
circular stamp on produced content, or a numbered tab jutting above a
section header — that is Votizen's work, translated into a 2026
register.

What is deliberately **not** carried forward from Votizen:

- **Americana star patterns** in header bands, page backgrounds, or
  ornamentation. The Blue Hour aurora does the atmospheric work
  without the nationalist connotation. Civic is not partisan.
- **Photorealistic lapel-pin renders** with chrome bevels, gloss, and
  drop-shadow dimensionality. That is iOS-6 aesthetic. The modern
  equivalent is a flat vector pin with a 1px hairline ring, as in the
  existing voting-button mark.
- **Script/handwriting fonts** as *system typography* — as a heading face,
  a display face, or anywhere in the UI. That was always the real point of
  this rule and it stands absolutely.

  **Narrowed 2026-08:** the ban does not reach signatures. A script face is
  permitted for **rendering a person's name at the moment they put it to
  something** — a co-sign, an endorsement, a vote-pledge, a sent letter — and
  nowhere else. That is not typography; it is an artifact of an act. An
  uploaded signature image still wins wherever one exists. Production ships
  `--font-signature` with a `signature-write` keyframe that draws the name
  on left-to-right; the insets deliberately over-extend so script swashes are
  not clipped.
- **Slab-serif condensed campaign-poster display type** for bill
  titles. Newsreader at `--serif-display` (opsz 60 / wght 800) carries
  gravity without pulling the register toward campaign poster.
- **Second-hue secondary CTAs** ("Follow" chips in their own accent
  colour). One action colour does that job here — Momentum green, and
  only as a filled plate on the primary act; secondary actions sit on
  neutral plates. The fill rule keeps the green scarce.

The second ancestor, loosely, is **Designing Obama** (Scott Thomas's
2009 design documentation of the Obama '08 campaign) — specifically
its discipline around institutional typography (Gotham), restrained
palette, and the principle that civic design should feel confident
rather than combative. Amendment is not a campaign and does not carry
a candidate's identity, but the temperature of that work — calm,
deliberate, modern — is the temperature this system aims for.

Neither ancestor is being imitated. Both are being cited.

## The North Star

Civic information is too often rendered in interfaces that look either
**bureaucratic** (spreadsheet gray, system-font dense) or **combative**
(cable-news reds, outrage outlines). Amendment is neither. The
bureaucratic version assumes you only want to read; the combative version
assumes you only want to fight. This system aims for a third thing:
**calm, legible, confidently modern — and quietly on your side.** The
visual equivalent of someone who knows how the system works, takes you
seriously, and helps you be heard.

**Calm is not the same as still.** The system keeps its composure
everywhere — but when a neighbor co-signs your demand, when your district
crosses a threshold, when a candidate finally answers on the record, the
interface is allowed to show that something is happening. Restraint is
the resting state, not a vow of silence. The dignity is in never
manufacturing a moment that isn't real — *not* in refusing to mark the
ones that are.

The metaphor is a living document, and the people are its authors: ink,
paper, and wax seal for the institutions; the Blue Hour light — and the
gathering crowd — for the voice that keeps amending them. Institutions
beneath, participation above. A more perfect union, rendered, and signed.
