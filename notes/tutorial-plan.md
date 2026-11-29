# Tutorial plan: the Pinegrow website kit

Two Cactorial collections, made with Cactorial (narrated, recorded in the real apps):

- **A. Using the website kit**: for everyone who downloads the kit. Pinegrow users, from "I just unzipped it" to a
  published site.
- **B. Build your own kits with an AI agent**: for users who want kits like this one for their own clients, with the
  `kit-builder` skill and Claude Code or Codex.

Status: set up in Cactorial on 2026-11-25 as the project "Pinegrow website kit" (`~/Cactus Tutorials/Pinegrow website
kit/`) with the collections "Using the website kit" and "Build your own kits", a recording profile for the released
10.1 (`profiles/pinegrow-10.1.json` there) and project rules. Both collections passed Cactorial's planned review (an
independent outline compared with the lessons; changes below). Nothing recorded yet.

## Who watches, and what they already know

- Collection A: web designers and small agencies who own Pinegrow 10.1 or later. They know basic Pinegrow (open a
  project, select an element) but have not used saved designs, component styles, the Content panel or page libraries.
  Tailwind knowledge is not needed.
- Collection B: the same people, who also use (or want to try) an AI coding agent. They don't need to know how the
  skill works inside.

## Collection A: Using the website kit

Orientation first, then the tasks in the order a real user meets them: make it yours, add pages, publish. Every lesson
stands alone and starts from the downloaded kit (or from what it names in "builds on").

| # | Lesson | Kind | Length |
|---|---|---|---|
| A1 | What's in the website kit | overview | 2–3 min |
| A2 | Make the kit your own site | getting-started | 4–5 min |
| A3 | Switch and edit the saved designs | how-to | 3 min |
| A4 | Add a page from the block library | how-to | 3–4 min |
| A5 | Edit texts, images and lists in the Content panel | how-to | 3 min |
| A6 | Change every button at once with component styles | how-to | 2–3 min |
| A7 | Edit the header and footer on every page | how-to | 2 min |
| A8 | Start from a different starter home page | tip | 1 min |
| A9 | Make the contact form work | how-to | 3 min |
| A10 | Publish the site | how-to | 2–3 min |
| A11 | Export the kit as a WordPress block theme | how-to | 4–5 min |

### A1. What's in the website kit (overview)

Shows: the unzipped folder (`website/`, `kit-builder/`, README), then the project open in Pinegrow, one quick look at
each part, each followed by "lesson … shows how":

- the complete site (home, about, contact, journal, post, 404) and `index-blank.html`;
- the six starter home pages: architecture, agency, physio, café, portfolio, personal (a fast sequence of their heroes);
- the four saved designs, switched live (Linen, Clear, Night, Pine) on the same page;
- the block library in the Insert panel: categories, 40 blocks;
- the Content panel with a page's groups;
- one component style changed and every button following;
- the WordPress download (mention only, with the theme in WordPress for two seconds if A11 exists).

Proof: the same page shown in all four designs, then one starter after another.

### A2. Make the kit your own site (getting-started)

Starts: the downloaded zip in Finder. Route: unzip, Pinegrow › Open project › `website` folder.

1. Open the project and `index.html`.
2. Pick a saved design in the Design panel.
3. Put in the company name and menu: header component on `index.html` (site name, button text), then Components ›
   Update the whole project and File › Save all. Open `about.html` to show it changed there too.
4. Replace the hero headline, text and photo in the Content panel.
5. Preview in the browser.

Proof: the home and about pages in the browser with the viewer's name, design and photo.
Out of scope: designs in depth (A3), adding pages (A4).

### A3. Switch and edit the saved designs (how-to)

Builds on A2. Starts on any page of the kit.

1. Design panel: switch between the four designs; the whole page changes.
2. Change the primary color and the display font of one design; show a button and headings follow.
3. Save it as a new design next to the four.
4. Point out that the default Tailwind colors are still there (show default colors) for things that must not change.

Proof: before and after of the home page, and the new design in Saved designs.

### A4. Add a page from the block library (how-to)

Builds on A2. Starts: the project open, no library tab yet.

1. Save `index-blank.html` as `services.html` (header and footer come with it).
2. Insert panel › "+" › under the project, `kit-blocks.html` (once; Pinegrow keeps the tab).
3. Click a category card (Services and pricing), drag "Pricing · tiers" onto the page; the whole block comes, not a
   button inside it.
4. "All blocks" in the library's bar, then Heroes, drag a hero above it; then a call to action.
5. Reorder in the Tree panel, delete the "Start here" section.
6. Add the page to the menu: header component, Update the whole project.

Proof: the new page in the browser, reachable from the menu.

### A5. Edit texts, images and lists in the Content panel (how-to)

Builds on A2. Starts on `index.html`.

1. Content panel: the page's groups (one per block), labelled fields.
2. Edit a heading and a paragraph; change an image.
3. Collections: duplicate a service card, reorder, remove one; same for team members on `about.html`.
4. Why it matters for clients: they edit content, the design stays intact.

Proof: the services row with four cards in the new order.

