# Ratification queue

Findings that may need a spec change. **Append-only from the code side.** Nothing here is decided until it moves into `DESIGN.md` and `CHANGELOG.md` and `spec-version` is bumped — at which point the entry is deleted from this file.

## Why this file exists

The spec has one writer. Code work generates spec questions constantly — a rule that's silent, a value nobody chose, a sentence that supports two readings — and the failure mode is fixing them inline, where there's no changelog entry and no way to find the decision later. Every drift in `CHANGELOG.md` started as a reasonable inline edit.

So: **the code side never edits `DESIGN.md`.** It appends here. A ratification pass empties the queue.

## Rules

- **Append, don't decide.** Write the finding and the proposed change; do not apply it to `DESIGN.md`.
- **Name the kind** (below). The kind determines who acts and how.
- **Attach the evidence, not the argument.** A measurement, a render, a byte count, a computed style. *When a spec sentence supports two opposite readings, that is not ambiguous prose — it is a missing measurement.* Render both readings and let the container decide; the clip, the overflow, or the contrast number settles it far cheaper than prose.
- **Cite the token, never the number.** If a proposed edit quotes a weight, hex, or size, it will re-enter the spec as an uncontrolled copy — the retired ladder came back twice that way, once in a block written the same week its retirement was ratified.
- **This repo is public.** Evidence is a render or a measurement of the design. Product analytics stay in the private memo.
- **One entry per finding.** A conformance fix that needed no decision doesn't belong here at all — just fix the code.

## Kinds

| Kind | Meaning | Who acts |
|---|---|---|
| **Conformance** | Spec is clear, code disagrees. | Code, immediately. Not a queue entry. |
| **Spec ahead** | Production hasn't caught up. | Record as Known Divergence. Don't let the spec drift back to match code. |
| **Production ahead** | The shipped artifact met a real constraint the spec didn't know about. | Update the spec. |
| **Unowned default** | Neither chose it; a framework did. | Needs a decision. *The value that reaches a rendered surface is the value the system means.* |
| **Two readings** | The spec supports both. | Render both, measure, then decide. |
| **Spec silent** | No rule exists. | Decide and write the rule, with its rationale. |

## Entry format

```
### <short title>
- **kind:** two readings
- **found:** stage 3, components/ui/Toggle.tsx — <what the code was doing and why it raised the question>
- **evidence:** <measurement, render, computed style, byte count>
- **proposes:** <the spec edit, in role/token names>
- **blocks:** <nothing | the surface that can't ship until this is decided>
```

## Cadence

Empty the queue at the end of each migration stage, or when it reaches about five entries — whichever comes first. Letting it run longer means later code work builds on undecided rules, which is how a divergence becomes a precedent.

The ratification pass produces **one commit in this repo**: `DESIGN.md` edits + a `CHANGELOG.md` entry + a `spec-version` bump, separate from any code PR. The code PR that then conforms references the version it built against.

Anything still open after a pass stays here with a note on what it's waiting for — usually a measurement someone has to take.

---

## Open

### The setup card at desktop width: an unlabelled ribbon over a two-column step
- **kind:** spec silent. **Decided by Jason, 2026-12-15;** awaiting the `/ratify` write-up.
- **found:** voyager, Home v3 (worktree `voyager-home-v3`, branch `home-v3-governing-season`). The expanded setup card (`components/onboarding/OnboardingLadder.tsx`, Show state) fills the home column (`max-w-5xl`) while its copy and field stop at `measure-lede`, so most of the card is empty at 1440. No entry covers the card's layout or its progress mark.
- **evidence:** `preview/ladder-deck.html`, light and dark at 1440 and 390. P4 (`?only=p4`) is the decision. Rejected, with renders kept on the same page: compact and spread decks (A–G), because a textless stack that doesn't open breaks the expectation set by grouped notifications, and the spec bans faux-3D; a blurred payoff preview (H); a checklist card (J, Shopify's setup-guide shape), because its step list exists so people can pick a step, and these steps go in order; radio-like circle markers (J2), which read as controls; and folder tabs (P3), which read as navigation.
- **proposes:**
  - `components.setup-card`: one card the width of the column, two columns once the card itself is 42rem wide (a container query, as `progress-ribbon.below-width` switches on its own width, because the sidebar narrows the card at `md` viewports). The lede takes `role-body` (`typography.roles.body-lead.use`: a lede inside a container); the specimen's 14px was hand-set and is wrong. The card plates its own act (`fill-rule-one-per-surface`: a card is a surface), except at Share your link, which takes `button-secondary` (a share act beside per-card plates is neutral). Across its top runs a `progress-ribbon` with no markers. Under it the current step sits in two columns: `role-ui-heading` and lede on the left, the field or act on the right. No count text: the ribbon's segments carry “N of 4”. Collapsed, the strip shows the same ribbon at a short width, then “Next: …”, the act and Show. Below `md` the step stacks and the field and act go full width. The ribbon has no markers, so the 38rem caption switch does not apply.
  - `progress-ribbon` scope: the ribbon draws any ordered journey, a member's setup as well as a bill's. Without markers it needs no caption at any width.
  - `progress-ribbon.rounded`: replaces “full per segment”. **A segmented bar is one bar:** only its outer ends are round, and the joins between segments are flat, keeping the 1px gap. This binds every ribbon, the bill ribbon included, and the setup card's shipped meter pills.
- **blocks:** the ladder change in the Home v3 PR (its builder has the ruling). Voyager's bill `ProgressRibbon` conforms after the pass.

### A field that acts on selection, alone in its column
- **kind:** spec silent
- **found:** voyager Home v3, setup card at 0 of 4. `AddressCapture` acts when an address is picked from its suggestions and has no submit button, so the right column holds only the field. In light it reads grey, close to disabled. Its input is `h-9`, below the 44 that `a11y.targetSize.component-sizes` gives inputs: conformance, fixed in the build.
- **evidence:** render in the design-reviewer pass, `/private/tmp/claude-501/s/482705671832/scratchpad/ladder/`
- **proposes:** a field may stand alone when choosing a suggestion is the act, provided Enter selects and a hint says so. Its ground is the form-field entry's, not `--canvas` on `material-regular`, so it never reads as disabled. Render both grounds in light before deciding.
- **blocks:** nothing; the build ships the field at 44

### The setup card's Show and Hide toggle: text link or ghost button
- **kind:** two readings
- **found:** voyager Home v3. The specimen draws Show and Hide as underlined text; the build uses a bordered ghost `sm` button. Folds into the open question on the disclosure control's own entry.
- **evidence:** both in the design-reviewer renders above, and in `preview/ladder-deck.html`
- **proposes:** a ghost button. Show and Hide change state on the page, so they are a control, and underlined text reads as navigation. The control declares its size in its entry (`component-sizes`).
- **blocks:** nothing

