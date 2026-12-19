# Amendment message architecture

**Status: ratified at v2026.11.05, decided by Jason 2026-11-05; Audiences and Headline revised at v2026.12.09; the footer boilerplate decided at v2026.12.10.7; the lede revised at v2026.12.12; the home eyebrow and joined section decided at v2026.12.14.1; the lede, tagline, boilerplate, meta description, profiles and the individuals callout decided at v2026.12.19.** Each section shows what was **in use** (with its source), where sources **conflicted**, and the **decision**. Lines marked *draft to test* are approved for use until buyer evidence confirms or replaces them. Tactical sections with no decision line (dinner-party, elevator pitch, boilerplate, backgrounder) are drafts derived from the decided strategy. The file versions with `DESIGN.md`’s `spec-version`, and `/ratify` is its one writer.

Strategic sections decide; tactical sections derive from them.

## How this file is used

- **Briefs and code cite the entry, never the words.** A wireframer brief or a voyager page names `messaging.headline` or `messaging.value.organizations`; it does not retype the copy. Retyped copy is an uncontrolled copy of the system, the same failure as a hex in prose.
- **Numbers are never baked here.** A count (co-signs, races, letters, bills) names its live source and goes stale in any static copy. Copy that needs one reads it at render time or carries its date.
- **Prices are not messaging.** The fundraiser agent owns prices. Copy here names *what* is free or paid, never an amount.
- **Not for external use** except the Tactical sections.

---

# Strategic

## Audiences

| Key | Who | Their alternative today | Priority |
|---|---|---|---|
| `organizations` | Advocacy groups and creators who publish asks and bring members | Their own email list, a petition tool, a bought SMS list | 2027 bet |
| `legal-data` | AI, compliance and policy research teams that need current, cited law (over MCP or the API), plus individual researchers on a Pro seat | A lawyer, a lobbying-shop tool sold by demo, scraping state sites | 2027 bet |
| `campaigns` | Candidates and their staff who want to reach constituents | Cold SMS to a bought list, which can’t be replied to | Payer |
| `constituents` | Voters who want something from the people on their ballot | Writing alone, a petition nobody reads, nothing | Volume; the network’s supply |

- **In use:** the homepage speaks only to `constituents`. The Product Hunt launch led with constituents, with research second. Sales context (April) spoke only to professional researchers.
- **Conflict:** the 2027 bets (Jason, 2026-11-02) put `organizations` and `legal-data` first, and fold constituent, lawyer and analyst readers into one line. No public surface does that yet.
- **Decided (Jason, 2026-11-05):** the four keys as listed; a Pro-seat researcher is part of `legal-data`. Homepage order follows the 2027 bets (see Headline).
- **Decided (Jason, 2026-11-23):** homepage order is `legal-data` first, `organizations` second, `constituents` one line. Organizations need hand-holding before they close; data buyers can buy today. Policy research teams are part of `legal-data`. Investment research holds a reserved slot, with no copy, until a live demo runs company → bills → stage → U.S. Code/C.F.R.
- **Decided (Jason, 2026-12-09):** until the organizations page is rebuilt, the homepage carries no `organizations` pitch; `organizations` keeps `/organizations` and the footer link. The 2027 bet stands; only the homepage changes.

## Value propositions

Value is benefit less cost. One row per audience; the cost is what they give up, not only money.

| Audience | Benefit | Cost | Draft value proposition |
|---|---|---|---|
| `organizations` | Members counted in the districts where they live, credit that stays with the org, and earnings from the asks they publish | Moving their supporters to a new place | “Your members, counted where they vote, with the credit and the earnings staying yours.” |
| `legal-data` | Current statutes, regulations and bills from every U.S. legislature, cited to the source, joined to who lobbies on them | A metered integration instead of a demo-sold seat | “Current, cited U.S. law your agent can call, with the money behind it attached.” |
| `campaigns` | Constituents who chose the issue and said yes to hearing from you, in a channel they can answer | Paying per person reached instead of per message blasted | “Talk to the voters in your district who asked to hear from you, and hear back.” |
| `constituents` | One demand, signed by neighbors, that every campaign in the race receives, then their votes on the same record | A co-sign and a shared link | “When enough of your neighbors ask, every campaign in the race hears it.” (live homepage) |