### A6. Change every button at once with component styles (how-to)

Builds on A2. Starts on `index.html` with a primary button selected.

1. Style panel: the button uses `.btn-primary`.
2. Change its rounding and padding; every primary button on every page follows (show `about.html`, `contact.html`).
3. One more: the section heading style (`.section-head`) or the card style.
4. The styles use only design colors and fonts, so every saved design still works (switch design once).

Proof: buttons on three pages changed, in two designs.

### A7. Edit the header and footer on every page (how-to)

Builds on A2. Starts on `about.html`.

1. Try to edit the header on `about.html`: it's a component instance; the definition is on `index.html`.
2. On `index.html`: add a menu item, change the footer address.
3. Components › Update the whole project (⇧⌘U), File › Save all.
4. Check `about.html` and a new page from `index-blank.html`.

Proof: the same new menu item on three pages.

### A8. Start from a different starter home page (tip)

Builds on A1. Open `index-cafe.html`, File › Save as `index.html` (replace), delete the other starters. Mention that
starters have their own header and footer (not components), so for a multi-page site start from the complete site,
or make the starter's header a component.

### A9. Make the contact form work (how-to)

Builds on A2. Starts on `contact.html`.

1. The form sends without leaving the page; where messages go depends on the host.
2. Netlify: publish to Netlify, turn on form notifications (or `data-form-endpoint="netlify"` on a custom domain).
3. Any other host: create a Formspree (or Web3Forms) form, paste its address into `data-form-endpoint`.
4. Send a test message and show it arriving.

Proof: the thank-you message on the page and the message in the inbox or Formspree dashboard.
Uses `website/form/README.md` as the script's source; the test account must be ours, not the viewer's.

### A10. Publish the site (how-to)

Builds on A2. Starts with the project ready.

1. Check page titles, descriptions and image alt texts.
2. Publish panel: pick a target (Pinegrow Online or Netlify).
3. The library pages, templates and `wp-blocks.html` are left out automatically (publish excludes): show the file
   count and that `blocks/` is not online.
4. Open the published site, click through the menu.
5. Change a text, publish again, see it online.

Proof: the live site in the browser, and a 404 for `/blocks/kit-blocks.html`.

### A11. Export the kit as a WordPress block theme (how-to, WordPress download)

Builds on A2. Starts: the WordPress download open in Pinegrow, a local WordPress site (Local).