### Does --card-pad cover the featured card
- **kind:** spec silent
- **found:** voyager, after v2026.10.17.16. The featured `AskSummaryCard` pads one step larger than the standard card at both sizes (`p-5 sm:p-6`). `components.card.padding-steps-with-the-card` names one card padding and says nothing about a featured variant.
- **evidence:** not yet rendered. Render the featured card in `--card-pad` against its current padding, 390 and 1440, both schemes.
- **proposes:** either the featured card reads `--card-pad` like every card, or a second step (`--card-pad-featured`) with its reason.
- **blocks:** nothing; the featured card keeps its padding until decided
- **update (2026-10-28, `/asks` rail):** a second unequal pad in one row. The `/asks` rail card pads 16px and the feed cards beside it 20px, and the rail sits outside any `@container/card`, so `--card-pad`'s step can't reach it. Say whether a rail card reads `--card-pad`, and whether cards sharing a row must share a pad. Evidence: voyager-6e renders, both schemes, 390/1024/1440: `/private/tmp/claude-501/-Users-jason-git-voyager/de21042d-e7e6-4509-a94f-cec8582cb783/scratchpad/railC/` and `…/review/` (design-reviewer's pass, with `measure.json`).
- **update (2026-10-28, MCP sales page):** marketing feature cards. The two “Ways in” cards and the closing pilot card padded 32px and 56px; the review held them to `--card-pad` (the `--space-5` step at 1440, `--space-4` at 390), and that is what the boards now show. Say whether the marketing register gets a larger step for a feature card, or whether `--card-pad` binds there too. Evidence: Paper “MCP Sales” (`app.paper.design/file/01M61ZPHHVGQ26KXYFQ3FAFBJZ`), four boards: light and dark, 390 and 1440.

### The avatar roll on dark glass
- **kind:** spec silent
- **found:** same review. On a dark `material-thin` card the overlapping avatar discs merge with the card and each other; the 20% black inset ring vanishes on dark glass. `plate-not-mark` was measured against the canvas, not glass. Also: indigo means "your trail", and these are other co-signers.
- **evidence:** `preview/surface-commons.html` at 390 and 1440, dark.
- **proposes:** measure disc-edge contrast against the card, then render the roll with a `--border-subtle` ring.
- **also:** a single creator-org avatar on a dark `material-regular` money card loses its edge the same way (`preview/ask-promote.html`, dark). Rule the ring for one disc as well as a roll.
- **blocks:** nothing

### The tally: Plex Mono or role-stat-card
- **kind:** two readings
- **found:** same review. Commons `skeuomorphic-accents` makes the tally IBM Plex Mono; `role-stat-card` (v2026.10.17.1) is a count that leads a card, in sans. The specimen hand-builds the mono tally with literal size and weight.
- **evidence:** not yet rendered.
- **proposes:** render the ask card's count in each, both schemes, 390 and 1440.
- **blocks:** nothing

### The calendar tile's numeral, weekday and month band have no role or token
- **kind:** unowned default
- **found:** design review of voyager b67f9d67 (appearances day groups), `DeadlineTile`. The month takes `role-calendar-month`, but the day numeral is a hand-set display size and weight (`sans-display`, `text-3xl`), the weekday line is a bare `text-xs`, and the month band's fill is `bg-black/5` with no token.
- **evidence:** not yet rendered.
- **proposes:** render the numeral on `role-stat-card` against the current 30/400, with and without the weekday line, 390 and 1440, both schemes; name a token for the band fill.
- **blocks:** nothing; `DeadlineTile` is shared and keeps its classes until decided

### Does the navbar's Sign up plate count as the page plating that act
- **kind:** unowned default
- **found:** voyager #943, logged-out `/` matched state. After a ballot match, the lookup's "Sign up to save" plate and the navbar's logged-out "Sign up" plate show as two identical green plates on one 390 screen. `color.action.fill-rule-one-per-surface` says a second call to an act the page has already plated takes `button-secondary`. It never says whether navbar chrome plates the page's act.
- **evidence:** `scratchpad/shots/home-390-dark-matched.png` (amendment-design session accf800e). Both plates carry the ring and an ink label.
- **proposes:** render the matched state at 390 and 1440 three ways: "Sign up to save" plated, "Sign up to save" as `button-secondary`, and plated with the navbar Sign up demoted while logged out. Then write which surface owns the act.
- **blocks:** the size fix on "Sign up to save" ships at CTA height meanwhile
- **second call site (voyager `/mcp`, 390, both schemes):** the navbar's Sign up plate and the hero's Book a pilot plate share one screen, and they are two different acts. Rule both here.
- **third call site (bill page, signed out, 2026-12-21):** on every bill page the navbar’s Sign up plate shares the first 390 screen with the page’s own plate. On the sign-up step after a signed-out Follow, it repeats the act that Continue already plates. `preview/bill-next-step.html`: compare each state with and without `&nav=neutral`, both schemes, 390 and 1440. Proposed reading: the header is its own surface and keeps its plate, except on the sign-up route itself, where it drops.

### Title case and a separator in the brand title
- **kind:** unowned default (spec silent on casing and separators)
- **found:** voyager #943 sets brandTitle to "Amendment - Your Demands, On the Record". It renders in `<title>`, `og:title`, `twitter:title` and the PWA manifest `name`, with no visible lockup. README content fundamentals say sentence case for headings, navigation and UI text, but DESIGN.md has no casing key. The spec has no separator rule; README sanctions `·` in chrome labels.
- **evidence:** server HTML at 4c67998a. A code comment says the title case is deliberate, for the places it sits beside the site name.
- **proposes:** hoist a casing key into DESIGN.md (sentence case outside proper nouns) and a title separator rule. Render the tab title and an OG card at truncation width with " - ", " · " and ": ". Candidate: "Amendment: Your demands, on the record".
- **blocks:** nothing

### Zero-padded district designation
- **kind:** spec silent
- **found:** voyager renders the district code as "WA-03", using the shared `raceDistrict()` helper that every race card uses. The Paper boards say "WA-3".
- **evidence:** resistbot/voyager#948, Pages/Home/DistrictView
- **proposes:** pick one form for `role-designation` district codes everywhere, either padded or unpadded. Voyager proposes WA-03 so every surface matches.
- **blocks:** nothing

### Column width for a Live page with a side panel
- **kind:** unowned default
- **found:** the district view and the home push use Tailwind’s `max-w-6xl` (72rem). The register table gives Live `container.tight`, and no token covers 72rem.
- **evidence:** resistbot/voyager#948, DistrictView Delivered at 1440, about 68rem of content. The Paper district and home boards are wide too.
- **proposes:** render `container.tight` and a named wide container side by side at 1440, then say when a Live page leaves `container.tight`
- **blocks:** the post-address district page and the home push
- **update (2026-10-28, `/asks` rail):** the `/asks` index now has the same feed-plus-rail shell (voyager `asks-delivery-rail`, Jason's layout C: full-width header, then the feed and a 22rem rail starting together). Its width comes from `--breakpoint-lg` and below lg from `--breakpoint-md`, so breakpoints are doing a container token's job. A second call site for the same named container. Evidence: voyager-6e renders, both schemes, 390/1024/1440: `/private/tmp/claude-501/-Users-jason-git-voyager/de21042d-e7e6-4509-a94f-cec8582cb783/scratchpad/railC/` and `…/review/` (design-reviewer's pass, with `measure.json`).

- **update (2026-12-09, voyager #1036 home page):** the marketing home page's columns (the hero copy beside its lede, the 1152px content column, the 1440 Readers split) have no container token either. The PR's design review flagged them. Rule marketing widths along with the Live ones.
### Which register the delivery ledger belongs to
- **kind:** two readings
- **found:** `/asks/delivered` renders on `--canvas-live` with the aurora. It is a dated record of packets already sent, which reads as Archive (the Reading register).
- **evidence:** resistbot/voyager#948, DeliveredPageBody Feed at 390, dark
- **proposes:** render the Feed on both canvases at 390 and 1440 and let the container decide
- **blocks:** /asks/delivered

### “Co-sign” breaking at its hyphen
- **kind:** spec silent
- **found:** the spec protects only the district code from breaking at its hyphen. The product’s verb breaks as “Co- / sign” and “co- / signs”.
- **evidence:** resistbot/voyager#948 at 390: the DeliveredMobile and CloseMobile ledes, and the UncoveredMobile address panel
- **proposes:** extend the U+2011 / nowrap rule to “co-sign” and its inflections, or accept the break
- **blocks:** nothing

### The user's bubble in a depicted text thread on the aurora
- **kind:** spec silent
- **found:** the home “Campaigns text you every day” thread sits directly on the aurora. Its outgoing bubble is an opaque `--color-primary` fill with near-white ink (slate-300 with dark ink in dark mode). The Reading Room spec gives the user's bubble only a faint tint, which disappears on the aurora, and coloured ink may not sit on the band.
- **evidence:** Paper “Homepage”, the four Home · the push boards (1440 and 390, light and dark), section “No way back”. Jason approved the layout 2026-10-21.
- **proposes:** a bubble *depicted* in marketing (an SMS thread shown as an illustration, not a live conversation) takes an opaque primary fill on the aurora, and incoming bubbles take `material-regular`. Alternatively, extend the conversation rule to cover it.
- **blocks:** the outgoing-bubble fill on the voyager home build
- **also:** Paper “MCP Sales” (`app.paper.design/file/01M61ZPHHVGQ26KXYFQ3FAFBJZ`) uses the same opaque outgoing bubble on material panes: the chat demo on all four boards, and both chat storyboard boards.
- **update (2026-11-04, `/organizations` hero):** a third depicted thread, and the first where the other side is an organization's own number. The supporter's share code goes out as the primary bubble; the org's confirmation comes back in `material-regular` bubbles, on the bare aurora, above the org card. Three surfaces now draw the same bubble from one voyager file (`components/home/text-bubble.ts`: `role-body`, the 1rem radius with one 0.25rem tail corner, 12/16 padding), and nothing in `DESIGN.md` names it. The ruling should name the depicted bubble as a component entry (radius, tail corner, padding, max width, the two fills and their inks), not only the outgoing fill, so wireframer and voyager cite one key. Evidence: `preview/orgs-hero-thread.html` (`?dark`), 390 and 1440.

### Ink on a `--color-primary` plate
- **kind:** unowned default
- **found:** no token owns ink on a slate primary plate. The home thread's outgoing bubble (`components/home/HomePushSections.tsx:174`), `components/donate/AmountPicker.tsx:56` and `components/session/ReferralBanner.stories.tsx:22` each hand-pick `text-white`, and the Paper board uses white at 94%. The dark counterpart is spelled `dark:text-primary` (the `--color-primary` utility), which is easy to misread as `--text-primary`.
- **evidence:** resistbot/voyager#948 NoWayBack story, rendered by the design reviewer. Light, white on `--color-primary`: 14.6:1. Dark, `--color-primary` on the `--ribbon-active` dark value: 9.85:1.
- **proposes:** name the pair, e.g. `--ink-on-primary`: `--color-white` in light, `--color-primary` on the light plate in dark. Settle 100% against 94% white from a side-by-side render; both clear 4.5:1.
- **update (2026-11-10, Promote step):** production's dark selected amount chip (`AmountPicker.tsx:56`) separates from the dark card at about 1.13:1; the plate itself is invisible, and only its label marks the selection. `preview/ask-promote.html?dark` draws this entry's proposal instead.
- **blocks:** nothing. The token would replace three literal sites.

### One inset for every rule inside the sidebar rail
- **kind:** spec silent
- **found:** voyager branch `sidebar-nav-spine` (nav B, uncommitted). The group divider is inset 20px (`mx-3` expanded, `mx-2.5` collapsed). The user-menu foot's rule runs full-bleed across the 240px rail. The rail now has two rules with two insets, and nothing says which is right.
- **evidence:** `preview/nav-spine.html` B, and the branch's Sidebar stories, collapsed and expanded, both schemes, 1440. design-reviewer flagged it.
- **proposes:** one inset for every rule in the rail. Render both (inset like the divider, or full-bleed like the foot) and pick one.
- **blocks:** nothing

### The sidebar's group divider is content structure, not chrome
- **kind:** spec silent
- **found:** same branch. `components.navbar` and `chrome.recession` say desktop chrome takes “no fill, no blur, no hairline, no shadow”. The nav B divider is a `--border-subtle` hairline inside the rail. Read literally, recession strips it.
- **evidence:** same renders. The rail's edge is gone, and the divider and foot rule are the only hairlines left.
- **proposes:** `components.sidebar` states that recession's “no hairline” governs the rail's boundary with the page, not rules that group its rows. It is also in the voyager PR's For-ratification block.
- **blocks:** nothing

### No sans intro role or counted sans measure
- **kind:** spec silent
- **found:** voyager `asks-delivery-rail`, the `/asks` index lede: `--text-secondary` at `text-sm`, hand-typed, capped at `--measure-body` from lg up and uncapped between sm and lg. `body-lead` is serif marketing copy, and the measure tokens count serif lines. Nothing names a sans page intro or its line.
- **evidence:** voyager-6e renders, both schemes, 390/1024/1440: `/private/tmp/claude-501/-Users-jason-git-voyager/de21042d-e7e6-4509-a94f-cec8582cb783/scratchpad/railC/` and `…/review/` (design-reviewer's pass, with `measure.json`). Related: “No role-body-lead utility in voyager” and “Hero lede measure beside a side panel”.
- **proposes:** a sans intro role (or a ruling that a page intro under a sans h1 takes `role-body` in secondary ink), plus a measure for it at every width
- **narrowed (v2026.12.12.1):** `body-lead` is sans and carries `measure.lead`, so a marketing intro is settled. Still open: a product page intro under a sans h1, such as the `/asks` lede at `text-sm`.
- **blocks:** nothing

### The wordmark's weight at chrome size
- **kind:** unowned default
- **found:** MCP sales page nav. `assets/wordmark.svg` didn't render in Paper, so the boards set “AMENDMENT” as live Archivo at `--sans-chrome`, chrome size and `--track-chrome`, in `--text-primary`. The weight is 500 because nothing names one. `DESIGN.md`'s `wordmark-metrics` question is still open.
- **evidence:** Paper “MCP Sales” (`app.paper.design/file/01M61ZPHHVGQ26KXYFQ3FAFBJZ`), four boards: light and dark, 390 and 1440, nav.
- **proposes:** name the wordmark's weight in `wordmark-metrics` and re-measure `assets/wordmark.svg` against it, so live text and the asset agree
- **blocks:** nothing; the boards keep 500 until decided

### A code surface has no token
- **kind:** unowned default
- **found:** MCP sales page, the GraphQL card's tool list. The code block sits on `--color-primary` in light (a dark slab with white 87% mono ink) and on a canvas-tinted panel with a hairline in dark. Neither the fill nor the ink is a token, and no role covers set-off code. Plex Mono is the system's mono.
- **evidence:** Paper “MCP Sales” (`app.paper.design/file/01M61ZPHHVGQ26KXYFQ3FAFBJZ`), four boards: light and dark, 390 and 1440, “Two ways in”.
- **proposes:** a `--surface-code` fill and ink pair per scheme (or a ruling that code sits on `material-regular` in primary ink like any card content)
- **blocks:** nothing
- **in dark:** the Paper dark boards keep the tool list on an opaque dark slab with an inset hairline; voyager drops the fill in dark and keeps only the inset `--border-subtle` ring, because no dark slab token exists (`McpSalesSections.tsx` `codeSurface`). Rule both schemes together.

### A serif statute citation in a sans apparatus row
- **kind:** two readings
- **found:** MCP sales page. The same record title takes two faces on one page: in the chat demo's bill card, “Lindsey O. Graham Sanctioning Russia and Iran Act of 2026” is serif bold (matching `role-display-minor`), and in the Alerts inbox row the same title is sans `role-body`. The join diagram sets “50 U.S.C. § 4811” in sans. One reading: the record keeps its serif wherever it is a title. The other: inside an apparatus row or card, titles are sans.
- **evidence:** Paper “MCP Sales” (`app.paper.design/file/01M61ZPHHVGQ26KXYFQ3FAFBJZ`), four boards: light and dark, 390 and 1440, “Why not web search” (chat bill card, join diagram) and “Know when the record moves” (inbox).
- **proposes:** render the bill card's title and the inbox row's title both ways at 390 and 1440, then say which face a record title takes inside a card or row
- **blocks:** nothing

### A button-secondary on a card of the same material
- **kind:** spec silent
- **found:** MCP sales page, the closing pilot card. The act is `button-secondary` (a `material-regular` plate) on a `material-regular` card, so the plate is the card's own fill and only the `--border-subtle` ring marks it. It reads as a faint outline, weaker than the email link under it.
- **evidence:** Paper “MCP Sales” (`app.paper.design/file/01M61ZPHHVGQ26KXYFQ3FAFBJZ`), four boards: light and dark, 390 and 1440, closing section.
- **proposes:** say whether a secondary plate on its own material steps to `material-thick` (or another fill), or whether the ring alone is the intended edge
- **blocks:** nothing


### A sentence-case qualifier opposite a card heading
- **kind:** spec silent
- **found:** the Alerts inbox card's header sets “Inbox” on the left and “Bills you follow” opposite it in `role-metadata-sans`. Hard rule 7 makes a labelled status opposite a heading a rail in `role-label-caps`, and `chrome-sites-are-closed` allows that role only on the divider and the status stamp. The qualifier is neither a count nor a status.
- **evidence:** Paper “MCP Sales”, four boards, “Know when the record moves”.
- **proposes:** say which role a qualifier opposite a card heading takes, or fold it into the heading (“Inbox · bills you follow”)
- **blocks:** nothing
- **another site (voyager `/data`, 2026-11-03):** “Grouped by job. Lobbying tools and the five briefs are on the Data plan.” in `role-metadata-sans`, opposite the serif h3 “What the connector can do”. Hard rule 7 pairs a serif heading with `role-metadata`, but that rule is written for counts. Render both roles at both widths.

### The join diagram's connector ink
- **kind:** unowned default
- **found:** the MCP sales page's join diagram draws its arrows in `--text-secondary` ink. That was raised from `--text-tertiary`, which is estimated at about 2.7:1 on the band, below the 3:1 non-text floor. No token owns a diagram connector.
- **evidence:** Paper “MCP Sales”, four boards, “Why not web search”. The contrast is unmeasured: Paper can't be sampled, so the figure is arithmetic against a nominal band.
- **proposes:** sample both inks in a browser render, both schemes, then name a connector ink (or rule that connectors take `--text-secondary`)
- **blocks:** nothing

### Set-off code at phone width: scroll or stack
- **kind:** spec silent
- **found:** voyager `/mcp`, the GraphQL API card's tool list. As a `pre` aligned with padding, it scrolled from 326px to 419px at 390. Notes were cut mid-word with no cue, and the scroll region took no keyboard focus. It now ships as a `dl`: tool and note on separate lines below `sm`, two columns above it. Related: “A code surface has no token”.
- **evidence:** browser render of voyager `/mcp`, both schemes, 390 and 1440 (design-reviewer pass, 2026-10-28)
- **proposes:** say whether set-off code may scroll sideways inside a card, and if it may, what cue and focus it needs
- **blocks:** nothing

### A depicted chat reply in serif inside a material pane
- **kind:** two readings
- **found:** the `/mcp` chat demo sets the model's replies in `role-body-serif` inside `material-regular` panes. The conversation rule makes the container boundary the voice boundary, so a reply is serif only on the canvas. One reading: a depicted chat pane is a canvas standing in for the product. The other: it is a container, so its replies are sans.
- **evidence:** voyager `components/mcp/sales/McpSalesSections.tsx` (`ChatPane` children); Paper “MCP Sales”, both 1440 boards, “Your model’s training stops”
- **proposes:** render sans and serif replies in the pane, both schemes, then rule
- **blocks:** nothing

### A tinted foot well on a card
- **kind:** spec silent
- **found:** the `/mcp` hero answer card's foot row (“Claude alone: …” and `show_bill`) is drawn on the boards as a faint filled well, rounded at the bottom. No token owns a subtle fill inside a card. Voyager ships the hairline only.
- **evidence:** Paper “MCP Sales”, four boards, hero answer card; voyager `components/mcp/sales/McpSalesSections.tsx` (`AnswerCard` figcaption)
- **proposes:** name a fill for an inset well inside a material card, or rule that the hairline is the whole separation
- **blocks:** nothing

### Must mid-card content align across a row
- **kind:** unowned default
- **found:** `/pricing` plan cards align their tops (`components.card.eyebrow-declares-its-height`) and feet (`components.card.foot-docks-in-a-row`), but the price floats with the description's wrap. Free's price sits 24px above its neighbours' at 1440.
- **evidence:** design-reviewer render of voyager `/pricing`, 1440, 2026-10-29
- **proposes:** render subgrid against the current layout at 1440; rule whether a row aligns its prices or only its foot
- **update (2026-10-29, rebuilt `/pricing`):** still open after the rebuild. At 1440, “$0” sits at 248px and “$200” at 272px in the plans row, because the descriptions wrap to different lengths.
- **blocks:** nothing

### A word in a price slot: `role-stat-price` or a step down
- **kind:** spec silent
- **found:** `role-stat-price` (v2026.11.04.8) holds a price that leads a card. On `/pricing` the data-access cards also put a word (“Custom”) in that slot. In `role-stat-display` at 1440, “Custom” measured 286px wide against “$900” at 181px, so the word outweighed the figure beside it.
- **evidence:** voyager render `v5/pricing-1440-light.png` (mcp-sales-page session); re-render on `role-stat-price` at 390 and 1440, both schemes
- **proposes:** rule whether a word takes `role-stat-price` or steps down to `role-stat-card`
- **blocks:** nothing; voyager swaps its 36px one-site override for `role-stat-price`

### A segmented control outside a form
- **kind:** spec silent
- **found:** voyager `/pricing` is getting a Monthly / Yearly billing-period switch above the plan rows. `components.segmented-control` scopes the control to “two or three mutually exclusive options, inline in a form”, and its track is `components.input`’s recess so it reads as part of the form. A page-level view switch has no form to belong to.
- **evidence:** design spec sent to voyager mcp-sales-page session, 2026-10-29; render pending
- **proposes:** render the switch as the segmented control and as `components.tabbar`, at 390 and 1440 in both schemes, and rule whether a page-level view switch takes the recessed track
- **blocks:** nothing; it ships as the segmented control until ruled

### Hover on a segment
- **kind:** unowned default
- **found:** in voyager’s new `components/ui/segmented-control.tsx`, hovering an unselected segment raises its label to `--text-primary`, the selected segment’s ink, with no background step. `components.segmented-control` doesn’t specify hover.
- **evidence:** design-reviewer render, Storybook `primitives-segmentedcontrol--three-options`, 1440, 2026-10-29
- **proposes:** render ink-on-hover against a background step, both schemes, and rule how hover differs from selected
- **blocks:** nothing

### A featured card in a comparison row
- **kind:** spec silent
- **found:** on `/pricing`, only the green plate tells you which plan is recommended. Comparable pages single out one plan by structure: a 2px dark border (Supabase), a tinted panel plus a pill (Notion, Perplexity), or a taller card offset upward (Raycast, Supabase). The offset would break `eyebrow-declares-its-height` and `foot-docks-in-a-row`. The redesign gives the featured card a 2px `--text-primary` ring plus a “Recommended” eyebrow in `--ink-success`, which marketing may use per `registers.explanation-is-outside-the-table`. Nothing names a featured-card treatment.
- **evidence:** pricing comparables read 2026-10-29 at 1440: Linear, Vercel, Raycast, Perplexity, Claude, Supabase, Notion. The voyager `/pricing` render follows.
- **proposes:** render ring + eyebrow against eyebrow only, both schemes, at 390 and 1440, and name the treatment under `components.card`. Measure the green eyebrow on the card material by painting.
- **update (2026-10-29, design-reviewer):** the 2px outline reads as selection. With “Subscribe to Advocate” keyboard-focused in dark, the near-white card outline is brighter than the slate focus ring inside it (`focus.color-dark`); both are 2px rounded rings.
- **update (2026-12-09, live amendment.app, external review):** the row now has a fourth card. Advocate takes the 2px `--text-primary` ring. Data (“Custom / From $1,000 / month”) takes a full-card `--ink-success` wash at 12% with no `--border-subtle` ring, which puts “Custom” in `--ink-success` at 4.09:1 in light (7.54:1 dark). That breaks the 10% green-tint cap in `color.action` and tints a card nobody can press. Proposed: every non-featured card, the enterprise or custom one included, stays on `material-regular` with `--border-subtle`; “Custom” takes `--text-secondary`, since it reports nothing; and its act is `button-secondary`. Render: `crop-pricing-cards-light.png` in `~/.gemini/antigravity/brain/5fff2e2a-3d60-4056-828b-7f0c8478af7f/`. Not re-measured in this repo.
- **blocks:** nothing

### A display role inside a card sizes to the viewport
- **kind:** unowned default
- **found:** `role-stat-display` sets its size with `vw`, but `--card-pad` steps with the card’s own width. On `/pricing` at 1024, “Custom” fills its card’s 275px content box exactly.
- **evidence:** design-reviewer render of voyager `/pricing`, 1024 and 1440, 2026-10-29
- **proposes:** render the price row at 1024 and 1440 with a size keyed to the card (container units) against the current one; rule whether a display role inside a card reads the card’s width
- **update (2026-10-29):** `/pricing` no longer reaches this. Its prices moved to a fixed 36px under Jason’s ruling (see “Words in `role-stat-card`”). The question stays open for any `vw`-keyed role set inside a card.
- **blocks:** nothing

### The opaque ink ground is warm on a cool aurora
- **kind:** two readings
- **found:** `--canvas` is the opaque ground `color.ink-needs-an-opaque-ground` requires. Dark sets it to `--color-zinc-900`, “warm zinc, because it sits under the ink layer”. Surfaces painted with it float over the Blue Hour aurora: voyager’s `ink-plate` utility under toasts (`components/ui/sonner.tsx`), the share-code button and `AskSummaryCard`. There it reads as a warm brown-black slab. Jason, on the same failure in the segmented control: “gray on aurora … looks terrible”. One reading puts the warm zinc under ink, below every layer. The other gives the ground the aurora’s family, because the ground is itself a surface that sits on the aurora.
- **evidence:** `preview/dark-fills-on-aurora.html`, dark, 1440, first swatch against dark `material-regular`; 2026-10-29
- **proposes:** keep `--canvas` opaque but take it from the canvas’s own cool family in dark: an opaque Blue Hour step, such as `--canvas-live` itself or one lift above it. Contrast stays fixed and measurable, which is the token’s whole job. Render toasts and the ask summary card on both values, both schemes, at 390 and 1440, and paint every coloured ink against the new ground before ratifying. Light `zinc-100` is a separate question; render it on the light aurora too.
- **blocks:** nothing

### Reduced-transparency glass lifts toward white
- **kind:** two readings
- **found:** under `prefers-reduced-transparency`, `a11y.reducedTransparency` collapses dark glass to `color-mix(canvas-live 86%, white)` (`material-thick`/`material-chrome` at 92%). The stylesheet’s own comment says the aurora is not suppressed on this path. So every card, sheet and bar becomes the opaque grey lift Jason rejected on the segmented control (“muddy … some kind of gray on aurora”, and superseded by glass). The dark tiers themselves follow `materials.dark-glass-takes-the-canvas-hue`, which moves toward the canvas hue, not toward white. The fallback breaks the rule its own tiers keep.
- **evidence:** `colors_and_type.css` reduced-transparency block (the `.dark .material-*` color-mix lines); `preview/dark-fills-on-aurora.html`, fifth swatch; 2026-10-29
- **proposes:** in dark, the fallback is the tier’s own canvas-hue colour at full opacity, cool and stepped by tier, rather than a mix toward white. Keep the separation between tiers, which is why the lift exists. Render all five tiers under emulated `prefers-reduced-transparency` on the dark aurora, current against proposed, at 390 and 1440.
- **blocks:** nothing

### Law pages: a history strip where the bill page has its progress ribbon
- **kind:** spec silent (new component)
- **found:** a law has no stages, so the ribbon’s slot carries one tick per recorded change, drawn in the ribbon tokens. The last tick is `--ribbon-active`. The strip names its two ends: “Added Aug 16, 1954” and “Last amended Dec 20, 2019 · Pub. L. 116–94”. With dense histories the ticks merge: § 501’s 1960s to 1980s run together into bars at 390 (design-reviewer).
- **evidence:** `preview/law-section.html` (54 changes) and `?unit=s7410` (6 changes), both schemes, 390 and 1440
- **proposes:** a `components.history-strip` entry with a minimum tick gap, merging ticks into one longer mark when they collide
- **blocks:** voyager’s law section page

### Law pages have no primary act
- **kind:** spec silent
- **found:** section and container pages carry no green plate: Track is `button-secondary`, beside the official-source link. They have no summary/text toggle (the text is the landing state), so there is no newcomer lede. The `/law` index’s Look up is that surface’s one plate. The reviewer supports the plate reading. Whether a law page owes a newcomer a lede is Jason’s call.
- **evidence:** all four `preview/law-*.html` specimens
- **proposes:** rule (a) no plate on a reading page that offers no act, and (b) lede or no lede on law pages in v1
- **blocks:** nothing; voyager can build either

### Law pages: container page identity and contents
- **kind:** spec silent
- **found:** a container page’s `role-ceremonial` identifier is the unit’s own designation (“PART I”, “TITLE 26”, “PART 52”), and the full citation moves to the facts line. A five-part citation as the identifier wraps three lines at 390. Its table of contents sits on `material-regular`, not paper, because it is our apparatus, not the law’s words. Separately, the section page’s paper head repeats the h1’s citation and title, which costs three serif lines at 390 before any text (design-reviewer).
- **evidence:** `preview/law-container.html` (Part I, `?unit=title26`, `?unit=cfr52`) and `preview/law-section.html`, 390
- **proposes:** ratify designation-as-identifier and contents-on-material. Render the section page with and without the paper head and rule.
- **blocks:** nothing

### Statutory markers need a type role
- **kind:** spec silent
- **found:** “(a)” and “(A)” are different units of law, so their case is meaning. `role-designation` uppercases and cannot carry them. The specimen sets markers in the paragraph’s own `role-body-serif` at `--serif-semibold`, with an indent per level, and subsection heads in `role-display-minor`.
- **evidence:** `preview/law-section.html` paper, both schemes
- **proposes:** a marker rule under the Archive register: inherit the text role, weight one step, never transformed
- **blocks:** voyager’s section body

### Law pages: authority links and their strength
- **kind:** spec silent
- **found:** a statute page lists “Regulations that implement it”: CFR parts whose authority line cites the section, sorted by how many of their sections do. A CFR part or section mirrors it as “Statutes it implements”, with the CFR’s own “Authority:” line under the title. The count is the row’s only emphasis, in `--text-primary` at one weight step, with no bar and no fill. The module is omitted at 0 (§ 501), and the link is part-level by construction.
- **evidence:** `preview/law-section.html?unit=s7410` (42 parts), `?unit=cfr5221`, `preview/law-container.html?unit=cfr52`, both schemes, 390 and 1440
- **proposes:** ratify count-as-emphasis for ranked relationship rows (ink plus weight, no meter), and rule whether a list whose rows share one agency names it once in the sub-line
- **blocks:** voyager’s law section and CFR part pages

### Values the spec names but the stylesheet doesn’t expose
- **kind:** spec ahead
- **found:** the spec names hover and input fills by material tier (material-thick is the secondary-button hover; ultrathin is hover states and form backings), but those tiers are classes, not custom properties, so a `:hover` rule has to retype their values. `button-secondary` declares no hover of its own, while `button-ghost` says “material-thin alpha”. `measure.body` has no custom property either, so `.text` hand-types it.
- **evidence:** `preview/law-pages.css` (`.btn2:hover`, `a.row:hover`, `.field`, `.text`)
- **kind, re-read 2026-12-14:** conformance owed by this repo's `colors_and_type.css` (the spec names the values). Due in a stylesheet pass, with a `build-tokens --check` against voyager.
- **proposes:** emit `--material-*-bg` and `--measure-body` custom properties from `colors_and_type.css`, and name `button-secondary`’s hover
- **blocks:** nothing; the specimen annotates each copy

### Long law text: the disclosure control and where fold apparatus sits
- **kind:** spec silent
- **found:** `surfaces.archive.long-statute` (v2026.11.04.12) rules how a long section folds. Not ruled: the control that does the folding, and which pieces of fold apparatus sit on the paper.
- **evidence:** `preview/law-long.html` (`?v=land|shut|modfold|modlink`, `&dark`), `preview/law-section.html`; Paper “Law Pages” rows “Long §”
- **proposes:**
  - A `components.disclosure` entry: hit area, Phosphor caret-down turned 180° when open, the lane grid (marker, title, length, caret), and that an open paragraph’s text sits in the body, never inside the control.
  - A ruling on which fold apparatus belongs on the paper (Expand all, word counts, “Opened at…”) and which belongs on the aurora above it.
  - A ruling on whether Expand all turning every caret counts as committed-state feedback.
- **blocks:** voyager’s section body for long sections

### Serif roman 600 has no class
- **kind:** spec ahead
- **found:** `emphasis-serif-inline` (roman 600) has no class or axis token. Inside `role-body-serif`, `font-weight: 600` computes but never renders, because the role’s `wght` axis wins. The specimen’s markers carry the axis by hand.
- **evidence:** `preview/law-pages.css` `.text .mk`, `.fold.para .mk`
- **kind, re-read 2026-12-14:** conformance owed by this repo's `colors_and_type.css` (`typography.emphasis-serif-inline` exists). Due in the same stylesheet pass.
- **proposes:** a class carrying the 600 axis value, and a `--line-box-display-minor` token alongside `--line-box-metadata-sans` (the cited-unit rule hand-computes it)
- **blocks:** nothing; the specimen annotates both

### Row actions: different acts, one per row
- **kind:** spec silent
- **found:** `components.row-action` covers one action repeated down a list, such as Write beside each senator. The after-co-sign page and the bill page’s after-pick state stack different acts, one per row (Write, Follow, Share), each with its own leading text.
- **evidence:** Paper “A2 — ask page after co-sign” and “Bill page · Support / Oppose — after a pick”
- **proposes:** extend `row-action` to a list of different acts: same secondary ink, `role-metadata-sans` size and `--sans-medium` weight, and a fixed trailing slot
- **blocks:** nothing

### Segmented control labels at narrow width
- **kind:** unowned default
- **found:** the chat demo picker uses "Is it law?", "Quoted from the Code" and "Who lobbies on it" at 1440, and "The Code" and "Lobbying" at 390. The spec says nothing on narrow labels for a segmented control (`components.tabbar.shortLabel-required` covers the tab bar only), or on whether segments are equal width or sized to their content. At `role-body`, "The Code" overflows a 71px equal segment.
- **evidence:** Paper "Chat demo storyboard — real cards — 390" (design-reviewer, 2026-11-03)
- **proposes:** one parallel set at both widths, such as "Is it law?", "What it says" and "Who lobbies", content-sized at `--space-3`. Render it against equal segments with the current set at `role-body` in the 326px track, and rule.
- **blocks:** the `/data` chat demo picker

### Quoted statute in a reply
- **kind:** spec silent
- **found:** scene 2 quotes 26 U.S.C. § 530A(a) inside the reply as a blockquote in serif roman, secondary ink, with a left rule. `role-quote` is quoted human voice only.
- **evidence:** Paper "Chat demo storyboard — real cards — 1440", scene 2
- **proposes:** render the quote at `role-body-serif` in primary and in secondary ink, and rule
- **blocks:** nothing; the law pages may want the same answer

### Text arrows on outbound links
- **kind:** unowned default
- **found:** the shipped cards mark outbound links with a "↗" text glyph ("Read at the source ↗", "Amendment ↗"). Hard rule 18 binds icons to Phosphor and says nothing of text glyphs.
- **evidence:** `law_card.html`, `sources_card.html`
- **proposes:** Phosphor ArrowUpRight at text size in place of the glyph; render both and rule
- **blocks:** nothing

### Column, pane and verdict labels
- **kind:** unowned default
- **found:** voyager `/data` sets the side-by-side's pane labels, comparison column headers, the failed verdict and the bill card's “9 public companies lobbied on it” in `role-field-label`, secondary ink. `role-field-label` is a form field's name in primary ink. The spec names no role for a column header or a figure caption.
- **evidence:** voyager `components/mcp/sales/McpSalesSections.tsx` `columnLabel` (branch mcp-sales-page, uncommitted; design-reviewer, 2026-11-03)
- **proposes:** render the 1440 header row and pane labels three ways, both schemes: field-label in primary, field-label in secondary, and `role-metadata-sans`. Rule from the render.
- **blocks:** nothing; ships as field-label in secondary until ruled

### Inline code at caption size
- **kind:** spec silent
- **found:** the step line “Used Amendment · `show_bill`” is `role-caption` with the tool name in `font-mono`. `role-code` is 0.875rem and can’t sit inside 12px text.
- **evidence:** voyager `/data` side-by-side step line (design-reviewer, 2026-11-03)
- **proposes:** name a caption-size code variant, or rule that a caption carrying code steps up a size
- **blocks:** nothing

### The Close section's outline
- **kind:** unowned default
- **found:** on `/data`, the Close section's only heading is the pilot card's `role-ui-heading` h2. The sign-in list comes before it in the DOM, so heading navigation files the three sign-in points under the Trust section’s “Where the data comes from” h3.
- **evidence:** voyager `/data` Close section (design-reviewer, 2026-11-03)
- **proposes:** render three options in both schemes and rule: (a) a serif outline heading above the sign-in list, (b) the list moved into the pilot card, (c) as shipped
- **blocks:** nothing

### Sans semibold body as a row lead or term
- **kind:** unowned default (the sans twin of “Serif roman 600 has no class”)
- **found:** comparison-table questions, the briefs label and the sign-in terms on `/data` are `role-body` with `font-semibold`. The Paper board agrees: 16px at 600. No role owns it.
- **evidence:** voyager `/data` (design-reviewer, 2026-11-03); Paper “MCP Sales”, “Data & MCP” boards
- **proposes:** name a sans semibold body role, or sanction the literal as a term weight; rule together with “Serif roman 600 has no class”
- **blocks:** nothing

### Brand marks in the install picker
- **kind:** spec silent
- **found:** Jason asked for each client’s mark beside its label in the four-client picker, monochrome and in the label’s ink: primary on the selected segment, secondary on the others, so it inverts with the scheme like the rest of the site. The icon rule says Phosphor, and Phosphor carries only the OpenAI mark. The Claude, Cursor and VS Code marks come from Simple Icons (CC0; VS Code from 12.0.0, since later releases dropped Microsoft marks). At 1440 the mark sits left of the label (18px, 8px gap). At 390 it stacks above the label, and the segment grows from 44 to 56px tall, because a side-by-side mark does not fit an 84.5px segment.
- **evidence:** Paper “MCP Sales”: the hero picker on all four Data & MCP boards, and the three states on “install picker, the other three clients — 1440”
- **proposes:** rule that third-party brand marks are not icons, so the Phosphor rule does not cover them: monochrome, in the adjacent label’s ink, at the icon size of the control they sit in, never in brand colour. Confirm the stacked 390 segment.
- **blocks:** the voyager build of the `/data` hero install block (with the entry above)

### Comparison table tiers
- **kind:** spec silent
- **found:** the `/data` “Against the field” matrix drew its column heads, group heads and rows at nearly one weight and size: sans 16 for the heads, sans 18 semibold for the groups, sans 16 for the rows, with every rule at 10%. Jason called the tiers indistinct. No role owns a table column head or a table group head.
- **evidence:** Paper “MCP Sales”, “Against the field — header and row hierarchy — 1440 dark”; voyager `/data` before the change
- **proposes:** a table column head is `role-label-caps`, with the featured column in primary ink and a 20% rule under the header row. A table group head is `role-display-minor`, separated by space rather than a rule. Rows are `role-body` with 5% rules. A featured column carries a neutral 4% tint, never green. Render the light scheme and 390, and rule.
- **blocks:** nothing; voyager builds it now at Jason’s ask
- **divergences in the build (voyager-de, 2026-11-03):** (1) at 390 the column heads are `role-field-label`, because caps at `--sans-chrome` overflow the 57px columns; rule this together with “Column, pane and verdict labels”, since `role-field-label` is a form field’s name, not a column head. (2) The 20% and 5% rules and the 4% tint are literal alphas. No token holds them: `--border-hairline` is 5% in light and 20% in dark. Name a token for each, or sanction the literals.
- **update (2026-12-09, live amendment.app `/pricing`, external review):** a second matrix, “What each plan includes” (a feature column plus four plan columns of ✓ and —), has the phone question this entry doesn’t answer. `components.table.below-width` stacks a row when its columns stop fitting, but four unnamed booleans per row can’t be read. So production left the table in `overflow-x-auto`, and at 390 Advocate, Professional and Data sit off-screen with no cue that they’re there. Render two treatments at 390 in both schemes and rule: (a) a sticky feature column with a two-plan picker, or (b) rows stacked with each plan named inline. Render: `crop-pricing-390-table-clip.png` in `~/.gemini/antigravity/brain/5fff2e2a-3d60-4056-828b-7f0c8478af7f/`.

### A disabled field has no rule
- **kind:** unowned default
- **found:** design-reviewer on the field specimens (2026-11-04). `preview/form-fields.html:46` invents a disabled state: transparent fill and a `--border-hairline` ring. Under inversion the hairline (20% white) is heavier than the rest ring (`--border-subtle`), so in dark the disabled field is outlined more strongly than a live one. `components.input` has no disabled key.
- **evidence:** painted edge pixels: dark disabled rgb(57,61,69) against rest rgb(45,49,57); light disabled 240 against rest 210. Renders in `/private/tmp/claude-501/-Users-jason-git-amendment-design/8d349b2b-3c23-4bbb-b3a3-aae25503bf8a/scratchpad/renders/`
- **proposes:** render disabled at `--border-subtle` with reduced ink against the current treatment, both schemes, and write `components.input.disabled`
- **blocks:** nothing

### The segmented control's plates have no class
- **kind:** spec ahead (light plate: unowned default)
- **found:** same review. `selected-dark` (v2026.11.04.9) is hand-built in three files (10% white, blur, `--border-subtle`); it can't reuse `.material-ultrathin`, whose dark rule takes the canvas hue. The light plate hand-copies `material-regular`'s 85% white without its blur or ring (`segmented.html:58,67`, `forms.html:50`); `selected` says only "the raised plate".
- **evidence:** the three specimens' selected-segment rules
- **proposes:** say whether the light plate is `material-regular` or a named plate, and emit one class per scheme for the selected plate in `colors_and_type.css`
- **blocks:** nothing

### Input focus ring: 80% or full
- **kind:** two readings
- **found:** same review. `components.input.focusRing` says `--color-functional` at 80%; `a11y.focusRing.rule` gives no alpha, and every specimen draws the full `--focus-color` (`form-fields.html:43`, `inputs.html:32`).
- **evidence:** not yet rendered
- **proposes:** render 80% against full on the recess, both schemes; the 3:1 non-text figure decides
- **blocks:** nothing

### Input padding and ring are literals that disagree with the specimens
- **kind:** two readings
- **found:** same review. `components.input.padding` is "8px", but all three field specimens ship 8px by 12px (`forms.html:27`, `form-fields.html:28`, `inputs.html:20`). `components.input.ring` is a literal black 10% with no dark value; the specimens use `--border-subtle`.
- **evidence:** the specimens' field rules
- **proposes:** state the padding in tokens on both axes, and cite `--border-subtle` for the ring
- **blocks:** nothing

### The four-segment width at 390 assumes the /data hero's container
- **kind:** missing measurement
- **found:** same review. `four-is-the-cap` cites 84.5px segments at 390, measured in the `/data` hero. Inside a card at 390 the track is 262–270px, about 63–65px a segment at four.
- **evidence:** track widths measured in `forms.html` and `segmented.html` at 390
- **proposes:** render four segments with the picker's labels inside a card at 390, both schemes; if a label clips, the cap needs a container clause
- **blocks:** nothing

### A form card's lede: serif or sans
- **kind:** spec silent
- **found:** same review. The auth card's lede (`forms.html:19`) is serif; a form is apparatus and its hint is sans (`components.input.hint`), but nothing names a card lede's family.
- **evidence:** `forms-1440-light.png`, `forms-390-light.png` in `/private/tmp/claude-501/-Users-jason-git-amendment-design/8d349b2b-3c23-4bbb-b3a3-aae25503bf8a/scratchpad/renders/`
- **proposes:** render the lede in serif and in `role-body` secondary, both schemes, and rule
- **blocks:** nothing

### Monogram initials have no role or token
- **kind:** unowned default
- **found:** the org card's monogram (initials in a square tile on `--wash-yours`, with a `--border-subtle` ring) has hand-picked size, ink and fill. `components.avatar.initials` rules that initials take no uppercase role and centre optically, but names no size, type or ground for an organization's square tile, as opposed to a person's disc. The invite board in Paper “MCP Sales” draws the same tile by hand.
- **evidence:** `preview/orgs-hero-thread.html`, both schemes, 390 and 1440; Paper “MCP Sales”, “Ask · the group’s side — invited, then backing it”
- **proposes:** extend `components.avatar` with an organization variant (square, `--radius-md`), its size steps and its type, or rule that an org with no logo shows its name alone
- **blocks:** nothing

### The organizations page hero and proof points as messaging entries

- **found:** the `/organizations` concept (Paper “MCP Sales”, “Organizations — 1440 (concept)”) ships copy that `MESSAGING.md` doesn’t hold yet: hero “Every other organizing tool sends you a bill. This one sends you a share.” (Jason, 2026-11-05), its lede (30% “as promotion credit for now, set up with you”), the flywheel headline “Every organization that joins makes the network worth more.”, and the case study’s three proof points (56,752,357 letters since 2017; 57% of 2026 letters from Apple Messages; $0 for a co-sign from someone not on your list, against about $2 an email signer and $5 a textable number, from growth’s `paid-acquisition-promote-demand-2026-09-27.md`). Resistbot is named, attributed as Resistbot’s, as `MESSAGING.md`’s proof-point rule allows. The voyager build is retyping this copy until it has keys.
- **evidence:** the 1440 light board; the claims are sourced as listed. The 57% comes from withgovernance.com, not a live pull.
- **proposes:** `messaging.headline.organizations`, `messaging.lede.organizations`, `messaging.flywheel.organizations` and `messaging.proof.organizations.*` with this copy. `messaging.benefit.organizations` stands.
- **blocks:** voyager citing keys rather than retyped copy on `/organizations`

### The Data & MCP hero: the legal-data benefit, or a page headline of its own

- **kind:** spec silent
- **found:** on 2026-11-05 all four “Data & MCP” boards in Paper “MCP Sales” changed hero from “The law, the bills and the money behind them, already linked.” to `messaging.benefit.legal-data`. The lede now opens “Give your AI the record the Amendment network runs on”, which puts `legal-data` inside the category as `MESSAGING.md`’s Positioning decides. `/organizations` keeps a hero of its own beside `messaging.benefit.organizations`, so the two audience pages now work differently.
- **evidence:** “Data & MCP — 1440” and “— 390”: the benefit runs four lines at `role-display-hero` at both widths and doesn’t clip.
- **proposes:** either `messaging.headline.legal-data` holds the old line, matching the organizations entry, and the benefit moves under it, or each audience page leads with its benefit and the organizations hero becomes a section line.
- **blocks:** nothing

### Is the /data hero card stage a depicted conversation
- **kind:** two readings
- **found:** Paper “MCP Sales”, the four “Data & MCP · PROPOSAL live cards” boards (1440 and 390, both schemes). The hero shows a question bubble above a `show_bill` card, with record tabs (Bill, Law, Member, Company, Lobbying) above both. Read as a conversation view, the stage must be green-free, and the card’s ribbon and Enacted stamp break that rule. Read as a record specimen with its question as a caption, the green stays.
- **evidence:** the green ribbon and stamp in both schemes on the hero frame. The card paints its own opaque ground, which `color.ink-needs-an-opaque-ground` needs for the stamp off the aurora.
- **proposes:** the stage is a record specimen, not a conversation view. The bubble captions the card, and the card keeps its ground and its status colours. The other reading would make the card transparent on an opaque frame and drop the green. Recommend the first.
- **blocks:** the /data hero.

### Which role sets a diagram's tier labels
- **kind:** unowned default
- **found:** Paper “MCP Sales”, the four “Data & MCP · PROPOSAL chain hero” boards (1440 and 390, both schemes). The hero chain labels each step (“One question, four records”, “Companies, from their lobbying reports”, “The law it amends”) in sans 600, secondary ink. So is the hero’s existing “Add Amendment to your AI”. No role sets that combination: `role-field-label` is medium weight in primary ink, `role-metadata-sans` regular weight.
- **evidence:** the design-reviewer’s computed styles on all four boards.
- **proposes:** render the chain twice, once with each role, and keep the one that leaves the label visibly above the box titles (sans 600, primary ink). Leaning `role-field-label`; no new role.
- **blocks:** the /data hero chain.

### Is an illustrative prompt “quoted human voice”
- **kind:** spec silent
- **found:** same boards. The chain opens with a sample question (“Which bills do NVIDIA, AMD and Intel all lobby on, and what law do they change?”) set in `role-quote`. Nobody asked it; it shows what a user might ask.
- **evidence:** `role-quote` reserves serif italic for quoted human voice at 1.125rem and up. The question clears the size floor; whether a sample counts as voice is not written down.
- **proposes:** yes. A sample question is a person’s words, depicted, so it takes `role-quote`. The other reading sets it in sans as a caption. Recommend the first: the italic is what tells the reader this is the user’s side.
- **blocks:** nothing.

### Strokes in explanatory diagrams
- **kind:** unowned default
- **found:** same boards. The chain’s elbow connector and down arrows are drawn in a literal 60% neutral (black in light, white in dark), 1.5px. No token or entry covers diagram strokes.
- **evidence:** the reviewer read 60% as clearing the 3:1 non-text floor on the aurora in both schemes by computed value; nobody has pixel-sampled it against the brightest lobe.
- **proposes:** name a stroke token for non-text diagram graphics at the `--text-secondary` level (60%), checked by sampling against the brightest aurora lobe in each scheme before ratifying.
- **production:** voyager's `JoinChain.tsx` draws the connectors in `--text-secondary`, as one constant. Same value as the boards; the open question is only whether strokes get their own name.
- **blocks:** nothing.

### A second act under the Receipt
- **kind:** spec silent
- **found:** `preview/ask-promote.html`. After a co-sign on an Ask whose creator org returns `canReceiveDonations`, the receipt dialog offers “Promote this ask”, a charitable gift to that org, next to the share actions. The Receipt entry (`registers.receipt`) says what the certificate carries and that it must not look like a coupon; it says nothing about what may sit beside the certificate in its dialog. Production already puts share actions and Done there (`ReceiptDialog.tsx`).
- **evidence:** the specimen at 390 and 1440, both schemes: two arms, A with share on the plate and Promote as `button-secondary`, B with the plate on Promote and share as `button-secondary`.
- **proposes:** an act that asks for something may sit under the certificate, outside the paper, as one of the dialog’s actions. Nothing that asks goes on the certificate itself. The dialog is one surface, so one plate; which act holds it is settled by the A/B test, not here.
- **blocks:** the receipt Promote test in voyager.

### Promote copy, and when the word may be used
- **kind:** spec silent
- **found:** same specimen. New strings: the button (“Promote this ask”, tested against “Donate to Resistbot”), the step heading, the step body (“Your gift goes to Resistbot, which wrote this ask. Resistbot spends it sending the ask to more people.”), “Give $25” and “Back to your receipt”. The c4 disclaimer is production’s (`DONATE_TAX_EXEMPT_DISCLAIMER_COPY.c4`).
- **evidence:** on Resistbot, Promote buys reach that is delivered as promoted pushes (growth, `promotion-system-state-2026-09-27.md`). On Amendment the gift is a donation to the authoring org, and nothing delivers reach automatically; Jason promotes those Asks by hand from revenue.
- **proposes:** `messaging.promote-*` entries for the strings above, with the org name as a variable. “Promote” is allowed only where the recipient org has committed to spend gifts promoting that Ask. Anywhere else the act reads “Donate to {org}”. The step always names the recipient before it asks for an amount.
- **blocks:** the receipt Promote test in voyager.

### Which family carries the Receipt's place of issue
- **kind:** spec silent (two readings)
- **found:** the stylesheet's `role-ceremonial` comment names “Receipt place-of-issue caption” as its home; production draws that line in mono, tracked 0.18em (`ReceiptCertificate.tsx:90`). `role-ceremonial` also carries no size, so a 12px floor has to be added at each site.
- **evidence:** `preview/ask-promote.html` draws `role-ceremonial` at 0.75rem; compare against production's ReceiptDialog story.
- **proposes:** pick one and give the role a size, so the site cites a role, not a literal.
- **blocks:** nothing.

### The Receipt's ledger number has no role
- **kind:** unowned default
- **found:** production's `LedgerCounter` hand-builds its “CO-SIGNER NO.” line. `role-label-caps` is closed to chrome sites; `role-designation` fits a serial but has never been ruled for it. The specimen draws `role-designation`.
- **evidence:** `preview/ask-promote.html`, certificate.
- **proposes:** name the ledger line's role in the Issued register entry (likely `role-designation`, or the ceremonial role if that one is chosen for place of issue, so the certificate's two small lines match).
- **blocks:** nothing.

### What the amount picker is
- **kind:** spec silent
- **found:** `AmountPicker` presets are chips (`material-ultrathin`, selected `bg-primary`), but a single-choice group of priced options is close to what `card-select` describes. The spec names neither for money.
- **evidence:** `preview/ask-promote.html`, the Promote step, both schemes.
- **proposes:** rule whether a preset amount is a chip or a `card-select` option, and give its selected state a token, not a hand-picked plate.
- **blocks:** the Promote step's handoff to voyager can ship on production's chip meanwhile.

### A gift on the Receipt's one plate (low priority)
- **kind:** spec silent
- **found:** arm B of the Promote test moves the Receipt dialog's green plate from sharing to a gift. The green fill rule says the plate is the primary act; it doesn't say whether paying can be the primary act on an Issued surface.
- **evidence:** `preview/ask-promote.html`, arm B.
- **proposes:** confirm a gift may hold the plate under a certificate, or limit arm B to the signed sign card.
- **blocks:** arm B only.

### The creator org line on a money card
- **kind:** spec silent
- **found:** the Promote test's money card on the signed Ask page names the org that started the Ask: avatar, linked name, and the meta line “Started this ask”. The page byline already says “Started … by <org>”, so the card says it twice. (Jason, 2026-11-11: the org's revenue share and the boost refund never appear on a buyer surface; both are off the card.)
- **evidence:** `preview/ask-promote.html`, “The Ask page, signed” v1 and v2 and the boost step, both schemes, 390 and 1440; Paper file “Promote”, the Ask page boards.
- **proposes:** rule whether a money card may repeat the creator byline as a lockup (`components.avatar` + `role-metadata-sans`).
- **blocks:** the money card's handoff to voyager.

### A done state on a full-width secondary plate
- **kind:** two readings
- **found:** the signed sign card keeps “Co-signed” as a full-width `button-secondary` with a green check, above a green plate (“Share with people in NY-10”). One reading is that it's a control that reports its state; the other is that a finished act should be a report line, not a plate. Either way the card carries two green marks.
- **evidence:** `preview/ask-promote.html`, the sign card in “The Ask page, signed”, both schemes; production `AskDetailPage`.
- **proposes:** decide whether a completed act renders as a plate or as a report line in green ink, and whether the check counts against one-green-per-surface.
- **blocks:** nothing; production ships it today.

### A dated timeline: to scale or evenly spaced
- **kind:** spec silent (unowned default)
- **found:** the /data proposal's side-by-side draws three dates on one line (Claude’s training cutoff, the bill becoming law, the day both were asked) in place of a score. The spec covers charts, meters and the progress ribbon. It says nothing about an annotated date line. At 1440 it is drawn to scale, so the gap reads as time passed. At 390 a 38-day gap becomes a narrow sliver, and the labels have to sit on alternate sides to clear each other. A month-only date (“June 2026”) has no exact point on a scaled line.
- **proposes:** a date line is to scale when it argues a duration and evenly spaced when it only orders events. A point without a day sits at the start of its month and says so in its label. Settle it from renders at both 1440 and 390.
- **blocks:** the 390 build of the /data side-by-side.

### Settings: the row label's rung
- **kind:** two readings
- **found:** voyager `components/settings/SettingsRow.tsx`. Each Settings row sets its label in `role-ui-heading` over a `role-metadata-sans` description, with a `row`-variant action on the right. The approved boards set the label a rung lighter.
- **evidence:** page-layout story at 1440. “Connect” and “Diagnostic info” sit one rung under the `role-display-section` group heading above the card, beside a description and an action a rung below them: three sizes in one row. `components.table` says “A row's title is role-ui-heading”, and a Settings card is a list of rows.
- **proposes:** decide whether a Settings row is a table row (keep `role-ui-heading`) or a field label (`role-field-label` or a lighter rung). Render both at 390 and 1440, both schemes.
- **blocks:** nothing.

### Settings: the title of a district row
- **kind:** two readings
- **found:** voyager `components/settings/WhereYouVote.tsx`, `DistrictRowItem`. The seat (“U.S. House · TX-25”) is a `role-metadata-sans` line in `--text-secondary` above the official's name in `role-body`. Every other Settings row puts its title in `role-ui-heading`. `table.delivered-row` makes the office the title.
- **evidence:** the WhereYouVote default story at 390 and 1440. Long state seats (“TX House of Representatives · District 46”) wrap to two lines at 390.
- **proposes:** (A) the seat as the title in `role-ui-heading`, the person beneath; or (B) the person as the title in `role-ui-heading`, the seat as the line above or below in `role-metadata-sans`. Render both with the longest state seat.
- **blocks:** nothing.

### Settings: row actions without icons
- **kind:** two readings
- **found:** each Settings row carries a different one-word action (“Set up”, “Choose”, “Copy”, “Manage”, “Fill in”) as a `row`-variant button with no icon. `components.row-action` and hard rule 23 define the quiet action as an icon and a sentence-case word, for an action repeated down a list.
- **evidence:** page-layout story at 1440 and 390, both schemes.
- **proposes:** either a one-off action on a settings row is its own quiet button with no icon (a line in `components.row-action`), or each takes its icon.
- **blocks:** nothing.

### Settings: an open disclosure that still says “Set up”
- **kind:** spec silent
- **found:** voyager `components/settings/AiAssistantsRows.tsx`. “Set up” opens the install panel below the row and still reads “Set up”, with no caret, once it is open. `aria-expanded` is set, so this is visual only.
- **evidence:** AiAssistantsRows not-connected story, both widths and schemes.
- **proposes:** a disclosure row action shows its state, with the caret `motion.rules` already allows, or a label that changes (“Close”).
- **blocks:** nothing.

### Settings: two segmented controls align differently at 390
- **kind:** unowned default
- **found:** at 390 the plan card's Monthly/Yearly control starts at the text edge under its sentence. The Theme control wraps under its label and sits flush right, because a row's action keeps `ml-auto` when it wraps.
- **evidence:** page-layout story at 390, both schemes.
- **proposes:** a segmented control that wraps under its row's text starts at the text edge, as an input would.
- **blocks:** nothing.

### Settings: a failed read inside a card, at two sizes
- **kind:** two readings
- **found:** voyager Settings. “Usage didn't load” sets in `role-body`, as `card-empty` does. “Plans didn't load” (`components/settings/PlanUsageCard.tsx`) and “This setting didn't load” (`components/settings/AiAssistantsRows.tsx`) are Settings rows with the message in `role-metadata-sans`.
- **evidence:** PlanUsageCard UsageUnavailable and PlansUnavailable stories, AiAssistantsRows, both schemes at 390 and 1440.
- **proposes:** one treatment for a read that failed inside a card: `card-empty` type, or a row's description rung.
- **blocks:** nothing.

### Monthly/Yearly: the saving in the segment or beside it
- **kind:** production ahead
- **found:** `/pricing` (`components/pricing/PricingPlans.tsx`) puts the saving in the segment label (“Yearly · save up to 20%”). Settings labels the segments “Monthly” and “Yearly” and sets “Yearly saves up to N%” in `role-metadata-sans` beside the control, with N computed from Clerk's prices.
- **evidence:** PricingPlans and PlanUsageCard stories at 390 and 1440. At 390 the longer segment label overflowed the plan card before Settings moved the saving out.
- **proposes:** one control on both pages, with labels that only name the choice (`segmented-control.labels`) and the saving beside it.
- **blocks:** nothing.

### Avatar: a ring or none
- **kind:** spec silent
- **found:** `components.avatar` gives the ground, ink, shape and type, but not an edge. In dark the indigo disc measures 1.49:1 against `material-regular`. `UserAvatar` draws a 5% ring (`ring-black/5`, `dark:ring-white/5`). Settings' account row now reuses `UserAvatar`, so both avatars carry it.
- **evidence:** AccountRow and SettingsGroup page-layout stories, dark, 1440.
- **proposes:** a `components.avatar.ring` line: the 5% ring, or none.
- **blocks:** nothing.

### Words on the state bills card (show_state_bills)
- **kind:** spec silent
- **found:** deepspace PR #3620, the `show_state_bills` MCP card, which counts bills by state and stage from a search (`legislation.billCounts`). The stage words follow `components.rubber-stamp` vocabulary and `progress-ribbon.steps`: Introduced, Chamber passed (a count across states can't name the chamber), Passed legislature, Enacted, Vetoed (amber), Dead. Bills only, so Adopted never appears. The card adds words no map holds:
  - “Pending”: the tab and count for Introduced + Chamber passed + Passed legislature, drawn as three shades of one hue on the map, darkest last.
  - “Introduced also counts bills in committee.”: the note under the legend, because LegiScan can't separate the two.
  - “No matching bill”: the map legend for a state with none.
  - “34 states match none” and “7 states enacted one this session”: the summary lines (“match none”, “enacted one this session”).
  - “Show every state”, and “Group by” with the options Stage and State: the controls.
  - “N more {stage}” and “N more in {State}”: the link that ends a list.
  - “N more are not listed here.”: the closing line when the list is capped.
  - The eyebrow names a search as a search (`State bills matching “stablecoin”`), never with a topic label, and a capped count shows as a lower bound (“2,000+”).
- **evidence:** not rendered here. The deepspace session holds the card's renders.
- **proposes:** a stage-count map beside the stamp map: “Pending” as the grouping word, “Chamber passed” as the aggregate for one chamber's passage, and the legend note's wording. The summary lines and list links go to a governance line on hosted-card copy, or stay card copy outside the spec.
- **blocks:** nothing. The card ships with these words.

### Words on the registrant card (show_registrant)
- **kind:** spec silent
- **found:** deepspace PR #3620, the `show_registrant` MCP card (a federal LDA registrant and its clients). Its words:
  - “$X reported”: shown on a self-filer in place of a client count.
  - “No spend yet”: a new client with no LD-2 filed yet.
  - “$X in Q3”: a client row's latest-quarter spend.
  - “Showing N of M.”: the line that ends a section.
- **evidence:** not rendered here.
- **proposes:** ratify as written, with two questions to rule on. (1) “No spend yet” claims there was no spend. With no LD-2 filed, the spend is unreported, not zero, so “No report yet” would say what the record holds. (2) Does “Q3” carry its year? The period-label rule in the hosted-card governance names the year (“2026 · Q1–Q3”), and on a card read in January, “Q3” alone is ambiguous.
- **blocks:** nothing.

### A review queue's per-row decision
- **kind:** spec silent
- **found:** Paper “Org page”, board 12 (org admin). Each host row carries Decline, Ask and Approve; `components.row-action` covers one repeated action per row. The board now draws all three as quiet row actions, Approve at `--sans-semibold` in `--text-primary`, no plates.
- **evidence:** board 12 at 1440 light; the plated version is in the board's history.
- **proposes:** “In a review queue the decision is a row-action pair, Decline quiet and Approve at `--sans-semibold` primary ink; a third act is a row-action. No plates.” Render plated and unplated at 1440 and stacked at 390.
- **blocks:** nothing

### A time-boxed band that replaces a section: its heading rung
- **kind:** spec silent
- **found:** Paper “Org page”, board 09. The hub band takes Act now's place for the day, but its title is set near display scale under the org's masthead, not at `role-display-section`.
- **evidence:** board 09 computed styles.
- **proposes:** “A band that replaces a section takes `role-display-section`; one `display-hero` per page.” Render both rungs at 1440 and 390.
- **blocks:** nothing

### Status line or status stamp for a one-word state
- **kind:** two readings
- **found:** Paper “Org page”, board 10 (“Approved · on the map”) and boards 03 and 11 (“You're going…”) use a sentence-case `--ink-success` line with a check icon. The status stamp (`role-label-caps`) also claims states.
- **evidence:** boards 03, 10, 11 at 1440 light.
- **proposes:** “A one-word state is the stamp; a sentence confirming the viewer's own act is a success line in `--ink-success`.”
- **blocks:** nothing

### `--wash-yours` as the selected-row step
- **kind:** spec silent
- **found:** Paper “Org page”, board 09. The selected event row sits on `--wash-yours`, with a filled pin disc against outlined ones; selection is still carried by ink per `selection-is-ink`. The token is defined for the recruiting band.
- **evidence:** board 09 computed styles.
- **proposes:** ratify `--wash-yours` as the material step that confirms a selected row, or name a separate step.
- **blocks:** nothing

### An event map's base layer, and the locator
- **kind:** spec silent
- **found:** Paper “Org page”, board 09. The event map's streets, water and parks are literals with no tokens in either scheme; `motion` sanctions one locator, on the delivery map. Related to the open “Does the colour rule bind a third-party basemap” entry.
- **evidence:** board 09 `get_jsx` of the map SVG.
- **proposes:** “Event maps take a tokenised base in both schemes. Pins are static; the locator stays the delivery map's.” Render the base in dark.
- **blocks:** the dark pass of board 09

### A depicted SMS thread and the conversation voice
- **kind:** spec silent
- **found:** Paper “Org page”, board 11. The thread depicts a phone's SMS app: all sans, the user's bubble filled `--color-primary`. The voice rule (user bubble sans, reply serif) governs Amendment's own conversation.
- **evidence:** board 11 at 1440 light.
- **proposes:** “A depicted third-party channel (SMS, email) takes that channel's shape in system tokens; the conversation voice rule does not bind it. Green-free still binds.”
- **blocks:** nothing

### Finance as a variant of `legal-data`
- **kind:** spec silent (`MESSAGING.md` Audiences, `messaging.benefit.legal-data`)
- **found:** `MESSAGING.md` names no finance or investment-research reader. Two agent memos from 2026-11-23 disagree on timing. amendment-growth (`~/agents/amendment-growth/memos/amendment-finance-decisions-brief-2026-11-23.md`, option 1A) wants a finance line now, as a variant of `legal-data`, because the one finance prompt Amendment wins (ChatGPT ranks it #1) is “which companies are exposed to a bill and who lobbies on it”, the join `legal-data` already sells. Sales (the audience-order entry above, item 2) holds investment research as an empty slot until a live demo runs company → bills → stage → U.S. Code/C.F.R. Both agree: no fifth audience key, no investment-advice claim, lobbying stated from 2022.
- **proposes:**
  1. New `messaging.benefit.legal-data.finance`: “Which companies a bill touches, and who’s paying to move it.” It claims only the bill → companies join, which runs live today. It is used on `/data` and marketplace listings (Datarade), not as a homepage row.
  2. The full chain (company → bills → stage → U.S. Code/C.F.R.) stays out of copy until sales runs the live demo. This keeps item 2 of the audience-order entry for chain claims only.
  3. Finance becomes its own audience key on the first paid finance plan or licensee other than DeepVest.
- **constraints for any copy that lands:** sell joins, never ticker depth. No ticker history before 2026-10. Lobbying “full 2022–2025”; federal bills are the 119th Congress only. Per-company lobbying counts name their basis: the graph’s `LOBBIED_BY` count runs below LD-2 filings that name the bill (H.R. 3633: Visa 11 in the graph, 38 by filing text; `~/agents/amendment-growth/memos/amendment-clarity-act-lobbying-table-2026-11-23.md`). Never investment advice or market prediction.
- **open:** (1) a fund analyst may read “legal data” as a compliance product. Does `/data` need a finance-facing label for the variant, or does the line alone carry it? (2) Finance seat pricing (brief’s estimate against live Professional) belongs to the fundraiser agent, not here.
- **decide with:** the audience-order entry above, in the same pass.

### The footer theme switcher’s “System” option
- **kind:** two readings
- **found:** amendment.app’s global footer ships a three-way Light / System / Dark switcher that defaults to System. A first visit from a browser that prefers dark boots with `.dark` on `<html>`. `DESIGN.md` (Dark Mode: Paper Islands) says dark mode is “class-based, not system-preference-based” and that “the operator chooses the room’s lighting; we do not flip on them mid-session because the OS changed.” One reading forbids reading the OS preference at all, so the site boots light until the operator toggles. The other forbids only flipping mid-session, so an OS preference may seed the first visit’s class, and the tokens stay class-scoped either way. Production follows the second.
- **evidence:** external design review of live amendment.app, 2026-12-09 (Gemini/Antigravity; renders in `~/.gemini/antigravity/brain/5fff2e2a-3d60-4056-828b-7f0c8478af7f/`): a fresh context with `colorScheme: 'dark'` gets `html.dark` on first load. Not re-measured in this repo.
- **proposes:** rule which reading holds. If the first, voyager drops System and boots light. If the second, `DESIGN.md` names the three-state preference and says a System choice resolves to the class once, at load, never live.
- **blocks:** nothing

### A two-state map that counts no crowd (`/oversight/bills`, “Legislatures in session”)
- **kind:** spec silent
- **found:** the state view’s hex map fills in-session states with the momentum green under white labels and runs `hex-breathe` on each of them as an infinite loop. Out-of-session states fill with a neutral wash. Below desktop width the two-letter labels are hidden, which leaves each state `<a>` without an accessible name and with a hit box under the `a11y.targetSize` floor. Whether a state is in session is a category, not a counted crowd, so `color.action.fill-rule-which-green` and `registers.live.palette-rule` give it no green. `motion.rules` permits only the map locator, and no idle loop. No entry covers a categorical map, its inactive fill in dark mode, or what replaces it where the tiles fall under the floor.
- **evidence:** the same external review, painted samples: white label on a green hex 2.28:1 (light, 1440); the “in session” dot on the bare aurora 1.98:1 (light); an inactive hex against the dark card 1.17:1 (390); 54 state links with an empty accessible name and a 23.3×26.9 hit box (390). Renders: `oversight-bills-1440-light-fold.png`, `oversight-bills-390-dark-fold.png`. Not re-measured in this repo.
- **proposes:** a categorical map fills active states with `--ribbon-active` under `--canvas` ink and inactive states with `--ribbon-track`, stepped or ringed in dark so the tile clears the 3:1 non-text floor. No idle animation. Every state link carries an `aria-label` naming the state and its status. Below the width where tiles fall under the target floor, a list or picker stands in for the map. Render both schemes at 390 and 1440 and rule. The aurora dot is the open “A green mark on the bare aurora” entry; decide them together.
- **blocks:** the `/oversight/bills` conformance pass

### The individuals callout's body ink
- **kind:** unowned default (design-reviewer)
- **found:** the home's individuals callout (`messaging.individuals`) sets its body in `role-body` primary ink, the same voice as the legal-data lede above it, so only its hairline, heading and plate rank it lower.
- **proposes:** render the body in `--text-secondary` beside the current version at 390 in both schemes, check the link still clears 4.5:1 on the dark canvas, and rule.
- **blocks:** nothing; the live home ships primary ink.

### Home page, round 3: a connection map replaces the record card as the hero image (`messaging.hero-map.*`, new)
- **kind:** spec silent → new component and copy on a decided surface
- **found:** Jason, 2026-12-09, relayed by amendment-growth: a table can’t be the hero image, because the product’s value is the connections. Show one real bill as a small map of what it touches (law, money, people, demand), with one traceable path, and fold “The ask, next to the vote” into the hero so the page makes its point once.
- **evidence:** Paper Marketing Pages `01M61ZPHHVGQ26KXYFQ3FAFBJZ/Pb4`, board “Hero map options — round 3 (2026-12-09)”: Option A — Bill at the center, Option B — Path through the record (recommended; 390 at “Option B — Path through the record · 390”), Option C — Columns, one kind of record each, Option D — The record as one sentence. Notes at “Hero map options — notes (2026-12-09)”.
- **messaging (v2026.12.19):** the stop labels are record state, not `messaging.*` keys; the demand stop waits on the organizations page.
- **open:**
  1. Which option. The recommendation is B: one pass left to right; at 390 the same six stops become a vertical chain; and a flex layout with fixed slots can be filled for any bill.
  2. How the traced path is drawn (unowned default). The boards draw it as a 2px rule in `--text-primary` with a matching ring on its stops, and every other link at 12% black. No token names a highlighted link. Does the path need a token, and does it ever take a hue? The green fill rule keeps green off it.
  3. The demand stop is a placeholder. No bill yet has both a live ask and a House roll call (amendment-growth checked prod on 2026-12-09). Publishing one is organizer’s job. The map can’t ship until a real pair exists, or it ships without the demand stop.
  4. Round 2’s open items 1 (one district count under the 11-10 ruling) and 4 (whether a constituent’s quoted ask is quoted human voice) now apply to the hero, not the panel.
  5. The connector’s `show_bill` dossier view is an accordion list of relation counts, not a graph, so the hero can’t be a web version of it. Should the card gain this map, so both surfaces show the same component?
- **blocks:** the voyager home-page handoff (Hero, Three layers)

### Line illustration on marketing surfaces: is it in the system?
- **kind:** spec silent → a new visual register
- **found:** Jason, 2026-12-09, on round 3: Option A (bill at the center) is closest, but he asked for “something other than boxes with text inside” and pointed to isometric wireframe figures and a perspective-plane diagram. The spec's only illustration rules are Phosphor `weight="light"` for empty states, the illustrated avatar, and the identity-vs-mood rule for flags. It says nothing about a drawn diagram on a marketing page.
- **evidence:** Paper Marketing Pages `01M61ZPHHVGQ26KXYFQ3FAFBJZ/Pb4`, “Option A3 — The record on a plane” (and “Option A2 — Isometric figures” from the second designer session). Objects stand in for each kind of record: a stack of layers for the U.S. Code, a fan of sheets for lobbying reports, a hemicycle of 390 dots for the roll call, rings with co-sign dots for a district. The traced path is a 2px ink stroke, other links are 1px at about 14% black, and every label sits outside its shape.
- **open:**
  1. Does marketing get a line-illustration register? If so, set its stroke weights (1px, 1.5px, 2px), inks (`--text-primary`, the hairline step, the grid step) and fill (an opaque near-white so a nearer shape hides the one behind it).
  2. Is the hemicycle a diagram of the vote or a picture of seats? The dots are schematic (yeas on the left, nays on the right), not the chamber's seat map. Does the drawing need to say so, or should it be a plain 358/32 bar? On “Option A2 v3 — The sequence” it is now abstracted further, at Jason's request on 2026-12-09: an isometric chamber of four tiers, three tiers of chairs facing the dais, one chair per about ten members (35 yea, 3 nay), yea chairs in green as a counted crowd, nays hollow, the member ringed. Open: does a seat standing for several members need a key, or does the label's exact tally cover it? **Jason chose the dot hemicycle from “Option A2 v2” (2026-12-09)** over the chair chamber; the handoff boards draw it, so the open question is the first one: does a schematic yea/nay split need a key, or does the label's exact tally cover it?
  3. Green on co-sign dots: Jason, 2026-12-09. Dots scattered on top of houses don't work, but green as people does: the district becomes denser housing (row houses, small apartment buildings), and a co-signer is a window filled with green. That keeps the green-fill rule's sense (a counted crowd, not a control); the share of lit windows is illustrative and the label carries the count. Study: “Figure studies”, row “District v2”.
  3a. Motion — **Jason's ruling, 2026-12-09:** “the marketing page is not UI and the design system needs to stop complaining about marketing animation on the home page.” Proposed spec edit: scope the three-motion-surfaces rule (and DESIGN-HARD-RULES “Motion lives on exactly three surfaces”) to product UI, and state that marketing pages (the home page first) may animate illustration — windows filling in, a path drawing itself — outside that rule. Open for /ratify: what still binds marketing motion, if anything (reduced-motion fallback, no transform on controls, the CTA untouched). Voyager #1036 also asks: (a) does the one-time draw start when the map scrolls into view, or on load? The map sits partly below the fold at 390. (b) The animated figure carries record state (the vote, the enactment), which `motion.rules` doesn't cover. Rule whether animation of a depiction is allowed to reveal a record fact, or whether every label has to be present from the first frame. Voyager ships every label from the first frame, with only the drawing animating.
  4. How the drawing is built in code: generated SVG from record data, or a fixed asset with live labels? DESIGN.md's procedural-only rule for the guilloche band (never scale a fixed drawing) may be the precedent.
  5. The figure set, if the register is adopted. One object per kind of record: homes on a tile (district), fanned text versions (bill), a shelf of title volumes (U.S. Code), a loose-leaf binder with a tab (C.F.R.), a drawer of LD-2 reports (lobbying), a hemicycle (roll call). Rendered on “Figure studies — one object per kind of record” and in place on “Option A2 v2 — Isometric figures” at 1440 and 390.
  6. A seventh stop, statute → regulation: the A2 v2 path is district → member → bill → 12 U.S.C. § 1701x, then forks to 24 C.F.R. part 214 (the Housing Counseling Program; § 214.1 cites § 1701x as its authority; one of 8 parts IMPLEMENTED_BY the section) and to Home Depot. The fork is deliberate: the company is linked to the bill and the section, not the regulation. If adopted, `messaging.hero-map.stops` gains “Rule that carries it out”.
- **blocks:** the voyager home-page handoff (Hero)

### Home page handoff boards: what the voyager build takes from them
- **kind:** spec silent → a decided surface awaiting its rulings
- **found:** Jason, 2026-12-09: “the congress version in Option A2 v2 — Isometric figures is good enough, let's go ahead and move on to the complete homepage build on wide and mobile to get ready to hand off to voyager.” The four handoff boards assemble the A2 v3 sequence (district → vote → bill → law → U.S. Code → C.F.R., with the lobbying drawer) as the hero image, with the A2 v2 dot hemicycle.
- **evidence:** Paper Marketing Pages `01M61ZPHHVGQ26KXYFQ3FAFBJZ/Pb4`, “Home — 1440 · handoff (light)”, “Home — 1440 · handoff (dark)”, “Home — 390 · handoff (light)”, “Home — 390 · handoff (dark)”. Page order: nav, hero (copy, both acts, the map, its caption and the “Open H.R. 6644 →” foot line), What ties it together (the bill-to-law-and-money panel), Moving now (bill cards), For legal and AI teams, Ask together (individuals), as-of footer. At 390 the map turns into a vertical sequence with its labels to the right of each figure.
- **decided on the boards (to confirm in /ratify):**
  1. The hero map replaces the answer card as the hero image (round 3 above).
  2. ~~The Three layers intro line~~: moot, the live home has no Three layers section (v2026.12.19).
  3. The legal-and-AI pitch appears once, in For legal and AI teams; the duplicate door in the closing section is removed at both widths.
  4. Motion per 3a above: the path draws itself in sequence order and the district's windows fill. Static at `prefers-reduced-motion`.
- **open:**
  1. The dark map takes white strokes and fills on the dark ground; the line-illustration register (above) has to name dark inks too.
  2. The lobbying label says “Home Depot, 5 reports · through Q2 2026”, while the newest Rocket Companies report on record is Q3 2026. Re-read the drawer's window from the live record before the copy is frozen. The counts are placeholders, but the date window is a claim.
  3. The demand stop is still a placeholder (round 3, open 3).
- **blocks:** the voyager home-page handoff, until the round-3 and line-illustration entries are ratified
- **conformance still open on the boards (design-reviewer, 2026-12-09):** a type pass mapping the off-scale literals (15, 13 and 17px stage lines, captions, panel lists, the Moving now count line) to `role-body`, `role-metadata-sans` and `role-caption`; ledes onto `role-lede` with its measure and `--serif-text`; display heads onto `--serif-display`; button labels onto `button-default.label`; the 390 law-and-money panel onto `radii.md` and `materials.one-ring`. The bill-to-law-and-money graph is one fixed SVG shared by both schemes. Its edges measure about 1.5:1 in both, under the non-text floor, so it needs a token-drawn rebuild (evidence for “Strokes in explanatory diagrams”). At 390 For legal and AI teams drops the Claude demo that 1440 shows: is that intended?

### A statute citation breaking between § and its number
- **kind:** spec silent
- **found:** at 390 the Three layers panel breaks “42 U.S.C. §” from “12748”. Nothing protects a citation from breaking. The district code's U+2011 treatment lives only in RATIFY, not in DESIGN.md.
- **evidence:** “Home — 390 · handoff (light/dark)”, Three layers › Panel — law and money
- **proposes:** a no-break space after “§” and inside “U.S.C.” and “C.F.R.” citations, written beside a DESIGN.md rule for the district code's U+2011
- **blocks:** nothing

### A photo inside the hero map's line illustration
- **kind:** spec silent
- **found:** Jason, 2026-12-09: link every stop in the hero map to its Amendment page in place of the “Open H.R. 6644 →” foot line, and add the official's headshot at the Voted stop. The map is a monochrome line illustration. The spec's photography and avatar rules (`avatar` is the user's initials disc; the civic-entity avatar is vector, “no photographic rendering”) say nothing about an official's photo set beside drawn figures.
- **evidence:** resistbot/voyager#1036, `components/home/record/hero-map/`. The headshot reuses PoliticianResultRow's source, with an initials fallback.
- **proposes:** rule from the render, at 390 and 1440 in both schemes: whether a real photo may sit beside a line figure in a hero illustration, at what size, and whether it is ever treated (tint, duotone) or always shown as-is. Also confirm that a whole stop (figure plus label stack) as one link, with only the title underlined, is the link pattern for illustrated diagrams.
- **blocks:** nothing; #1036 ships it for review

### The map's stage labels have no role
- **kind:** spec silent
- **found:** voyager #1036 design review. Each hero-map stop is a stack: a numbered kicker (“2 · Voted · June 23, 2026”), a title line (“Gabe Amo (D, RI‑1) · Yea”) and a detail line. These are set in hand-picked sans sizes, because no role covers a label beside an illustration. The nearest roles are `role-metadata-sans` for the kicker and detail, and `role-ui-heading` for the title, which is apparatus, not illustration.
- **evidence:** resistbot/voyager#1036, `components/home/record/hero-map/`; Paper “Home — 1440 · handoff” and “Home — 390 · handoff”, Map › Figure, stage labels
- **proposes:** name a stage-label lockup (kicker, title, detail) in role names, as part of the line-illustration register, or map it onto existing roles. Render both at 390 and 1440.
- **blocks:** nothing; #1036 ships the board sizes behind one constant

### A bill designation's internal space (“H.R. 6644” vs “H.R.6644”)
- **kind:** spec silent
- **found:** voyager #1036. Record data carries “H.R.6644” in some fields and the boards print “H.R. 6644”. `role-designation` says nothing about the space between the chamber prefix and the number, or about whether it is a no-break space.
- **evidence:** resistbot/voyager#1036 PR body, “Needs sign-off”
- **proposes:** “H.R. 6644”, with a no-break space between prefix and number, normalised at display. Rule it beside the citation no-break entry above.
- **blocks:** nothing

### Nav label for the data page
- **kind:** spec silent
- **found:** the 1440 nav says “Data & AI”, the Readers link says “Data & API pricing”, and earlier boards say “Data & MCP”. No `messaging.*` entry holds nav labels.
- **evidence:** “Home — 1440 · handoff”, Nav and Readers › Act
- **proposes:** one name for the page, keyed in MESSAGING.md, used by both the nav and the link
- **blocks:** nothing

### A choropleth on the district tilegram
- **kind:** spec silent
- **found:** the home close’s `DistrictTilegram` is binary (asks delivered / still gathering). Jason wants a per-district colour scale now that every seat has data; the spec has no sequential-scale rule.
- **evidence:** voyager-8d per-district metrics, 2026-12-10 (119th Congress, 441 House offices)
- **proposes:** a single-hue sequential scale of five steps from the primary ramp, by token, with a legend; never green (fill rule), never party red/blue.
- **ruled (in part):** Jason, 2026-12-10 (relayed by the voyager #1036 session): the binary delivered/gathering tilegram ships by the close, and per-district co-sign counts are allowed there, scoped to the close; asks are already the subject of that section. The scale itself is still open.
- **blocks:** a count scale needs a Deepspace aggregate of public co-signs or co-signers per House district; none exists publicly yet
- **ruled (Jason, 2026-12-11):** the home close keeps a district map. Asks still exist in the product and the map is the page's nod to them. Constituent demand joined to the record is the part that scales: a page for organizations and constituents follows once letter delivery exists, and a full org offering after that. The map is the close's subject, not hero proof, so the 2026-11-10 co-sign ruling doesn't remove it. Still open: the close's copy never mentions the map, and the legend's “Still gathering” state barely shows (design-reviewer, 2026-12-11); see also “The closing tagline on a page with no orgs and no campaigns”. A close line that says who receives the asks must follow delivery as it stands (Jason, 2026-12-11): asks go to the incoming officials-elect now, and to sitting officials after January 1, 2027. Word it so it stays true across that switch, or swap it by date.

### A depicted host control on an explanation page: the key-path chip
- **kind:** spec silent
- **found:** `preview/connect-setup.html`, a design pass on voyager `components/pages/Connect.tsx`. The setup steps draw the menu path the reader must click, “Settings › Connectors › Add custom connector”, as a row of hairline-ringed chips with a caret between them, where the page now has bold inline text. `components.chip.filter-controls-only` says a pill or chip is a filter control only. These chips are not controls on this page. They are pictures of another app's buttons.
- **evidence:** `preview/connect-setup.html?client=claude|code|chatgpt`, 1440 and 390 (in a 390px iframe), both schemes. At 390 the three chips wrap to two lines and stay legible, each caret held to the chip before it. Second-pass review: at the chips' 2rem height, with a ring and a material fill, they read as pressable, the same family as the copy line beside them. That argues for the inline reading.
- **proposes:** either a named depiction element (`components.key-path`: `role-body` semibold in `--text-primary` on a `--border-subtle` ring, a caret in `--text-tertiary` between items, never pressable), or a ruling that a menu path stays inline `font-semibold` text and the chips go.
- **blocks:** the /connect redesign in voyager

### A numbered callout on a depicted demo
- **kind:** spec silent
- **found:** same specimen. The success state is /data's `AmendmentChatDemo` (host-claude window, `show_bill` card), static, with numbered discs on the tool call, the bill and the source link, keyed to a three-line legend underneath. `components.badge-unread` reserves its disc for unread counts, so the disc can't be borrowed. The specimen draws an unnamed disc in its place: a `--text-primary` fill with a `--sans-semibold` numeral.
- **evidence:** `preview/connect-setup.html`, light and dark, 1440 and 390. The disc sits inside the host's own ground (`host-claude` tokens), not Amendment's.
- **proposes:** name an annotation callout as its own element, or drop the discs and let the legend sit beside the figure. Also rule whether Amendment chrome may sit inside a depicted host window at all (Governance, “Conversation hosts”, covers a card in a host, not our annotations over a picture of one).
- **blocks:** the /connect redesign in voyager

### Does the success-state demo follow the client picker
- **kind:** unowned default
- **found:** `preview/connect-setup.html`. “What you should see” is a Claude host window whichever client is picked, ChatGPT and Claude Code included. The page claims the picture shows what the reader will get, and for ChatGPT it doesn't.
- **evidence:** `?client=chatgpt`, 390, dark: a ChatGPT picker above a Claude window.
- **proposes:** render a ChatGPT-host frame (surface roles from `@openai/apps-sdk-ui`) and a terminal frame beside the single Claude frame, both schemes, 390. Then rule whether the demo follows the picker or stays one neutral frame captioned as an example.
- **blocks:** the /connect redesign in voyager

### A figure legend's role
- **kind:** spec silent
- **found:** same specimen. The legend under the demo and the Claude Code footnote use `role-metadata-sans`. Its entry lists field hints and report lines. `role-caption` is the other candidate. Neither names a figure legend.
- **evidence:** `preview/connect-setup.html`, both schemes, 1440 and 390
- **proposes:** render both roles under the demo at 390 in both schemes, check that the legend still reads as attached to the figure, and name the role in `typography`.
- **blocks:** nothing

### An orphan card at the end of a grid
- **kind:** spec silent
- **found:** same specimen. Seven ask cards in a three-column grid at 1440, two-up from `md`, leave “Follow” alone on the last row at both widths. `components.card.foot-docks-in-a-row` covers alignment within a row, not how many cards a row holds.
- **evidence:** `preview/connect-setup.html`, 1440
- **proposes:** render six cards (with “Follow” folded into the troubleshooting or the briefs table), eight cards, and the orphan, at 768 and 1440, and rule whether a grid of cards must fill its last row.
- **blocks:** nothing

### A walkthrough explainer as a reusable pattern
- **kind:** spec silent
- **found:** `preview/connect-setup-motion.html`, where Jason asked for the abstractions to be reused. The spec has the replayed product demo (arrival) and the explanation-surface motion bounds. It has no pattern for a walkthrough: numbered steps beside a depicted screen, where a cursor performs each step.
- **evidence:** `?client=claude|code|chatgpt&step=0..3`, plus `&dark`; `?layout=card` shows the boxed variant Jason turned down. It was checked live at 1440. It holds on hover, resumes when the pointer leaves, a Play click runs it while hovered, and a step click cuts to that step.
- **proposes:** name a `components.walkthrough` entry under `registers.explanation-is-outside-the-table`:
  - **Layout:** the step rail and the depicted window sit side by side on the page's ground, with no card around them, and the window is the only raised surface. Below lg the window stacks above the rail.
  - **Rail:** numbered steps, with the active one in semibold and later ones in regular weight in primary ink. A note under a step takes `role-metadata-sans`, and anything to copy sits inside the step that uses it.
  - **Steps:** each step is a button. A click cuts to the end of that step, then plays on if the walkthrough was playing.
  - **Depicted window:** drawn schematically, with placeholder bars, bare controls and no real data, so it needs no caption. It takes the host's colours and type, carries no Amendment action colour, and any button it pictures is a neutral plate.
  - **Holding:**
    - Hovering the walkthrough, or giving it keyboard focus, holds it. A pointer click does not.
    - While held, the Play/Pause control reads “Paused” on a tinted ground, and a note on the window reads “Paused”, with “Move away to resume” or “Tab away to resume”.
    - Clicking Play, or clicking a step, runs it while held, until the pointer leaves.
  - **Bounds:** it autoplays from lg only and while in view, and loops. Under reduced motion it does not autoplay and the Play control is hidden. A tapped step cuts to its frame.
- **blocks:** reuse beyond /connect. voyager #1045 builds it as `/connect`-specific components; once this is ratified, the window, cursor and beat engine should be lifted into a shared component.

### Sketched host screens in an explainer
- **kind:** spec silent
- **found:** `preview/connect-setup-motion.html`. The /connect walkthrough draws each client's own setup screens: Claude's settings and connector dialog, a Claude Code terminal, and ChatGPT's plugin form. A cursor clicks through them in step with the rail. Each window takes its host's colours and type. Its placeholder bars and bare controls mark it as a drawing; it carries no caption. Governance, “Conversation hosts”, covers an Amendment card inside a host. It does not cover us drawing the host's own interface. The depicted consent dialog's Approve is a neutral `--host-text-primary` plate, not `color.action`, because a pictured button can't be pressed.
- **evidence:** `?client=claude|code|chatgpt&step=0..3`, 1440 and 390 (in a 390px iframe), both schemes. A live run at 1440 holds a 27-second loop that pauses on hover, focus or the control. Under reduced motion it doesn't autoplay, and a tapped step cuts to its frame.
- **proposes:** rule that an explainer may sketch a host's interface in the host's colours and type, drawn schematically (placeholder bars, no real data) so it reads as a drawing without a caption, with no Amendment action colour inside it, and with labels checked against the live client before ship. The ChatGPT colours are approximated until they are read from `@openai/apps-sdk-ui`.
- **blocks:** the /connect walkthrough in voyager

### The trace claim is false as written, in five messaging entries
- **kind:** two readings, now measured (`MESSAGING.md` Boilerplate, “Unmeasured”)
- **found:** `messaging.boilerplate.short` and `.reference` say Amendment “traces every section of the U.S. Code and the C.F.R. to the bill that changed it, the roll calls that passed it and the companies that lobbied on it.” `messaging.lede` and `messaging.boilerplate.long` say the same of “each federal section”, and `messaging.meta-description` claims the bill and the lobbying. They render in the home hero, the `/data` hero, both footers, search snippets and structured data; `llms.txt` carries the long boilerplate.
- **evidence:** live record, 2026-12-22. Samples, not a census.
  - **U.S. Code:** 3 of 40 sampled sections (31 titles) link an enacted bill; 35 of the other 37 link only a public law. A separate sample of 77 sections linked no enacted bill. The only federal bills held are the 119th Congress’s, so a section last changed by an earlier law has no bill to link.
  - **C.F.R.:** 0 of 44 sampled sections (24 titles) link a bill. All 44 cite the Federal Register in their source note; 2 link the rule itself.
  - **Roll calls:** 96 of the 166 enacted bills held have none recorded. The 8 checked by hand passed by voice vote or unanimous consent.
  - **Companies:** 14 of 33 sampled U.S. Code sections have no linked company.
  - **What holds:** the other direction. An enacted bill lists code sections it amends, its roll calls where there were any, and lobbying on it.
- **proposes:** start from the bill, and drop “every” and “each”.
  - `messaging.lede`: “The U.S. Code, the C.F.R., most state codes and the bills in Congress and all 50 states. See which laws changed a section of the U.S. Code, which bills in Congress would amend it and which companies lobbied on those bills. Inside Claude or your product, through the MCP or the API.”
  - `messaging.boilerplate.short` and `.reference`, first sentence: “Amendment holds the U.S. Code and the C.F.R., and ties bills in Congress to the code they amend, the votes members cast and the companies that lobbied on them.”
  - `messaging.boilerplate.long`, second sentence: “It holds the U.S. Code, the C.F.R., most state codes and the bills in Congress and all 50 states, and ties bills in Congress to the code they amend, the votes members cast and the companies that lobbied on them.”
  - `messaging.meta-description`: “The U.S. Code, the C.F.R., most state codes and bills from Congress and all 50 states, with the code federal bills amend and who lobbied on them.” (145 characters.) It also adds the state bills the current line leaves out.
  - Delete the “Unmeasured” note, and the 2026-12-10 note’s sentence explaining why the traces sentence says federal.
- **blocks:** nothing technically; the false sentence is in voyager #1058 and #1059, both open

### “Every bill” and “every company” in the joined section and the social bio
- **kind:** two readings, now measured (`messaging.home.joined`, `messaging.bio.social`)
- **found:** the heading says “Every bill, tied to the law it changed and the money behind it.” The lede says one bill shows “every section of code it amended and every company that lobbied on it.” `messaging.bio.social` repeats the heading.
- **evidence:** live record, 2026-12-22. State bills have no lobbying data (it is federal LDA), and a bill that isn’t enacted has changed no law. On seven enacted bills, the company list counts only clients linked to an SEC filer: H.R. 1 shows 500 and leaves out 2,166 trade groups, nonprofits and private firms; H.R. 1190 shows none and leaves out 2. H.R. 1’s section list read 200 of 218 law units.
- **proposes:**
  - heading: “One bill, the law it changes and the money behind it.”
  - lede, last sentence: “We join them, so one bill shows the code it amends and the companies that lobbied on it.”
  - `messaging.bio.social`: “Current, cited U.S. law and who lobbied on it. One bill, the law it changes and the money behind it. Nonpartisan.” (113 of X’s 160.)
- **blocks:** nothing
- **decide with:** the trace claim, above

### “Who lobbied on it” is most of what each surface says
- **kind:** spec silent (which entry owns the lobbying line)
- **found:** the join to lobbying is the point of `messaging.home.eyebrow`, `.headline`, `.lede`, `.home.joined` (heading and lede), `.benefit.legal-data`, `.tagline`, `.profile.tagline`, `.bio.social`, `.meta-description` and all three boilerplates. A reader scrolling the home page meets it in the hero three times, in the joined section twice, and in the readers section twice. What a team would do with it is said once, in copy with no key.
- **evidence:** `RecordHomeSections.tsx` at voyager 201d7b42.
- **proposes:** the repetition across separate surfaces is right: a profile, a snippet and a tab title are each read alone. On one page, each section says one thing. The hero owns the lobbying line, the joined section shows it, and the readers section moves to the job (next entry).
- **blocks:** nothing

### The home page and `/data` open their pitch with the same two lines
- **kind:** spec silent; new evidence for “The Data & MCP hero” above
- **found:** `messaging.benefit.legal-data` heads the home page’s readers section and the `/data` hero. `messaging.lede` sits under the home hero and the `/data` hero. The home hero’s “Connect the MCP” opens `/data`, so a buyer who clicks it lands on two lines the home page already carries.
- **evidence:** `RecordHomeSections.tsx` and `McpSalesSections.tsx` at voyager 201d7b42.
- **proposes:** `/data` keeps `messaging.benefit.legal-data` as its hero, which settles the entry above in favour of the benefit. The home readers section gets its own key, `messaging.home.readers`:
  - eyebrow, as shipped: “For legal and AI teams”
  - title: “Ask Claude about a bill. Get the answer with its source.”
  - lede, from the shipped line: “Connect the Amendment MCP. Ask about a bill or a section of code and get its stage, what it changes and who lobbied, with sources.”
  - `/data` gets a lede of its own, `messaging.data.lede`: “Connect it to Claude, or build on the API. Your agent looks up the section, the bill or the filing, and cites it.”
- **blocks:** nothing

### The category in Positioning and the category the copy states
- **kind:** two readings (`MESSAGING.md` Positioning)
- **found:** Positioning decides “a nonpartisan, permissioned civic network” with `legal-data` inside it. `messaging.boilerplate.long`, the press and profile overview, opens “Amendment is legal data with the money attached.” The 2026-12-19 ruling says only that the home page names no category. The positioning statement opens “For organizations and the people they move”, and the home page carries no `organizations` pitch. Voyager declares `messaging.category` and nothing reads it.
- **evidence:** `MESSAGING.md` Positioning, Headline and Boilerplate at v2026.12.19; `lib/messaging.ts` at voyager 201d7b42. No buyer evidence for either category was reviewed.
- **proposes:** one of
  1. Keep the network as the category and say in Positioning that it is internal: public copy describes the record until the organizations page relaunches. Name the evidence that triggers the existing **Revisit**. (Recommended: the 2027 organizations bet stands and nothing measured has overturned it.)
  2. Make legal data the category, and the network a use of it. Positioning, the statement and the elevator pitch are then rewritten.
- **blocks:** the dinner-party and elevator entry below

### The spoken pitches describe a different product from the site
- **kind:** spec silent (undecided drafts in Tactical)
- **found:** both dinner-party lines are about asking candidates. The elevator pitch opens on Resistbot letters and reaches cited law in its last sentence. Someone who hears either and opens the site finds legal data.
- **proposes:** a dinner-party statement that covers both: “You can look up a bill and see what law it would change and which companies lobbied on it. And if you want a say, you and your neighbors can ask for something together.” Leave the elevator pitch to the fundraiser agent, marked investor-only, and settle it with the category entry above.
- **blocks:** nothing

### “Petition” in the boilerplates, against the Words table
- **kind:** two readings (`MESSAGING.md` Words, ask row)
- **found:** Words bans “petition” except when “quoting the First Amendment’s own text”. `messaging.boilerplate.short` says “anyone can petition their government here” and `.long` says “Anyone can also petition their government here”. Neither is a quotation. Both were decided after the row.
- **proposes:** one of
  1. Widen the exception: “petition” as a verb, for the right to petition the government; never as a noun for an ask. (Recommended: the row’s reason, “a petition is a count”, is about the noun, and the short line explains the name.)
  2. Change both to “ask their government”.
- **blocks:** nothing

### “In use” notes and superseded copy that no longer describe anything live
- **kind:** production ahead (stale record in `MESSAGING.md`)
- **found:** an agent that greps the file for current copy finds these first:
  - **Audiences:** “the homepage speaks only to `constituents`”; “No public surface does that yet”; the 2026-11-05 and 2026-11-23 homepage orders, both superseded by 2026-12-09.
  - **Value propositions:** “(live homepage)” on the `constituents` row; the co-sign and races counters credited to the homepage. The `legal-data` row’s “every U.S. legislature” and the proof point “every legislature plus statutes and regulations” read as complete, while Headline says a state code is missing.
  - **Vision:** “the homepage hero compresses it”.
  - **Tagline:** the “In use” line, the “Decided for now” line and the superseded line.
  - **Headline:** the “In use” and “Conflict” lines; the superseded 2026-11-05 headline; the 2026-11-23 and 2026-12-10 wordings of `messaging.lede`, both marked decided.
  - **Benefits:** the five “Live homepage section heads, as shipped”.
  - **Boilerplate and Meta description:** the “In use” and superseded lines.
  - **Status paragraph:** lists the boilerplate as an undecided draft.
  - **Open questions:** seven of the eight are closed.
- **evidence:** `app/(home)/page.tsx` and `RecordHomeSections.tsx` at voyager 201d7b42 render none of it. The old home survives only at `/homepage`, which is noindex.
- **proposes:** treat `MESSAGING.md` as the entry points are treated: a retirement is a deletion, and the history goes to `CHANGELOG.md`. Each section keeps its current copy, key, date and any live constraint. Keep the brand hold under Tagline and the one open question.
- **blocks:** nothing

### Page heads and section copy on `/data` with no key
- **kind:** spec silent (what `MESSAGING.md` covers)
- **found:** `/data` ships an eyebrow, “Amendment for legal and AI teams”, and section heads that no entry holds, among them “Jobs that take three vendors today, in one flow.” and “The mistakes a model makes reading web pages, closed off in the data.” Both are claims about competitors or models, and `MESSAGING.md` holds neither the line nor its evidence. “How this file is used” says code cites the entry, never the words, and doesn’t say where that stops.
- **evidence:** `McpSalesSections.tsx` at voyager 201d7b42.
- **proposes:** key copy that appears on more than one surface, or that makes a claim about Amendment, a competitor or a model. A section head that only labels what is under it stays in code. By that test, `messaging.data.eyebrow` and the two claims above get keys, and each claim names its evidence.
- **blocks:** nothing

### The individuals callout’s link doesn’t go where its body points
- **kind:** two readings (`messaging.individuals`)
- **found:** the body says “See what your neighbors are asking, co-sign what you agree with, and hear when the bill or official you follow moves.” The link, “Follow a bill or an official, free.”, opens the bills index, which shows no asks. The spec’s link ends in a period; voyager ships it without one.
- **evidence:** `RecordHomeSections.tsx` and `lib/messaging.ts` at voyager 201d7b42.
- **proposes:** one of
  1. Keep the link and add a second to `/asks`: “See what your neighbors are asking”. (Recommended: it keeps the free follow path decided 2026-12-09 and gives the title’s “Ask together” somewhere to go. The sentence “It is the home page’s one free path” is then deleted.)
  2. Keep the one link and trim the body to it: “Here for your own district? Follow a bill or an official and hear when it moves.”
  - Either way, a link label takes no closing period.
- **blocks:** nothing

## Parked: surfaces not being built

Parked 2026-12-14 (Jason): Amendment isn’t running ballot or where-to-vote features, and the home rebuild removed the surfaces the rest were found on. These stay as written. Move one back to Open when its surface returns.

### A list of rows inside one card
- **kind:** spec silent
- **found:** same branch. "Upcoming appearances" moved from one card per event to one card holding day groups, each a calendar tile with that day's rows stacked beside it, groups separated by `--border-hairline` dividers, the card padded by `--card-pad`. `components.card` covers a card and cards in a row (`foot-docks-in-a-row`); nothing says how rows inside one card divide, pad, or space (between groups vs. between rows of one group).
- **evidence:** `Components/Candidates/CandidateAppearances` and `Components/Elections/BallotAppearancesView` stories, 390 and 1440, both schemes. Rows within a group are 1rem apart with no divider; groups are split by a hairline with 1rem above and below.
- **divider difference:** `components.table` divides rows with `--border-subtle` (10%); this list divides day groups with `--border-hairline` (5%), which barely shows at 1440 in light.
- **evidence (row span):** at 1440 the ballot card is about 1180px wide, so RSVP sits about 1000px from the time it belongs to.
- **proposes:** a `components.card-list` entry (or a clause on `card`): divider token (`--border-subtle` as in `components.table`, or `--border-hairline`), row spacing, whether the first and last rows sit on `--card-pad` alone.
- **blocks:** nothing

### The candidate and ballot pages have no register, so the card's material is unsettled
- **kind:** spec silent
- **found:** same review. Neither the candidate page nor Your ballot is in the register table. The stories put the appearances card on the aurora (Live → `material-thin`), but the card is `material-regular`, and its sibling on the ballot page, Where to vote, is `material-thin`.
- **evidence:** both modules' stories (which render in the page's own column since voyager dd3bd0ab), 390 and 1440, both schemes; the Where to vote cards beside them. Third review: the ballot card at 1440 is about 1184px wide (x 248–1432), so RSVP sits about 1000px from its time; render `Components/Elections/BallotAppearancesView` MichiganWithHome at 1440 (voyager 8849aa29).
- **proposes:** place both pages in the register table, and say whether a card's material follows the page's register (placement) or the card's kind.
- **blocks:** nothing

### Does the status stamp rotate inside a list row
- **kind:** spec silent
- **found:** second design review of voyager's appearance rows (ecabec37). `rubber-stamp-status` is scoped to the bill page; `components.table` names "the status stamp" for a row without saying whether it keeps its rotation. `PositionEndorsePanel` and `AppearanceRow` already use the rotated `RubberStamp` off the bill page; on an appearance row it sits in line 1's trailing slot, or under the place line below 31.5rem of card.
- **evidence:** `Components/Candidates/CandidateAppearances` CancelledVariant at 390 and 1440, both schemes, rotated (about 2°, as shipped). Not yet rendered at 0°.
- **proposes:** render the row rotated and at 0°, both schemes; say whether a stamp in a list or table row rotates.
- **blocks:** nothing

### The stamp's ink for "cancelled"
- **kind:** unowned default
- **found:** same review. `rubber-stamp-status` lists colours for enacted, procedural, vetoed and dead only; "cancelled" falls through `RubberStamp`'s free-text mapping to its neutral register (`--text-secondary` ink, a 40% black or white ring).
- **evidence:** CancelledVariant, both schemes, neutral register as shipped. Not yet rendered in procedural slate.
- **proposes:** render "Cancelled" in the neutral register and in procedural slate; add the chosen register to `rubber-stamp-status`.
- **blocks:** nothing

### A whole-row link in a public list (card-link pattern on rows)
- **kind:** production ahead
- **found:** voyager `candidate-appearances` (363523b8). Each appearance row is its own RSVP link: the time is an external link with `data-card-link` whose `after:absolute after:inset-0` overlay covers the row; the row lifts on hover (`hover:bg-black/3`, ActionSummaryCard's row step inside a card) and outlines on keyboard focus through `has-[[data-card-link]:focus-visible]`. The street address stays a separate directions link above the overlay (`relative z-10`). `components.table` and `components.row-action` ratify no whole-row link for public rows; the only precedent is the unratified card-link on PositionCard and CandidateCard, applied there to cards, not to rows inside one card.
- **evidence:** `Components/Candidates/CandidateAppearances` SeveralOnOneDay: hover at 1440 (row background `oklab(0 0 0 / 0.03)`), keyboard focus at 390 in dark (2px outline, -2px offset); a click at a row's blank right edge hits the row link and a click on the address hits the directions link, on every row. Accessible name: "<time>, <kind>, <place>: RSVP for <listing title> (opens Mobilize)".
- **proposes:** ratify the card-link pattern for cards and for rows in a public list (target, hover step, focus ring, which children sit above the overlay), or name the row's act some other way.
- **blocks:** nothing; it ships by Jason's decision

### Third-party record text that arrives in caps
- **kind:** spec silent
- **found:** voyager Where to vote tab (`VotingLocationsView.tsx` `LocationCard`), signed-in Sarasota FL. Some election offices publish site names uppercased ("TWIN LAKES PARK (COMMUNITY BUILDING)") beside title-case ones. `typography.uppercase-has-two-homes` governs what the product sets by its own choice; `rules-bind-the-system-not-the-user` exempts user-authored text. A county's record is neither, and nothing says whether the UI restyles it.
- **evidence:** not yet rendered. Render the Sarasota list as shipped (verbatim) and with a title-case transform in the UI, both schemes, 390 and 1440; include a name with an acronym or ordinal (YMCA, VFW Post, AME, 1st) to show what a heuristic title-caser does to it.
- **proposes:** a record's own text renders verbatim in the UI; any case normalisation happens upstream, per source, where acronyms can be kept, never as a UI text-transform. Extends `rules-bind-the-system-not-the-user` to third-party records.
- **blocks:** nothing; names ship verbatim until decided

### A location kind the state doesn't publish: an empty group, or a line in the footnote
- **kind:** spec silent
- **found:** same tab. With zero drop boxes, the group renders its heading over "We don't have drop boxes for Florida yet." as bare secondary text, and reads as orphaned. `components.card-empty` covers content that did not arrive (the system looked and found none). A kind the state never publishes is known before the lookup, so it is a coverage fact about the page, not an empty result for this viewer. `emptyGroupMessage` already tells the two apart (state coverage vs. "for your address").
- **evidence:** not yet rendered. Render the Sarasota page three ways, both schemes, 390 and 1440: (a) the drop box group as a `card-empty` (`role-ui-heading` title, `role-body` secondary message); (b) no group, the gap as a sentence in the closing `role-metadata-sans` note; (c) no group and no mention.
- **proposes:** a coverage gap (the state publishes none) drops the group and is stated once in the closing note; a zero for this address keeps the group as a `card-empty`. Recommendation: (b) for the coverage case.
- **blocks:** nothing; the bare-text group ships until decided

### Location-kind markers once green and amber are out
- **kind:** spec silent
- **found:** same tab, `voting-location-kinds.ts`, shared by the list badges, the legend and the map pins. Early voting is a filled `--color-action` square (a green plate that cannot be pressed, against `color.action.fill-rule`; a location kind is not a counted crowd, and a pin is a category, not a quantity, so the map-fill exemption doesn't cover it). Drop box is a `--color-warning-soft` diamond (amber outside warning). Removing both is conformance; nothing says what a categorical marker palette is. Kinds are already told apart by shape plus number.
- **evidence:** not yet rendered. Render the badges, legend and pins (a) all three in `--color-primary` with inverse numerals, distinguished by shape alone; (b) one neutral fill plus a `--border-subtle` ring variant per kind; on the Mapbox day and night presets and on the cards, both schemes, 390 and 1440. Measure each pin against both basemaps for the 3:1 non-text floor.
- **evidence (voyager #938, reading a):** `--color-primary` has no dark value, so in dark the list badges and legend marks nearly vanish against the card and canvas (`found-390-dark`); the map pins read only because of their white ring. Reading (a) fails the non-text floor in dark. Also at legend size the early-voting square's radius rounds it to a circle, so the legend loses the shape channel.
- **direction (Jason, 2026-10-19):** drop the shape encoding; it confuses more than it separates. Every site is a conventional map pin: the election-day polling place a larger pin, early-vote sites and drop boxes smaller pins (I Will Vote's pattern). The viewer's address is a conventional, distinct marker, not a house tile.
- **proposes:** a location is a teardrop pin, its numeral in the head linking it to its card; size, not shape or colour, separates the election-day polling place from the rest; the card's badge is the same pin at the small size. Fill `--text-primary`, numeral and ring `--canvas` (provisional on #938, after `color.unread-is-ink`), so the pin flips with the scheme. Jason pointed to Phosphor's map-pin family (2026-10-19): sites take `MapPin` (fill); the address takes a different form from that family, rendered two ways for the ruling: `MapPinSimpleArea` and `MapPinSimple`. Colour must not be the address's only difference from the site pins. Rendered on #938 (f60b1806, voyager scratchpad `pins-a3/`, `pins-b/`): (b)'s thin stem reads as a site pin at map scale; (a)'s ellipse separates by form. Jason chose (b) `MapPinSimple` ("area pin isn't usable"; voyager 581dfb07). Its `--color-functional` fill fails the 3:1 non-text floor on the night basemap (2.49:1 land, 2.98:1 dark blocks, 1.42:1 roads); provisional fill `--text-secondary` with a `--canvas` ring (computed 5.4 / 6.1 / 3.6:1 night), pending a night render. Each pin carries a `--canvas` ring, without which overlapping pins merge into one shape. Overlap: when the polling place and an early-vote site are a block apart, the top pin covers the other's numeral at max zoom; provisional order puts the election-day pin on top; nudging is out, since it moves a pin off its place.
- **blocks:** nothing; voyager #938 implements the direction

### Does the colour rule bind a third-party basemap and its popup
- **kind:** unowned default
- **found:** design review of voyager #938 (34c15cde), `VotingLocationsMap.tsx`. Mapbox Standard draws red medical crosses and magenta/pink POI labels on the system's own map, against `color.rules` (no red except danger, no magenta). Its popup stays white with literal black ink in both schemes (lines 85, 88, 93, behind a lint ignore).
- **evidence:** reviewer renders, `--found` at 1440 both schemes, popup open; scratchpad `r/`.
- **proposes:** render the map with `showPointOfInterestLabels: false` (and a faded/monochrome theme) beside the current one, both schemes; render the popup in `material-regular` with role tokens against the night basemap. Say whether a third-party map is a system surface.
- **blocks:** nothing

### A numeral in a disc has no role
- **kind:** spec silent
- **found:** same review. The location pin's numeral is sans semibold at a 12px and a 14px literal, centred by the caps-box rule. `avatar-initials` is the nearest owned analogue.
- **evidence:** voyager scratchpad `numerals3/sheet-3x.png`.
- **proposes:** name the role (extend `avatar-initials` to a numeral in a disc, or a new one), at both pin sizes.
- **blocks:** nothing

### Does a group heading count as an empty card's title
- **kind:** two readings
- **found:** same review. An empty location group renders a `card-empty` under its serif `role-display-section` head with no `role-ui-heading` title of its own; `card-empty.typography` asks for title over message. At 1440 that card spans the full column while location cards are a third of it.
- **evidence:** `--state-without-drop-boxes` (zero-for-address variant), 390 and 1440, both schemes.
- **proposes:** render (a) the group head standing as the title, message only, one location-card width; (b) a full card-empty with its own title; pick one.
- **blocks:** nothing

### A disabled-until-valid CTA at rest
- **kind:** unowned default
- **found:** voyager #943 hero. The page's one plate renders as a grey disabled slab until the user types, so at rest the only green on `/` is the navbar. `components.button-cta.governs-form-submits` says nothing about disabled-until-valid submits.
- **evidence:** `scratchpad/shots/home-1440-light-fold.png`, `home-390-light-fold.png`
- **proposes:** render the at-rest fold with the submit enabled (validating on press) and disabled, both schemes, and rule which one `governs-form-submits` means
- **blocks:** nothing

### A count opposite a row title
- **kind:** unowned default (`justify-between`)
- **found:** voyager #943 ask rows. At 1440 each row's `role-metadata-sans` count sits about 600px from its title; at 390 it wraps beneath it. `count-beside-is-not-count-opposite` covers section headers only.
- **evidence:** `scratchpad/shots/home-1440-light.png`, `home-390-light.png`
- **proposes:** render the 1440 list with the count at the far end and inline after the title, and extend `count-beside-is-not-count-opposite` to rows
- **blocks:** nothing

### Columns inside a card: aligned rows, or independent stacks
- **kind:** unowned default
- **found:** the same card puts two candidates side by side at ≥34rem of container width. A missing statement is shorter than a quote, so the two "No answer yet" slots land at different heights.
- **evidence:** the 1440 render: the left slot's top sits about 110px above the right one's
- **proposes:** say whether sibling columns in one card align by row (subgrid), as cards in a row do, or stack independently
- **blocks:** the home record hero

### Designation for a covered race that isn’t a House seat
- **kind:** spec silent
- **found:** statehouse and statewide races have no “WA-3”-style code. Voyager falls back to `race.title`.
- **evidence:** resistbot/voyager#948
- **proposes:** define the `role-designation` text for non-House races, e.g. chamber and district number
- **blocks:** nothing

### No role for a 14px race-card candidate line
- **kind:** production ahead
- **found:** `ElectionRaceCard` and the home LatestDelivery set candidate names in `text-sm leading-relaxed`. No `role-*` sits at that size in primary ink; `role-metadata-sans` is secondary.
- **evidence:** voyager `components/home/HomePushSections.tsx:328`, `app/(elections)/elections/[year]/components/ElectionRaceCard.tsx:77`
- **proposes:** render the list in `role-body` and in `role-metadata-sans` with primary ink at 390, then pick one or name a role.
- **blocks:** nothing

### Support / Oppose: a district position control on bill pages
- **parked (Jason, Nov 3, 2026):** scope cut. Bill pages ship no position control. Take action offers co-sign the bill’s existing ask, write your senators, or start an ask. Nothing to rule until a position control returns.
- **kind:** spec ahead
- **found:** the spec has no entry for a position control. Three questions are open:
  - Is it a `segmented-control` (holds a state) or two `button-secondary` (each commits an act)?
  - May the oppose side be counted and shown?
  - Does the district tally fall under `a-count-row-is-reach`?
  The caption “Counted and shown by congressional district, never as a national poll” is currently doing work a rule should own. The product case is a gateway to Co-sign, Write and Follow, not a poll. It is measured against the ~0.3% baseline of follows plus co-signs per bill-page session, and comes out if it doesn’t lift that.
- **evidence:** Paper “Bill page · Support / Oppose — before a pick” and “— after a pick”, all four variants each
- **proposes:**
  - The control is neutral and never green.
  - Tallies show only in the viewer’s own district, never as a national total.
  - A position is counted, not sent.
  - Render the segmented and two-button forms side by side and rule from that render.
- **blocks:** any voyager build of the control

### /campaigns: the claim page for a candidate we haven’t named

- **kind:** spec silent
- **found:** Jason, 2026-11-07: candidates need a page of their own, built from the live claim page (`oversight/politicians/[id]/claim`) and made generic. Live, 2026-11-07: 18 upcoming elections have candidates (Louisiana’s Dec 12 runoffs, and 2027 races in Kentucky, Mississippi and Wisconsin). No 2028 race exists, so a next-cycle candidate who searches today mostly finds nothing to claim.
- **evidence:** `preview/campaigns.html` (`?state=results` shows the result rows), rendered at 390 and 1440 in both schemes. The hero swaps the candidate’s name for a find-your-page search, which is the page’s one green plate; a hit routes to `DATA_ROUTES.politicianClaim(id)`. The benefit sections are the claim page’s copy. A “Not on a ballot we cover yet?” card collects the office and district. The donation example’s “Give $50” drops from CTA to secondary under the one-plate rule.
- **proposes:** the route `/campaigns`, matching the `campaigns` audience key and the claim page’s “For campaigns” eyebrow. Pricing follows the fundraiser’s economics one-pager (rev. 2026-11-03): free to claim, $10 once per new donor met through an ask, and that donor’s later gifts free. The claim tiers, the fee waiver and the texting card’s “claiming is included” all go. `messaging.value.campaigns` gains the results line.
- **blocks:** voyager’s `/campaigns` route. Production checkout still charges the $200–$1,000 tiers (a $1,000 quote on a Kentucky governor page, 2026-11-07), and counsel has not reviewed the donor fee. The page can’t say “free” until deepspace stops charging, and can’t print $10 until counsel clears it. Pricing is the fundraiser’s call; this entry renders it.

### A closing band with one door at 1440
- **kind:** unowned default
- **found:** with the org door gone, one 460-wide door and its hairline sit in an 1152-wide Doors row. The right two-thirds are empty.
- **evidence:** same board › Close
- **proposes:** render two versions: the single door folded into one column under the head, and the slot kept as is. Then rule.
- **blocks:** the voyager home-page handoff (Close)

### A section intro beside its content: paired or centred
- **kind:** spec silent.
- **found:** voyager `/data` redesign (worktree `voyager-data-redesign`, branch `data-page-redesign`), `components/mcp/sales/McpSalesSections.tsx`. The approved boards (Paper “Marketing Pages”, aT31/aZQ2/a11PJ/a12Y3) set five section intros left-aligned beside their content from `lg`: cards, field, alerts, trust, FAQ. `measure.placement` centres a lone intro from `sm` and says nothing of an intro that shares its row.
- **evidence:** renders of `/data` at 1440, light and dark; the paired intros sit in a 30rem left column, the content takes the rest.
- **proposes:** `measure.placement`: an intro that shares its row with its content is left-aligned at every width; only a lone intro centres from `sm`.
- **blocks:** nothing; `/data` ships as drawn.

### The comparison matrix below `sm`
- **kind:** spec silent.
- **found:** voyager `/data`, `components/mcp/sales/CapabilityMatrix.tsx`. At 390 the board keeps all five columns (row name, Amendment, three vendor groups) and wraps the row names to three lines. No spec entry covers a comparison table on a phone.
- **evidence:** 390 render: column heads fit with no padding (Amendment 86px, each vendor 60px); row names wrap to 3 lines in a 26% column.
- **proposes:** a `components.comparison-matrix` entry: keep the columns below `sm`, head type `role-field-label`, the row name column takes the remainder; or stack each row as a card below `sm`. Decide by render.
- **update (2026-12-16, `/pricing` design pass):** a third reading is drawn. Below the width where the columns fit, a select labelled “Plan” sits on the canvas above the card and the card shows one value column: label left, value right. Linear and Vercel ship this at 390 (rendered 2026-12-16). Against it, the four-column reading with the label on its own line: in a card at 390 each plan column is about 80px, “Professional” breaks mid-word at `role-metadata-sans` semibold and three “Coming soon” cells run together. Boards on Paper “Marketing Pages”: “Pricing — 390 · PROPOSAL design pass (2026-12-16)”, “Pricing — 390 dark · compare + questions”, “Pricing compare — 390 · ALTERNATIVE B four columns”. Also to decide: whether the select sticks under the navbar while the table is in view, and on which material.
- **blocks:** nothing.

### Third-party client marks in the install picker
- **kind:** two readings.
- **found:** voyager `/data`, `components/mcp/sales/ClientMarks.tsx` and `InstallPicker.tsx`. The board's segmented control carries each AI client's own mark: Claude, ChatGPT (Phosphor `OpenAiLogoIcon`), Cursor and VS Code (brand paths). The icon rule says Phosphor only; a client's mark is identity, like a jurisdiction flag, not an icon.
- **evidence:** the picker at 390 and 1440; two of the four marks have no Phosphor glyph.
- **proposes:** the icon rule names an exception: a third party's own mark, beside its name, where it identifies the product the reader must open.
- **blocks:** nothing.

### A second caps eyebrow inside a section
- **kind:** spec silent.
- **found:** voyager `/data`, trust section: the section eyebrow “Built not to guess” and, in the right column, a second `role-label-caps` eyebrow “What we hold” over the state-code map.
- **evidence:** 1440 render: two caps eyebrows at one level, one per column.
- **proposes:** either allow one eyebrow per column of a paired section, or demote the column's label to `role-ui-heading` sentence case (per the caps-overuse rule).
- **blocks:** nothing.

### The role for mono step tags in a figure
- **kind:** spec silent.
- **found:** voyager `/data` hero figure, `components/mcp/sales/RecordChain.tsx`: each step carries a tag such as “2 · neighbors · LOBBIES_ON” naming the connector call. Built with `role-code` in `--text-secondary`.
- **evidence:** 390 render: the tags wrap to two lines in the narrow label columns.
- **proposes:** name `role-code` (secondary ink) as the role for a tool or call name inside a figure label, or add a smaller code-caption role.
- **blocks:** nothing.

### A depicted host's own tertiary text and 4.5:1
- **kind:** two readings.
- **found:** voyager `/data`, the Claude windows (`ClaudeWindow.tsx`, `host-claude`): metadata in a depicted conversation takes the host's own secondary and tertiary values, which the contrast rule may or may not bind, since the window depicts another product.
- **evidence:** the windows render on `--host-ground`; the brief puts metadata there on the host's secondary text.
- **proposes:** state whether `a11y.contrast` binds text inside a depicted third-party surface. Recommendation: it binds; a depiction is still read on our page.
- **blocks:** nothing.

### A count-up on coverage figures
- **kind:** unowned default.
- **found:** voyager `/data` numbers row: `AnimatedCounter` climbs to each coverage figure, showing interim figures (“67,145”, “1.8M”) on the way. `motion.rules` says explanation motion never changes a record's values; it is silent on whether a coverage figure is a record.
- **evidence:** a mid-climb render shows numbers the data never held.
- **proposes:** decide whether coverage figures may count up; render the final frame and a mid-climb frame side by side and ask whether a screenshot of the second misquotes the data.
- **blocks:** nothing.

### Two chromes for a depicted Claude window
- **kind:** production ahead.
- **found:** voyager: `AmendmentChatDemo` (home page) draws a header bar with a hairline and no host ground; `ClaudeWindow` (`/data`) uses a plain label on `--host-ground`, per the `/data` brief.
- **evidence:** both components in `components/mcp/sales/`.
- **proposes:** one depicted-window chrome under `components`; fold the other into it.
- **blocks:** nothing.

### Underlined text in a depiction that cannot be pressed
- **kind:** spec silent.
- **found:** voyager `/data`, `DemoCard.tsx`: the ask-next line (“Who is affected by this bill?”) carries link styling, as on the real card, but does nothing in the depiction.
- **evidence:** the card stage and the side-by-side at 1440.
- **proposes:** depict it as plain text, or as the real card's chip without a link style.
- **blocks:** nothing.

### Does the hero take section-y above itself
- **kind:** unowned default.
- **found:** voyager `/data`: the hero sits 48px under the navbar at 390 and 96px at 1440. The sections below take 64 and 128. `spacing.rhythm.section-y-is-one-gap` says a section takes its rhythm above itself, and doesn't say whether the first section under the header counts.
- **evidence:** design-reviewer renders of `/data` at 390 and 1440, 2026-12-15.
- **proposes:** render the hero top at 48/96 against 64/128 at 390 and 1440, and say whether the header-to-hero gap is section-y.
- **blocks:** nothing.

### Where a page note after the last section sits
- **kind:** unowned default.
- **found:** voyager `/data`: `McpFooterNote` (the recording date and the coverage as-of date) follows the close's 128px bottom gap and leaves 48px to the footer. So the last section's rhythm falls between the close and the note, not before the footer.
- **evidence:** design-reviewer renders of `/data` at 390 and 1440, 2026-12-15.
- **proposes:** either the note belongs to the footer (it takes the rhythm above it and none below) or to the last section (it moves inside the close). Render both at 390 and 1440.
- **blocks:** nothing.

### The gap between a hero heading and its lede
- **kind:** unowned default.
- **found:** voyager `/pricing` sets 4px (`mb-1`) between its `role-display-hero` and the lede. `/data` sets 24px, `/connect` 20px, home 24 to 32px. With the hero at 60px from `typography.roles.display-hero`, pricing's lede sits 4px under the descenders. No spec key names this gap.
- **evidence:** design-reviewer renders of `/pricing` at 1440, light and dark, 2026-12-15.
- **proposes:** one hero-to-lede gap for every page. Render 4px against 24px at 390 and 1440.
- **blocks:** nothing.

### A section heading in a narrow column
- **kind:** spec gap.
- **found:** `typography.roles.display-section.marketing-size` tracks the viewport, not the column. In voyager `/organizations` “Why it grows” (a 340px column at 1440), the 40px heading runs five lines and its first line is one word, “Every”. `wrap: balance` only governs the last line.
- **evidence:** design-reviewer renders of `/organizations` at 1440, 2026-12-15.
- **proposes:** either the clamp reads the container (`cqi` in place of `vw`), or a paired intro column takes the product size. Render 40px against 28px in that column.
- **blocks:** nothing.

### A heading inside a chat answer
- **kind:** spec gap.
- **found:** voyager's markdown renderer sets a streamed answer's `#` in `role-display-hero`. With the hero at `clamp(2rem, 4.5vw, 3.75rem)` it renders 60px at 1440, 2.5 times the `##` beneath it. `typography.roles` says display-hero is “for a page that leads with a hero”; a chat answer is not one.
- **evidence:** the `MarkdownRenderer` Headers story at 1440, 2026-12-15.
- **proposes:** a markdown `#` takes `role-display-section` and `##` steps down to `role-display-minor`, or `#` keeps the hero rung. Render both in a conversation at 390 and 1440.
- **blocks:** the hero rung's clamp reaching conversations.

### A rule that opens a section
- **kind:** spec silent.
- **found:** voyager `/pricing` (worktree `voyager-pricing-shared`), `components/home/marketing-section.tsx` `RhythmSection` and `SectionHead`. Three left-aligned sections follow each other on one ground. Each one ends in `--text-secondary` sans text and the next opens with a `role-label-caps` eyebrow in the same ink on the same edge, so the heading reads as the end of the section above. `spacing.rhythm` sets the gap between sections and names no mark inside it. `/data` and `/organizations` separate sections by alternating alignment or a band; `/pricing` has neither.
- **evidence:** Paper “Marketing Pages”, board “Section heads — DECISION A spacing only vs B ruled · 1440 and 390”: today, A (the gap alone, with the conformance fixes) and B (a `--border-subtle` hairline inside the same gap). Full pages: “Pricing — 1440 · PROPOSAL design pass (2026-12-16)” and its 390 and dark boards. At 390 the gap is `section-y` mobile and A still reads as continuous; design-reviewer picked B on 2026-12-16.
- **proposes:** `spacing.rhythm`: a section that follows another on the same ground with the same alignment opens with a `--border-subtle` hairline the width of the content column. The hairline sits inside section-y and adds no height: the larger share of the gap above it, the smaller below. A band, the hero and the first section under it take none.
- **blocks:** nothing; the conformance fixes ship without it.

### Limits on a plan card
- **kind:** spec silent; direction decided by Jason 2026-12-22, wording of the rule open.
- **found:** voyager `/pricing` printed each plan's limits in a comparison table, away from the choice, and the cards said only “Raises the limit”. An unscoped “up to 5 states” on a card read as plan-wide when it binds the app's chat only. Every plan has the same data, so most table rows held the same check on every plan. The table is dropped and the cards carry the limits.
- **evidence:** `preview/pricing-plans.html`, both schemes, 390 and 1440; `proposed/pricing-2026-12-22-cards.png` and `-table.png`.
- **proposes:** under the price, a plan card lists its limits grouped by the surface each applies to: the surface name in `role-metadata-sans`, its limits in `role-body` with the figure at `--sans-semibold` and tabular numerals. A limit never appears without its surface. A fact true of every plan is said once above the row, never per card.
- **affects:** on `/pricing` this retires the evidence for “A comparison matrix with grouped rows”, “A column that repeats another column” and the `/pricing` updates under “Comparison table tiers” and “The comparison matrix below `sm`”. The `/data` matrix still needs the last two.
- **blocks:** nothing; voyager builds it now.

### A comparison matrix with grouped rows
- **kind:** spec silent.
- **found:** voyager `/pricing`, `components/pricing/PlanComparison.tsx`. `components.table` describes a record table: a row's title is `role-ui-heading`, its other cells `role-metadata-sans`. A plan matrix has group rows over feature rows that carry a note, and cells that hold a figure, a mark or a word. Production sets the group title in `role-metadata-sans`, smaller than the `role-body` rows it heads.
- **evidence:** Paper “Marketing Pages”, “Pricing — 1440 · PROPOSAL design pass (2026-12-16)” and “Pricing — 1440 dark · compare + questions”.
- **proposes:** in a matrix, the group row takes `role-ui-heading`; a feature row's label takes `role-body` with its note in `role-metadata-sans`; a figure takes `role-body` at `--sans-semibold` with tabular numerals, and any qualifier before it takes `role-metadata-sans`; a mark takes `--text-primary` when present and `--text-secondary` when absent. Column heads stay as `components.table` has them.
- **blocks:** nothing.

### A column that repeats another column
- **kind:** spec silent.
- **found:** voyager `/pricing`, `components/pricing/PlanComparison.tsx`. When one plan's column matches another's in every row of a group, the code prints one merged cell, “Same as Professional”. Not live yet.
- **evidence:** Paper “Marketing Pages”, “Pricing compare — STATE Data matches Professional · 1440” and “… · 390”. At 1440 the merged cell stops that column's row hairlines; design-reviewer read it as a blank. At 390 it is one row in `--text-secondary` under the group title.
- **proposes:** render the merged cell against printing the values again, both widths. If the merge holds: one cell spanning the group, text centred in `role-metadata-sans`; in the one-column form, one row in `--text-secondary`.
- **blocks:** nothing.

### A callout with no lead above it
- **kind:** spec gap.
- **found:** voyager home's close, “Here for your own district? …”, is the example `typography.roles.body-lead.callout` gives, and the callout takes `--text-primary` “under the lead”. On home no lead sits above it: the paragraph is the section's lede and the callout at once, and it renders in secondary ink.
- **evidence:** design-reviewer renders of `/` at 390 and 1440, light and dark, 2026-12-16.
- **proposes:** a callout that is also the only lede takes primary ink, or stays secondary as a lede. Render both, both schemes, 390 and 1440.
- **blocks:** nothing.

### The bill page’s primary act when no ask names the bill
- **kind:** spec silent; Jason decides
- **found:** voyager `BillDetailHeader`, signed out. The page has one plate, Take Action, which opens the `/act` letter form, plus Track (`button-secondary`), which sends a signed-out reader to sign in. Neither says what it does. Most bill pages have no ask, so this is the act nearly every reader sees. Nov 3 note on the parked Support / Oppose entry: Take Action offers three things, co-signing the bill’s ask, writing your senators, or starting an ask. Production offers only writing.
- **evidence:** `preview/bill-next-step.html`, `?state=noask` (Follow plated) against `?state=noask-act` (Write plated), both schemes, 390 and 1440. The page is NJ A5847 as it ships, with only the action row changed.
- **proposes:** with no ask, the plate goes to **Write to your officials** (`TakeActionButton`, relabelled), with Follow this bill (`TrackBillButton`) as `button-secondary`. In a simulated reader panel on the corrected renders (2026-12-21, five blind personas), four of the five named Write as the one thing they would press. Both opponents read it as a way to say no, where “Take Action” had read as the other side’s campaign. Follow drew “follow it where?” and appealed only to the researcher, who wanted an email when the bill moves. The other reading plates Follow: it is the smaller step and brings the reader back. Both need an account. The specimen renders `?state=noask-act` (Write plated) against `?state=noask` (Follow plated). A panel is not a click rate; the read after ship settles it. Starting an ask from a bill is a third option; not drawn here.
- **blocks:** the voyager bill-page next-step handoff (`~/agents/manager/inbox/filed/voyager-bill-page-next-step-2026-12-21.md`)

### An ask outranks the bill’s own acts
- **kind:** spec silent
- **found:** voyager `BillAsksCalloutView`. Asks render as a link list, third in the rail, with no count and no act. At 390 the list starts about two screens down, at y=1,679 on H.R. 10826. Few public asks link a bill.
- **evidence:** `preview/bill-next-step.html?state=ask` (H.R. 10826: one ask with 214 co-signs, two with none), both schemes, 390 and 1440. With Where it stands first, the Co-sign plate sits at y=860 at 390, just below an 844 screen (y=716 with the ask first).
- **proposes:** when public asks name the bill, the most co-signed leads the rail as a card (`role-ui-heading` title, a count in `role-metadata-sans` only when above zero, the ask page’s own delivery line) with its own Co-sign plate (`fill-rule-one-per-surface`). The others follow under a hairline as text links. Asks 2 onward render as links. Several asks on one bill by different authors read as a feed, and the fill rule gives each card in a feed its own plate, so the lead-plus-links reading needs a ruling. Render the alternative with every ask as a plated card and measure, at 390, what it pushes below Where it stands. Below `lg`, Where it stands comes directly under the header and the card follows it; at `lg` both lead the rail in that order. Readers came for status, and two of five read an ask placed ahead of it as campaigning. Follow and Write take `button-secondary`. That is a second reading: `fill-rule-one-per-surface` keeps “the page’s own primary act” plated beside card plates, and its share/recruit exception doesn’t cover Follow. Render the ask state with Follow plated as well and count the plates on the first screen. At 390 the Follow/Write pair (y=241–345) and Where it stands sit above the ask card (Co-sign y=860). The card promises delivery, never an answer.
- **blocks:** the same handoff

### Analyze for Free on a signed-out bill page: its own surface, or the page’s second plate
- **kind:** two readings
- **found:** voyager `BillSummaryContent` `SignUpCta`: `button-cta` inside the summary card, on most of the bill pages checked signed out. `fill-rule-one-per-surface` lets a card plate its own act. “The Newcomer’s Lede” gives a bill page “One action. A single filled green plate.” The two readings disagree here.
- **evidence:** `preview/bill-next-step.html?state=noask` (secondary) against `?state=noask&analyze=cta` (as shipped), both schemes, 390 and 1440.
- **proposes:** the newcomer’s rule binds the bill page. Its summary card is the page’s content, not a card in a feed, so Analyze for Free takes `button-secondary`. Write the exception into `fill-rule-one-per-surface`: on a page whose register names one action, a content card does not plate its own.
- **blocks:** the same handoff

### Act before lede on a bill page at 390
- **kind:** spec ahead (production has no lede under the title); this proposal moves further from the spec
- **found:** “The thirty-second path” and `surfaces.archive.newcomer-lede` order the page as lede under the title, then three facts, then one plate. The specimen orders it as plate (y=307), then Where it stands (546), then the summary card (710, its lede just inside). The brief asks for the next step before the bill text.
- **evidence:** `preview/bill-next-step.html?state=noask` and `?state=ask`, 390.
- **proposes:** render the spec’s reading with a `role-lede` under the title, at the lengths of A5847’s and H.R. 10826’s ledes, and measure whether the plate still clears 844. If it does, the spec order holds and the summary card is no longer the first place the lede appears.
- **blocks:** the order change (item 5) in the voyager handoff

### Copy for the bill page’s acts, and Track or Follow
- **kind:** spec silent (`MESSAGING.md`)
- **found:** the bill page’s acts carry no line, and the follow button says “Track”. The nav names the same destination “Following (not Tracked)” (`navigation.labels`), and `messaging.individuals` links “Follow a bill or an official, free”. `/act` is titled “Take Action”.
- **evidence:** `preview/bill-next-step.html`, every state
- **proposes:**
  - `messaging.bill.follow`: label “Follow this bill”, line “Free. See its latest action and how your officials voted on it each time you come back.” It follows the shipped `follow-bill` blurb (`lib/onboarding/ladder.ts`) without naming Home, which meant nothing to two of five panel readers. `messaging.individuals` promises more (“hear when the bill … you follow moves”), but nothing confirms that following a bill sends a notification. Settle that against deepspace’s follow jobs before the line promises one.
  - `messaging.bill.write`: label “Write to your officials”, line “A letter or call script for your officials, or a letter to the editor, drafted for you. Free.” Source: `/act`’s description.
  - Neither line names the account. On the first screen “Free with an account” read as “we want your email” to four of five panel readers (`~/agents/manager/inbox/filed/voyager-bill-page-next-step-2026-12-21.md`, Reader panel). The sign-up step’s context card names it instead.
  - `messaging.bill.ask-delivery`: on a bill page the ask card says “Once enough people in your district co-sign, Amendment delivers this to everyone running for your seat. After the election, it goes to the winner.” The ask page’s line (“to the candidates for that seat, or to the winner once the race is decided”) confused three of five readers, who expected their sitting official.
  - The follow verb is Follow everywhere the button appears. Tracking… and Tracking become Following… and Following.
  - The signed-out sign-up step carries “Follow {bill}” over `messaging.bill.follow`’s line.
- **blocks:** the same handoff

### Is a page hero's eyebrow a section divider?
- **kind:** two readings
- **found:** voyager `/`, `/data`, `/organizations` and `/pricing`, conforming to v2026.12.23 (branch `design-v2026-12-23`). `color.eyebrow-ink-is-one-site` licenses `--ink-eyebrow` on “the section-divider eyebrow on a marketing page”, but `preview/marketing-prose.html` puts `eyebrow-section` on the hero's eyebrow (`messaging.home.eyebrow`) as well as on the second section's. Under one reading the hero opens the page's first section and takes the ink. Under the other it is the page's title block and keeps `--text-secondary`. Voyager holds every hero eyebrow at `--text-secondary` until this is decided. `components/organizations/OrganizationsSections.tsx` still carries a comment that the hero eyebrow stays neutral because the aurora under it was too light for green ink, which no longer applies.
- **evidence:** computed styles on voyager `next dev`, both schemes, 390 and 1440. Hero eyebrows render at `--text-secondary`. Every section-divider eyebrow matches the specimen's `--ink-eyebrow`, light and dark. The specimen's hero eyebrow is `--ink-eyebrow` at both widths.
- **proposes:** render the hero eyebrow both ways on `/` and `/data`, in both schemes at 390 and 1440. Then either name the hero eyebrow in `eyebrow-ink-is-one-site`'s one site, or drop `eyebrow-section` from the specimen's hero.
- **blocks:** nothing. Voyager ships the section dividers now.

### An eyebrow over a sub-block inside a section
- **kind:** spec silent
- **found:** voyager `/organizations`, “Why it grows”: under a `--border-subtle` hairline inside the section, an eyebrow, “Already running”, opens an h3 block (`role-display-minor`) about Resistbot. It isn't in a panel or a card, so the panel-and-card carve-out doesn't cover it, and it doesn't open a page section either. Voyager leaves it at `--text-secondary`. (The `/data` column eyebrow “What we hold” is the same question for a column, already queued as “A second caps eyebrow inside a section”.)
- **evidence:** computed style on voyager `next dev`: `--text-secondary` in both schemes, 390 and 1440, below the section's own `--ink-eyebrow` eyebrow.
- **proposes:** an eyebrow that opens a block below the section's heading level is not a section divider and keeps `--text-secondary`, or it takes `--ink-eyebrow` as a divider within the section. Render both.
- **blocks:** nothing.

### Is the hero eyebrow a section divider
- **kind:** unowned default (design-reviewer, v2026.12.23)
- **found:** `color.eyebrow-ink-is-one-site` names “the section-divider eyebrow on a marketing page”. `preview/marketing-prose.html` gives `--ink-eyebrow` to the eyebrow over `role-display-hero` (`messaging.home.eyebrow`) as well. The spec doesn’t say whether the hero’s eyebrow counts.
- **evidence:** `preview/marketing-prose.html`, both schemes, 390 and 1440. The specimen chose.
- **proposes:** render the hero eyebrow in `--ink-eyebrow` and in `--text-secondary`, under ratified section eyebrows, both schemes, 390 and 1440. Then rule.
- **blocks:** nothing; voyager can add `eyebrow-section` to section dividers first.

### `--ink-eyebrow` under prefers-contrast: more
- **kind:** unowned default (design-reviewer, v2026.12.23)
- **found:** the `prefers-contrast: more` block in `colors_and_type.css` raises `--text-secondary` and leaves `--ink-eyebrow` alone. The ruling’s argument, that the eyebrow clears the band by more than `--text-secondary` does, may reverse for a reader who asked for more contrast.
- **evidence:** not yet measured.
- **proposes:** measure `--ink-eyebrow` against the raised `--text-secondary` on the same bare-band pixels, both schemes, under emulated `prefers-contrast: more`. Then either the eyebrow takes a stronger value there or it falls back to `--text-secondary`.
- **blocks:** nothing.

### The gap between `role-body-prose` paragraphs
- **kind:** unowned default (design-reviewer, v2026.12.23)
- **found:** `typography.roles.body-prose` gives leading and measure but no paragraph gap, and no gap from the lead to the first paragraph. The specimen uses `1em` and `--space-6`, so every consumer will choose its own.
- **evidence:** `preview/marketing-prose.html`.
- **proposes:** render `1em` against a `--space-*` step between paragraphs, and the lead-to-prose gap, at 390 and 1440. Write the winner into the role.
- **blocks:** nothing.

### A section heading's measure on a marketing canvas
- **kind:** unowned default (design-reviewer, v2026.12.23)
- **found:** at 1440 a `role-display-section` sets as one line across the whole `--container-wide` box, while the lead and prose under it stop at `measure.lead`. Neither display rung carries a measure. Related: “A section heading in a narrow column”.
- **evidence:** `preview/marketing-prose.html`, 1440, both schemes. At 390 the container binds first.
- **proposes:** render the heading uncapped and capped near the hero's wrap width, against the lead's left-aligned column, at 1440. Then rule.
- **blocks:** nothing.

### The failure segment of a ribbon on lamp-lit paper
- **kind:** two readings
- **found:** `progress-ribbon.on-paper` says a ribbon on paper takes the light fills in both schemes, and `fill-failure` is `--color-danger`. `color.lamp-lit-paper-inks` darkens `--color-danger` under `[data-paper]` in dark, so a failure segment there would take the darker value while the other segments keep their light ones.
- **evidence:** no ribbon sits on paper today. Voyager's ribbons sit on the aurora or on a material, and no specimen draws one on paper. Against dark paper the darker value measures 5.26:1 on cream and 5.07:1 on parchment; the daylight value measured 3.20:1 and 3.08:1.
- **proposes:** let the failure segment follow the paper value and say so in `on-paper`, or strike the paper case from the ribbon until a surface needs it.
- **blocks:** nothing.

### Ink-break against 4.5:1 on lamp-lit paper
- **kind:** spec ahead (production's `RubberStamp` draws no texture)
- **found:** `rubber-stamp-status.ink-break` allows alpha noise up to 15%. On lamp-lit paper that takes all three status inks under 4.5:1 (`color.lamp-lit-paper-inks`).
- **evidence:** on base `--paper-cream`, dark: at a uniform 85% alpha, green 4.18:1, amber 4.06:1, red 4.18:1. With the filters `preview/rubber-stamp.html` carried at 303e538, median 3.88 to 4.01:1 at 2x and 3x. To hold 4.5:1 on both papers, alpha stays above about 93%.
- **evidence (daylight, and slate):** at 85% alpha, daylight green falls to 3.81:1 on cream and 3.73:1 on parchment; the other three daylight inks hold. On lamp-lit paper, procedural slate (`--color-primary-light`) is 5.13:1 on cream and 4.94:1 on parchment when solid, and 3.91:1 and 3.81:1 at 85%. The specimen now draws the limit on its daylight sheet only.
- **proposes:** decide between a lower ink-break limit on lamp-lit paper, texture on the ring only, or no texture, which matches production. Render all three at the stamp's slot and on base paper. Darker inks are a poor fourth option: the hues already sit closer together than on daylight paper.
- **blocks:** nothing until a texture ships.

### Hue alone between the vetoed and failed stamps
- **kind:** spec silent
- **found:** design review of `preview/paper-dark-inks.html` after `color.lamp-lit-paper-inks`. `rubber-stamp-status.colors` separates vetoed (`--color-warning`) from failed (`--color-danger`) by hue, and nothing says the word must stay. The word separates them everywhere today, so nothing fails.
- **evidence:** OKLab distance between the two inks under `[data-paper]`, simulated full deuteranopia: 0.014 in the dark room, 0.038 in daylight. With ordinary colour vision: 0.061 and 0.089. In the simulation the lamp-lit pair reads as one colour.
- **proposes:** in `rubber-stamp-status`: “Hue alone never separates vetoed from failed. The stamp’s word carries the status; a dot, a bar or any other mark that drops the word needs a second difference, such as a shape or a label.”
- **blocks:** nothing.

### Paper under prefers-contrast: more
- **kind:** unowned default
- **found:** the `prefers-contrast: more` block raises `--text-secondary` on `:root` and `.dark`, but `[data-paper]` redeclares it, so paper keeps its ordinary secondary ink in both schemes. Read from the stylesheet, not rendered.
- **evidence:** `colors_and_type.css`, the `[data-paper]` scopes and the `prefers-contrast: more` block; `a11y.highContrast`. Related: “`--ink-eyebrow` under prefers-contrast: more”.
- **proposes:** decide whether the preference reaches paper, then render both schemes with it on.
- **blocks:** nothing.

### `role-metadata` declares no line-height
- **kind:** unowned default
- **found:** a wrapped `role-metadata` line at 390 inherits its leading, and its two lines nearly touch. `role-metadata-sans` declares its own.
- **evidence:** `preview/paper-dark-inks.html?cell=bill&q=stamp`, 390, the bill designation. `role-ceremonial` has the same gap on the Receipt caption; the open place-of-issue entry covers which role that line takes.
- **proposes:** a line-height for `role-metadata`, and for `role-ceremonial` if it stays at that size.
- **blocks:** nothing.

## Needs a person — cannot close from inside the toolchain

Not a ratification queue. These do not resolve by deciding; they resolve by
someone doing something an agent should not do unprompted. Listed separately so
they stop reading as actionable to the next session that opens this file.

*(the Chromatic review item closed 2026-08-28 — the account is retired and no baselines were ever accepted; see the Open queue)*

---

## Recently ratified

- v2026.12.24: `color.lamp-lit-paper-inks`. On paper in dark, `--text-secondary`, `--ink-success`, `--color-warning` and `--color-danger` take darker values. Daylight paper is unchanged.
- v2026.12.19: MESSAGING.md catches up with the shipped home: `messaging.lede`, `tagline` (“Cite the law. See who lobbied on it.”), `boilerplate.short`/`reference`/`long`, `meta-description`, `individuals`, new `profile` and `bio.social`; the data sentence in Words. Homepage audience-order items closed as shipped.
- v2026.12.15.4: `one-scheme-per-page`. No inverted section; a full-bleed band sets a group apart. Closed as settled: a table on a marketing page takes `components.table`'s card, as live `/data` already ships.
- v2026.12.15.3: `navbar.marketing-pages-take-the-public-header`. No marketing header or menu; page links live in the footer.
- v2026.12.15.2: `serif-belongs-to-the-canvas`. A full-bleed band with no inset ring is canvas; its heads are serif.
- v2026.12.15.1: `typography.roles.display-section.wrap`. Section headings take `text-wrap: balance`, as the hero does.
- v2026.12.15: `spacing.rhythm.section-y-is-one-gap`. Section-y is 64 / 96 (md) / 128 (lg), one gap between sections, never doubled. Adds `--space-24`.
- v2026.12.14.4: `spacing.measure.placement`. From `sm` a measured block centres or pairs; hero, intros and close are one centred column; no wider centred measure.
- v2026.12.14.3: `typography.roles.body-lead.use`. The lede under any canvas heading is role-body-lead; a lede inside a container is role-body.
- v2026.12.14.2: `the-aurora-is-the-page-ground`. The aurora is one fixed viewport layer behind the whole page; cards off the hero take `material-regular`. Closes the dark-material entry.
- v2026.12.14.1: write-ups of decided entries: `profilesSocialVideo`; a secondary beside a CTA takes 48; a depicted third-party UI takes that party's values; `messaging.home.eyebrow` and `messaging.home.joined`. Closed as settled: law stamp vocabulary, hosted vote bars, depicted chat frame, sample-question chips. Routed to voyager: the momentum badge's caps, the hero secondary act. 19 entries parked.
- v2026.12.14: interface versus explanation. `registers.explanation-is-outside-the-table` replaces the marketing entry; explanation motion is free in kind within four bounds; the bill marquee drifts, the /data carousel advances only on a click, and explainer loops keep their own values.
- v2026.12.12.1: `role-body-lead` carries `measure.lead` (34rem) and `text-wrap: pretty`; a callout under the lead is the lead in `--text-primary`.
- v2026.12.12: `messaging.lede` names most state codes (MESSAGING.md Headline).
- v2026.12.10.10: a glyph takes its line's ink; a rank badge's trend glyph is `--text-secondary`.
- v2026.12.10.9: a row of one dot per co-signer is a meter: `--color-momentum-soft`, exempt from 3:1, with the count printed beside it.
- v2026.12.10.8: the `--ink-success` glass carve-out extends to `material-thin` or thicker (light binds at 4.74:1).
- v2026.12.10.7: `messaging.boilerplate.short`, the footer cut, leads with the record and carries no ballot line (MESSAGING.md Boilerplate).
- v2026.12.10.6: display rungs are fluid, one clamp each; `role-display-section` scales (28px to 40px) only under `data-register="marketing"`, fixed 24px in the product.
- v2026.12.10.5: `role-body-lead` takes `--sans-light` (`typography.body-lead`). Its sm step, a callout variant and its measure are still open.
- v2026.12.10.4: every marketing eyebrow takes `--text-secondary` (`registers.explanation-is-outside-the-table`). Voyager turns off `EYEBROW_IN_SUCCESS_INK`.
- v2026.12.10.3: momentum ink counts people; counts of events, groups or places take `--text-primary` (`registers.live.palette-rule`). Green section eyebrows on marketing were already licensed.
- v2026.12.10.2: no green ink on a rate or a promise, even on marketing (`registers.explanation-is-outside-the-table`); earn lines take `--text-primary` semibold. The reach glyph takes its line’s ink and goes green only where reach has landed.
- v2026.12.10.1: a candidate’s answer is not a green site; the on-the-record line has no leading dot (`registers.live.palette-rule`).
- v2026.12.10: `--ink-success` on `material-regular` or thicker needs no plate in the aurora band (`color.green-ink-is-one-token`); light is the binding scheme. Entry points now state the exception.

Moved out of this file on ratification; listed here for one cycle so the code side can see what landed.

- **2026-12-09 (v2026.12.09)** — homepage order is `legal-data` first, with no `organizations` pitch until the org page relaunches; `messaging.headline` is “Current, cited U.S. law and who lobbied on it.” (`MESSAGING.md` Audiences, Headline).
- **2026-12-09 (v2026.12.09)** — the reward unit is “reach”, glyph `BroadcastIcon` (`MESSAGING.md` Words); `messaging.plan-upgrade`.
- **2026-12-09 (v2026.12.09)** — a card never holds a card (`components.card.never-holds-a-card`); a subscriber's upgrade holds the plate (`fill-rule-one-per-surface`); an apparatus page's title is `role-display-section`; `components.section-rail`.
- **2026-11-09 (v2026.11.09.2)** — the site’s standalone description is `messaging.meta-description`; the boilerplate is unchanged.
- **2026-11-09 (v2026.11.09)** — the spec binds every surface that renders Amendment, the deepspace MCP App widgets included; a depiction draws to the spec (Governance, “Scope”).
- **2026-11-09 (v2026.11.09)** — a stamp's word and register come from one map per record kind (`rubber-stamp-status.vocabulary`); ribbon markers are the shipped step labels (`progress-ribbon.steps`).
- **2026-11-05 (v2026.11.05)** — the logo is the voting button then the wordmark; the button may stand alone, the wordmark never; the caret lockup is a concept (`the-logo-is-the-button-and-the-wordmark`).
- **2026-11-05 (v2026.11.05.2)** — an unread count is a filled `--text-primary` disc with a `--canvas` numeral (`components.badge-unread`).
- **2026-11-05 (v2026.11.05)** — a pill or chip is a filter control only; a trailing designation is bare text (`components.chip.filter-controls-only`).
- **2026-11-05 (v2026.11.05)** — beside per-card Co-sign plates, a Share or recruit act is `button-secondary` (`color.action.fill-rule-one-per-surface`).
- **2026-11-05 (v2026.11.05)** — the dark selected segment holds on a card (`components.segmented-control.selected-dark`).
- **2026-11-05 (v2026.11.05)** — `MESSAGING.md` is ratified; it shares `spec-version` and `/ratify` is its one writer.