- **Proof points (reasons to believe), each with its owner:**
  - Resistbot’s record, attributed as Resistbot’s, never Amendment’s: letters delivered since 2017 (`lifetime-deliveries-latest.json`), and turnout lift in randomized trials (Mann & Minkoff; the fundraiser memo holds the cited figures).
  - Amendment’s live counters: co-signs and races reached (homepage).
  - Coverage: every legislature plus statutes and regulations (Deepspace `get_coverage`).
- **Decided (Jason, 2026-11-05):** all four rows are drafts to test. None has been in front of a buyer; the growth agent’s audience one-pagers confirm or replace them.

## Positioning

Dunford order: start from the alternative, not the category. The category is earned last.

| Field | Draft |
|---|---|
| **Competitive alternatives** | The spam cannon: bought lists, cold texts, one-way channels. For research: lobbying-shop tools priced and sold by demo. |
| **What only we have** | Permission (people chose the issue and said yes), districts counted by where people live, and the law, bills and votes on one record. |
| **Value that creates** | A campaign gets a demand signed by the voters it must win, and a channel they answer. A voter gets heard before the election, not after. An agent gets law it can cite. |
| **Who cares most** | Organizations with members, and teams building on legal data (see Audiences). |
| **Market category** | “A nonpartisan, permissioned civic network.” |

- **In use:** “permissioned civic network” (Product Hunt maker answers and fundraiser decks, October). “AI legal research for policy professionals” (the old Product Hunt description, sales context). The homepage names no category.
- **Conflict:** these are two different companies. The network framing carries the consumer loop and the org model; the research framing carries `legal-data`. The draft keeps one category and makes legal data the record the network runs on, not a second product.
- **Positioning statement (draft):** “For organizations and the people they move, Amendment is a nonpartisan, permissioned civic network. Unlike cold outreach to bought lists, everyone here chose the issue and said yes to the conversation, and every ask, answer and vote lands on one public record.”
- **Decided (Jason, 2026-11-05):** one category, “a nonpartisan, permissioned civic network.” `legal-data` sits inside it: the law, bills and votes are the record the network runs on, and the MCP sells that record joined to the money. It gets its own value proposition and its own page under the same category, never a second category. **Revisit** if legal-data traction outruns the network’s.

## Vision

What the world looks like in ten years if this works.

- **In use (Jason, 2026-10-23, fundraiser):** people come for utility (asks, letters, legal research); that is where constituents and engaged voters are; candidates pay for introductions on our terms, like InMail; a permissioned network where everyone gets value; cold spam stops working.
- **Draft:** “Every person who wants something from their government can ask for it with their neighbors, and every candidate who wants their vote has to answer on the record.”
- **Alternates:**
  - “Campaigns ask permission before they reach a voter, and voters can answer.”
  - “The record of what was asked, promised and voted is public and kept by the people who asked.”
- **Decided (Jason, 2026-11-05):** the draft. Asking, the network and the record in one sentence; the homepage hero compresses it.

## Come for, stay for

Apparent value vs. value found later.

| Audience | Come for | Stay for |
|---|---|---|
| `constituents` | Reaching their officials and candidates (the Resistbot habit) | The record: what was promised, then how they voted |
| `organizations` | A free page and asks their members co-sign | District counts, the reach share and earnings |
| `legal-data` | One question answered with a citation | The graph: law joined to bills, votes and lobbying money |
| `campaigns` | A free claim and answering the people who asked | Reach to the constituents who said yes |

- **In use:** “Constituents come for the tools” (Network Round deck, slide 03).
- **Decided (Jason, 2026-11-05):** all four rows, as drafts to test.

---

# Tactical

Derived from the strategic layer. External copy.

## Mission

Internal, unifies the team: what we do, for whom, how, and the value.

- **Decided (Jason, 2026-11-05):** “Help people amend their government: ask together, get answers on the record, and make the law better.”
- The name is the verb. To amend is to make better (Latin *emendare*, to correct), which carries the positive intent without taking a side: say “better,” “amend,” “fix,” never “progress,” which reads as partisan.
- The public benefit charter planned at the T1 close takes this sentence as its mission clause, so the two never drift apart.

## Tagline

