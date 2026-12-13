# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and hiring managers evaluating candidates for senior Android, lead
Android, staff/principal Android, and mobile engineering leadership roles. They arrive from
LinkedIn, a referral, or a CV link, skim on desktop and phone, and leave in under two minutes
with a verdict on depth and leadership scope.

Secondary: engineers and the open-source community who follow the MCP/developer-tooling work
and Android craft writing.

## Product Purpose

A personal engineering-leadership profile for Agi Maulana. It exists to convert a link into a
conversation: an interview, a referral, or a direct outreach. Success is inbound contact about
senior/lead/staff Android or mobile leadership roles, and secondarily earned credibility with
engineers who read the writing and use the tooling.

## Positioning

An Android engineer who grew into mobile engineering leadership without leaving the technical
roots: he led a 100% Kotlin + Jetpack Compose rewrite of a flagship health-tech app in 7 months
to 99.8% crash-free, then built the organization around it, and still ships developer tooling
(MCP servers) in the open. Depth and organizational scope are demonstrated together, not traded
off against each other.

## Operating Context

- Static site on GitHub Pages, served from `agimaulana.github.io`; no server runtime.
- Blog is a mirror of posts published on Medium, read through the Medium RSS feed at build or
  client time; there is no in-repo CMS.
- Contact happens through email (`agimaulana.dex@gmail.com`), LinkedIn, and GitHub. No forms,
  accounts, or newsletter.
- Built with Astro 5 (static output), React islands, Tailwind, and MDX.
- Screens: home (profile narrative, impact metrics, case study, projects), about (full CV-style
  record), blog index.
- Theme: dark and light, dark by default respecting `prefers-color-scheme`, choice persisted
  locally.

## Capabilities and Constraints

- Content-only surfaces: no authentication, database, payments, or user data collection.
- Confirmed public facts that copy may reuse: 99.8% crash-free after the Android rewrite;
  40–60% faster release cycles via CI/CD and trunk-based development; a mobile engineering
  organization spanning Android and iOS; 7 months from rewrite kickoff to production cutover;
  1.5M potential users reached via the Huawei AppGallery integration; 100% unit test coverage at
  delivery; 10% → 100% staged rollout with halt-on-regression.
- Interview-only fact, never published: the mobile organization's headcount (5 engineers). The
  owner asked for this to be withheld from public copy so it cannot be read as a limit on scope.
  Describe the organization by what it owns and ships, never by how many people are in it.
- Employment record: Good Doctor Technology (July 2023 – present, Senior Android Engineer →
  Android Lead → Lead Mobile Engineer), Vidio (Oct 2022 – Jul 2023), Justika (Aug 2019 – Oct
  2022). Education: Telkom University.
- Open roles targeted: Senior Android Engineer, Lead Android Engineer, Staff/Principal Android
  Engineer, Mobile Engineering Manager.
- Analytics: Cloudflare Web Analytics, cookieless and beacon-only, site `agimaulana.cv`, wired in
  `src/layouts/BaseLayout.astro`. Private dashboard; nothing is displayed publicly.
- Undecided: contact forms, or any third-party service beyond the Medium RSS feed, Google Fonts,
  and that beacon. Do not invent them.
- No employer-internal detail beyond what the site already publishes.

## Brand Commitments

- Name: Agi Maulana. Voice: quiet confidence, first person, claims backed by facts, zero hype;
  no superlatives, no celebration, no growth-hack copy.
- Identity framing: Senior Android Engineer & Mobile Engineering Leader, based in Jakarta,
  Indonesia.
- Facts are never inflated: metrics, titles, dates, and employer names above are the only
  approved values.

## Evidence on Hand

- Real metrics enumerated under Capabilities and Constraints, each tied to a named project.
- Public repositories: GooglePlayConsoleMcp, HuaweiAppGalleryMcp, CodemagicMcp,
  SentryCompanionMcp, SlackBotMcp.
- Skola Marketplace (internal AI Skills + MCP marketplace at Good Doctor Technology):
  https://good-doctor-technology.github.io/skola-marketplace/
- Medium archive: https://medium.com/@agimaulana
- Published paper: "Sentiment Classification of Indonesian Restaurant Reviews Using
  Lexicon-Enhanced Improved Naive Bayes", Indo-JC Journal.
- Portrait asset: `public/profile.webp`.
- Absent and not to be fabricated: testimonials, client logos, press mentions, salary or
  compensation figures, team headcount in any public form, and revenue or user-count claims
  other than the 1.5M AppGallery reach.

## Product Principles

1. Evidence over adjectives: every claim carries its number, date, or artifact.
2. Show the system, not just the app: architecture, process, and organizational design are the
   differentiator.
3. Recruiter speed first: the verdict on depth and leadership scope must land in the first
   screen.
4. Technical roots stay visible; leadership scope never replaces hands-on proof.
5. Publish in the open: repos, writing, and tooling are the portfolio, not decoration.