1. WordPress › Theme / Plugin settings: any theme slug (the client's name), export folder in the WordPress themes folder, block theme.
2. WordPress › Export the theme.
3. In WordPress: activate the theme, open the Site Editor; the home template is built from the kit's blocks.
4. Edit a block's text in the block editor; insert another kit block on a page.
5. Any theme slug works: the templates use `wp:PGTHEMESLUG/` and Pinegrow fills in the slug on export.

Proof: the home page on the WordPress site, looking like the kit.
Blocked until the WordPress export test passes (see open items).

## Collection B: Build your own kits with an AI agent

| # | Lesson | Kind | Length |
|---|---|---|---|
| B1 | Your own website kits, built by your AI agent | promo | 1–1.5 min |
| B2 | Install the kit-builder skill | getting-started | 2–3 min |
| B3 | Build a kit for a client | how-to | 6–8 min |
| B4 | Finish and check the kit in Pinegrow | how-to | 3–4 min |
| B5 | Change a kit later with the agent | how-to | 3 min |
| B6 | Use your own photos | how-to | 2–3 min |
| B7 | Reuse a kit for your next client | how-to | 3 min |
| B8 | Classes don't work after the agent's changes | troubleshooting | 1–2 min |

### B1. Your own website kits, built by your AI agent (promo)

Results first: two finished kits made with the skill for different businesses (for example a dental practice and a
climbing gym), each switched through its saved designs, its block library, a phone view. Then the one-line prompt that
started one of them. Call to action: the skill is in the kit download.

### B2. Install the kit-builder skill (getting-started)

Starts: the kit download in Finder.

1. Claude Code: copy `kit-builder` into `~/.claude/skills/` (or the project's `.claude/skills/`); Codex: its skills
   folder. Or skip installing: "Read kit-builder/SKILL.md and build me a website kit for …".
2. Start the agent in an empty folder, type the prompt.
3. The agent asks up to six questions with defaults (purpose, CSS, WordPress, designs and library, host, images).

Proof: the agent's questions on screen. Ends there; B3 continues the run.

### B3. Build a kit for a client (how-to)

Builds on B2. One real run, recorded in full and cut (long agent work shown as a short time-lapse with a counter).

1. A good prompt: the business, its customers, the pages, the tone, a reference site or two; then the answers to
   the agent's questions.
2. The concept the agent proposes (layout idea, colors, fonts, designs); ask for one change.
3. The build: designs, component styles, blocks, images, pages, library (time-lapse, with the file tree growing).
4. `kit.py check`: the agent fixes what it reports.
5. The agent's handover message: what to open in Pinegrow.

Proof: the kit folder with `KIT-BRIEF.md`, `source/` and `website/`, and the check passing.

### B4. Finish and check the kit in Pinegrow (how-to)

Builds on B3 (or any kit the skill made).

1. Open `website` in Pinegrow, open every page once (Tailwind compiles the classes of opened pages).
2. Switch the saved designs; open the block library; drag a block.
3. Run `kit.py check` again (the agent can): it now also checks classes against the compiled CSS.
4. Look at phone width; ask the agent to fix one thing you see.

Proof: the kit's pages in all designs, check clean.

### B5. Change a kit later with the agent (how-to)

Builds on B3. Starts a new agent session in the kit folder.

1. Close the project in Pinegrow first (the agent edits files; Pinegrow could save over them).
2. "Add a pricing block and an FAQ page": the agent reads `KIT-BRIEF.md` instead of asking again.
3. Reopen in Pinegrow; the new block is in the library and the page in the project.

Proof: the new block in the library and the new page.

### B6. Use your own photos (how-to)

Builds on B3. Put photos into `source/images/` with the names the agent lists (or tell it the folder), run
`kit.py optimize` (or ask the agent), see them replace the placeholders at the right sizes. Mention Unsplash and
generated images as the other choices.

### B7. Reuse a kit for your next client (how-to)

Builds on B3. Copy a finished kit, start the agent in the copy with the new client's brief: it rewrites
`KIT-BRIEF.md`, the designs, content and images, and keeps the blocks and library. Proof: the two kits side by side.

### B8. Classes don't work after the agent's changes (troubleshooting)

Shows: a block the agent added looks unstyled in Pinegrow. Why: Pinegrow compiles Tailwind only for classes on pages
it has opened. Fix: open the page, or make any small change so it compiles again; `kit.py check` lists missing
classes. Also: a component style with `group` stops the whole compile (Pinegrow keeps the old CSS).

## Recording setup

- **Pinegrow version:** record collection A in the released 10.1 (activated), because the kit targets 10.1 and the dev
  build has the redesigned UI. Collection B can use 10.1 too, except where it shows the `pinegrow` command (10.2).
  Tested on 2026-11-25 with the 10.1 DMG's app:
  - `--tutorial-mode` (the recording preset) and the `data-pg-ui-id` control names ship in 10.1.
  - The scene-reset API (`pg.tutorial.api.js`, `pinegrow.tutorial.resetScene`) is a dev-only script and is not loaded
    by 10.1, although the file is in the package. Evaluating that file over CDP after start (it starts itself
    asynchronously) makes `resetScene` work in 10.1: it opened the kit, two pages, the design preset and selected
    the heading. The Cactorial project needs its own profile: the release app instead of `nwjs --nwapp`, plus this
    load step after launch.
  - The release and the dev build share the default profile folder ("Pinegrow"), so they can't run at the same time
    with it. The recording setup, tested: the app copied from the DMG to `~/Applications/Pinegrow 10.1/Pinegrow.app`,
    started with the real HOME, `--user-data-dir="$HOME/Library/Application Support/Pinegrow Recording"`,
    `--remote-debugging-address=127.0.0.1 --remote-debugging-port=9334 --tutorial-mode`. It shares Pinegrow Data and
    the licence (licensed, no welcome or activation screen). A scratch HOME is unactivated.
  - In 10.1, the reset selects the active page but leaves the last opened page on screen: list the active page last
    in the reset spec's `pages`.
  - It shares settings and recent projects with your normal Pinegrow, so recording projects appear in recent projects.
- **Fixtures:** a clean copy of the kit per lesson, made from the last commit with `package.sh` (WordPress zip for A11,
  static otherwise), unzipped to a fresh folder so Pinegrow opens no `index.1.html` copies.
- **Agent runs (B):** run each prompt once before recording to know the result and the time; record the second run.
  Use a Claude account and project folder made for recording (no personal history in the sidebar).
- **Brand and voice:** a new Cactorial project "Pinegrow website kit" with the Pinegrow brand and the usual voice;
  collection A and B in it. Project rules: say "kit" and "block library", name panels as Pinegrow labels them,
  never show the licence or account dialogs.
- **Lengths:** keep how-tos under 4 minutes; split anything longer.

## Before recording

1. Commit the kit's current changes (general site, components, `index-blank.html`, `index-architecture.html`) and
   let Pinegrow compile `tailwind.css` from all pages.
2. Run the WordPress export test in the activated dev app (A11 depends on it).
3. Update `kit-builder` to match the kit: `index-blank.html` instead of `blank.html`, and header and footer as
   components on multi-page sites (the Pinegrow skills already say this).
4. Make the two example kits for B1 (they are also the fixtures for B3–B7).
5. Decide the open questions below.

## Open questions

- Where the collections live: a new Cactorial project "Pinegrow website kit", or the existing "Black Friday 2026"
  project.
- Whether A8 (starters) is its own tip or a step in A2.
- Whether B uses Claude Code (terminal or desktop app), Codex, or both (one lesson each for B2 and B3).
- Release timing: A1, A2 and A4 with the gift email; the rest the week after; B with the "make your own kits" email.