- **In use:** “Put your demand on the record. See who answers.” (`voyager/lib/site-config.ts`, the brand title and the Product Hunt tagline).
- **Decided for now (Jason, 2026-11-05):** “Ask together. Amend the law.” The name as a verb, matching the mission; “the law” reaches `legal-data`. An invitation, not an outcome claim.
- **Held:** “From your ask to the amendment.” It promises the record follows an ask to a law. Today an ask can name a bill (`bill_id`) and the bill page links back, but no outcome is tracked. Revisit when it is.
- **Superseded 2026-12-19** (was decided 2026-11-05): “Ask together. Amend the law.” as the tagline. It now heads the individuals callout (`messaging.individuals.title`, Headline).
- **Decided (Jason, 2026-12-19):** `messaging.tagline`: “Cite the law. See who lobbied on it.” It follows the record-led headline, and serves the brand title and third-party profiles. The home page’s `<title>` is `messaging.headline`.

## Headline

- **In use:** “When enough of your neighbors ask, every campaign in the race hears it.” Lede: “Co-sign what you want from the people on your ballot.” (`voyager/components/home/HomePushSections.tsx`)
- **Conflict:** the homepage brief direction (2027 bets) gives organizations and legal-data teams the prominent slots; this headline gives them none.
- **Superseded 2026-11-23** (was decided 2026-11-05): “What you asked for, what they promised, how they voted. One record.”
- **Decided (Jason, 2026-11-23), replacing the 2026-11-05 headline and order:** `messaging.headline`: “Current, cited U.S. law and who lobbied on it.” `messaging.lede`: “The U.S. Code, the C.F.R. and every bill in Congress. Each section traces to the bill that changed it, the roll calls that passed it and the companies that lobbied on it. Inside Claude or your product, through the MCP or the API.” The homepage’s primary act is connecting the MCP; Data & API pricing is the secondary. Constituents keep one line and mostly arrive through ask pages and the bot (`messaging.value.constituents`).
- **Decided (Jason, 2026-12-09):** the homepage leads with `legal-data` plus the free follow-a-bill path, with no `organizations` pitch until the organizations page relaunches (see Audiences).
- **Decided (Jason, 2026-12-10):** `messaging.lede` names state codes: “The U.S. Code, the C.F.R., most state codes and every bill in Congress. Each federal section traces to the bill that changed it, the roll calls that passed it and the companies that lobbied on it. Inside Claude or your product, through the MCP or the API.” Prod holds parsed state codes for every state but Tennessee, some partial; drop “most” when they are complete. The traces sentence says federal because lobbying data is federal LDA.
- **Decided (Jason, 2026-12-11):** `messaging.home.eyebrow`, the hero eyebrow above `messaging.headline`: “Legal data with the money attached”. The homepage doesn’t name the category; the category (Positioning) is unchanged.
- **Decided (Jason, 2026-12-11):** `messaging.home.joined`, the section that shows the join under the hero. Eyebrow: “The record, joined”. Heading: “Every bill, tied to the law it changed and the money behind it.” Lede: “Statutes, bills and lobbying filings are public, but they’re kept in separate places. We join them, so one bill shows every section of code it amended and every company that lobbied on it.” The section draws two layers, law and lobbying money, and names no third.
- **Decided (Jason, 2026-12-19):** `messaging.lede` names state bills, as voyager ships it: “The U.S. Code, the C.F.R., most state codes and the bills in Congress and all 50 states. Each federal section traces to the bill that changed it, the roll calls that passed it and the companies that lobbied on it. Inside Claude or your product, through the MCP or the API.”
- **Decided (Jason, 2026-12-19):** `messaging.individuals`, the low-priority callout for a reader here for their own district, below the legal-data offer. Title: “Ask together. Amend the law.” Body: “Here for your own district? See what your neighbors are asking, co-sign what you agree with, and hear when the bill or official you follow moves.” Link: “Follow a bill or an official, free.” It is the home page’s one free path.
- **Decided (Jason, 2026-12-19):** the home page names no category; the category stays in Positioning. The hero carries no co-sign row and no creator attribution. `messaging.dataset.district-demand` and a demand stop in the hero map wait for the organizations page to relaunch.

## Benefits

Secondary lines under the headline. Live homepage section heads, as shipped:

- “Campaigns text you every day. There’s no way to text back.”
- “This is already happening.”
- “How one ask moves.”
- “A district is a few neighbors away.”
- “A promise has a bill number.”

These are all `constituents`; under the record-led hero they fold into the constituent line and the ask pages.

**Approved as drafts to test (Jason, 2026-11-05).** The two large slots under the hero, never yet in front of a buyer. The growth agent’s audience one-pagers confirm or replace them.

- `messaging.benefit.organizations`: “Your members, counted where they vote, with the credit and the earnings staying yours.”
- `messaging.benefit.legal-data`: “Current, cited U.S. law your agent can call, with the money behind it attached.”

## Dinner-party statement

Spoken, to someone with no context.

- **Draft:** “Campaigns can text you but you can’t text back. Amendment lets you and your neighbors send one ask to everyone running in your race, and then shows how they vote.”
- **Alternate:** “It’s a place where voters ask candidates for things together, and the answers and votes stay on the record.”

## Elevator pitch

For investors, 30 seconds.

| Field | In use (fundraiser, October) |
|---|---|
| **Who pays** | Campaigns (reach), members (dues), Pro seats, API users |
| **Why** | Permissioned constituents are worth more than a bought list that can’t reply |
| **How much** | Owned by the fundraiser agent; not stated here |
| **For what** | Introductions to constituents who said yes; the record; cited law |

- **Draft:** “People already come to us to reach their officials: Resistbot has delivered tens of millions of letters. Amendment turns that into a permissioned network. Voters co-sign asks by district, organizations bring their members and earn, and campaigns pay to reach the people who said yes, like InMail instead of spam. The same record serves AI teams that need cited law.”

## Boilerplate

One paragraph. Company name, verb, what it does, why it matters.

- **In use (Product Hunt, October):** “Amendment is a nonpartisan, permissioned civic network. People choose the issues they follow. Candidates and groups ask permission to reach them, and a yes opens a two-way conversation. Amendment neither gives away nor sells its data.”
- **Superseded 2026-12-19:** the long draft that opened “Amendment is a nonpartisan, permissioned civic network.” and carried the ballot line.
- **Decided (Jason, 2026-12-19):** `messaging.boilerplate.long`, for llms.txt, press and profile overviews: “Amendment is legal data with the money attached. It holds the U.S. Code, the C.F.R., most state codes and the bills in Congress and all 50 states, and traces each federal section to the bill that changed it, the roll calls that passed it and the companies that lobbied on it. Teams read it on the web, inside Claude through our MCP, or in their own product through our API. Anyone can also petition their government here, alongside neighbors who want the same thing. No one’s name or contact information is sold or shared without their consent. Amendment is built by The Governance Company.”
- **The name:** the backgrounder carries the First Amendment hook; quote its text from the record (`/us/const/amend/I`), never from memory.
- **Superseded 2026-12-15** (was decided 2026-12-10): the footer cut that opened “Amendment is a nonpartisan record of U.S. law.”
- **Decided (Jason, 2026-12-15, written 2026-12-19):** `messaging.boilerplate.short`, the footer cut: “Amendment traces every section of the U.S. Code and the C.F.R. to the bill that changed it, the roll calls that passed it and the companies that lobbied on it. Read it on the web, inside Claude or in your own product through our API. Its name is the right it builds on: anyone can petition their government here, alongside neighbors who want the same thing.” The petition sentence nods to asks without an org pitch and names no recipient, so it holds when asks switch from officials-elect to sitting officials on January 1, 2027.
- `messaging.boilerplate.reference`, the footer cut on the data, pricing, company and law pages: `boilerplate.short` without its petition sentence.
- **Unmeasured:** “every section … traces to the bill that changed it” has not been checked against the record, and a C.F.R. section changes by agency rule, not by bill. Narrow the sentence if a count shows sections with no traced bill.

## Meta description

The site's description when it stands alone: the search snippet for any page without its own, the web app manifest, and the Organization and WebSite structured data. A searcher reads it with no other context, so it says what a visitor does here.

- **In use:** the boilerplate's first sentence, which names the category but not what the site does or why to visit.
- **Superseded 2026-12-15** (was decided 2026-11-09): “Ask for what you want with your neighbors, see what candidates promise and how they vote, and search current U.S. law and bills. One nonpartisan record.” It led with asks and candidates, not the record the home page sells.
- **Decided (Jason, 2026-12-15, written 2026-12-19):** `messaging.meta-description`: “The U.S. Code, the C.F.R., most state codes and every bill in Congress, each federal section traced to the bill that changed it and who lobbied on it.” (150 characters.)
- Search engines show about 150–160 characters. A revision is recounted against that limit before it ships.

## Profiles

Copy for pages Amendment doesn’t host: LinkedIn, Crunchbase, the ChatGPT Business Hub, and the social networks. Each field cites one decided entry, so no profile is written by hand.

- **Decided (Jason, 2026-12-19):** `messaging.profile.tagline` (fields capped at 120 characters): “Current, cited U.S. law and who lobbied on it, for you or your agent.” (69). It names no AI host. `messaging.profile.overview` is `messaging.boilerplate.long`.
- **Decided (Jason, 2026-12-19):** `messaging.bio.social`, the bio on X (@amendmentapp), Bluesky and Threads: “Current, cited U.S. law and who lobbied on it. Every bill, tied to the law it changed and the money behind it. Nonpartisan.” (123 of X’s 160). It joins `messaging.headline` and the `messaging.home.joined` heading. The website field is amendment.app.

## Plan labels

- **Decided (Jason, 2026-11-11):** `messaging.plan-upgrade`: “Subscribe to {plan}” on `/pricing`, where the reader holds no plan yet; “Upgrade to {plan}” in Settings, where they already hold one.

## Press backgrounder

The company story. Public-safe facts only.

- Jason built tools for voters at Votizen (letters paired with vote pledges), then founded Resistbot in 2017 to turn a text into a letter to your officials.
- What Resistbot taught: a letter to a sitting official arrives after the election that put them there. The leverage is before anyone wins.
- Amendment, built since June 2024, points the other way: a district agrees on one ask first, which makes each ask slower to start and harder to wave away.
- Why the name: co-signing an ask with your neighbors is what the First Amendment protects, to “assemble, and to petition the Government for a redress of grievances,” built as software. And to amend is to make the law better without tearing it down.
- Four founders. The Governance Company.
- **Decide:** whether Brigade and Crowdpac belong in the public story (the investor panel flagged “every step has worked” over them).

---

# Words

What we say, and what we don’t. Copy rules that are not visual and so have no home in `DESIGN.md`.

| Say | Don’t say | Why |
|---|---|---|
| ask, co-sign, co-signer | petition, signature | An ask goes to named recipients and is delivered; a petition is a count. Exception: quoting the First Amendment’s own text |
| better, amend, fix | progress, progressive change | “Progress” reads as partisan; the name already means “make better” |
| threshold reached; the next stage opens | done, finished, complete, “the crowd is in” | A threshold opens the push; it never ends it |
| permission, said yes | opt-in list, audience, leads | Permission is the product |
| the record | our database, our data | The record is public and belongs to the people on it |
| “No one’s name or contact information is sold or shared without their consent.” | never sells its members’ data | Preferred wherever copy speaks to data use, and may be reworded to fit. It covers names and contact details, not only a sale, and the record-led site has no members |
| nonpartisan | bipartisan, neutral | Open to any campaign under the acceptance policy; not a claim of balance |
| Resistbot’s record (attributed) | Amendment’s letters | Resistbot’s numbers are Resistbot’s |
| reach (“You earned 50 reach”, “Spend reach to put this ask in front of more people”) | coins, credits, tokens, stamps, points; votes, voice, weight, clout, influence | The one reward unit: acting is free, so the unit names what it buys, and a power word on a public record reads as a co-sign that counts more when you pay. Campaigns’ prepaid reach is reach too. “Credit” in the attribution sense stays (decided by Jason, 2026-11-21) |

Never on a public surface: the invite-only advisor pilot by name or link, and any third-party platform dispute.

---

## Open questions, in order

1. ~~Positioning~~ decided 2026-11-05: one category, `legal-data` inside it.
2. ~~Audience order~~ decided 2026-11-23: `legal-data` first, `organizations` second; from 2026-12-09 no `organizations` pitch on the homepage until its page relaunches.
3. ~~Vision and mission~~ decided 2026-11-05.
4. ~~Tagline and headline~~ decided 2026-11-05 (tagline for now).
5. ~~Benefits~~ for `organizations` and `legal-data` approved as drafts to test, 2026-11-05.
6. ~~Value propositions and Come for / Stay for~~ confirmed as drafts to test, 2026-11-05.
7. ~~Governance~~ decided 2026-11-05: shares `spec-version`; `/ratify` is the one writer.
8. Still open: whether Brigade and Crowdpac belong in the public story (Press backgrounder).
