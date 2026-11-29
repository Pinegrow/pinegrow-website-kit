(() => {
  "use strict";

  const root = document.getElementById("pinegrow-kit-studio");
  const params = new URLSearchParams(location.search);
  // The kit-builder skill opens the page with ?agent=1. Client feedback links use ?client=1.
  const agentMode = params.has("agent");
  const clientMode = params.has("client");
  root.classList.toggle("is-agent", agentMode);
  root.classList.toggle("is-client", clientMode);

  const skillVersion = "1.3";
  const skillZip = "https://github.com/Pinegrow/pinegrow-website-kit/releases/latest/download/kit-builder-skill.zip";
  const field = (id) => root.querySelector(`#pk-${id}`);
  const write = (id, text) => { field(id).textContent = text; };
  const value = (id) => field(id).value.trim();
  const radio = (name) => root.querySelector(`input[name="pk-${name}"]:checked`)?.value || "";
  const selected = (id) => Array.from(field(id).querySelectorAll("input:checked"), (input) => input.value);
  const list = (items) => items.join(", ");

  // Each direction has moods, Google Fonts, and three curated WCAG-checked palettes:
  // [page, ink, primary, band, on-band, on-primary]
  const colorRoles = ["page", "ink", "primary", "band", "on-band", "on-primary"];
  const looks = {
    bold: {
      name: "Action poster", moods: ["bold"],
      fonts: { display: "Barlow Condensed", sans: "Barlow" }, weight: 800, tracking: "-.01em",
      palettes: [["Signal", "#fff7db #1f211a #fbd13b #1f241c #fff5d5 #1f1a0c"],
        ["Chalk", "#f4f4f0 #16181d #ff5a36 #16181d #f4f4f0 #160a05"],
        ["Floodlight", "#10140f #f2f5ea #b8f23a #1c2418 #f2f5ea #10140f"]],
      summary: "A poster-like colour block, huge condensed capitals and a diagonal photo cut.",
      brief: "Treat the home page as an event poster. Put an oversized condensed uppercase headline on a strong primary-colored field, cut the hero photo with a decisive diagonal, and use direct high-contrast calls to action. Number the services boldly and close with a full-width primary-colored call to action.",
    },
    editorial: {
      name: "Sunday edition", moods: ["editorial", "warm"],
      fonts: { display: "Fraunces", sans: "Libre Franklin" }, weight: 600, tracking: "-.02em",
      palettes: [["Newsprint", "#f7f1e7 #33261f #9a4b3d #482e34 #fff1ed #fff8f6"],
        ["Morning", "#fbfaf7 #1c2330 #2f5d8a #1c2330 #f4f1ea #ffffff"],
        ["Evening", "#1d1a17 #efe6d8 #e0a274 #2c2621 #efe6d8 #1d1a17"]],
      summary: "A newspaper masthead, a serif headline with a standfirst, and a panoramic photo.",
      brief: "Compose it like the opening page of a weekend magazine: a centered masthead between fine and double rules, a focused serif headline with an italic standfirst above a panoramic image, and columns divided by hairlines. Use quiet paper tones, a large italic pull quote and underlined text links instead of heavy buttons.",
    },
    coastal: {
      name: "Open house", moods: ["warm", "clean"],
      fonts: { display: "Manrope", sans: "Manrope" }, weight: 800, tracking: "-.035em",
      palettes: [["Mint", "#eef8f1 #153d3c #1d7a5f #153d3c #ecfff6 #ffffff"],
        ["Sand", "#fbf6ee #2e3a3f #b65a2e #2e5560 #f6f1e8 #ffffff"],
        ["Lagoon", "#e8f4f8 #0f3446 #0e7383 #0f3446 #e8f4f8 #ffffff"]],
      summary: "A round photo with bubbles, soft rounded cards and friendly pill buttons.",
      brief: "Make the page welcoming with a soft asymmetric hero: short clear copy beside a large circular photo with a few soft bubble shapes around it. Use pill-shaped buttons, rounded cards on a lightly tinted band with numbered circles, a friendly pull quote and a rounded call-to-action panel. Keep plenty of open space.",
    },
    clinic: {
      name: "Clear care", moods: ["clean"],
      fonts: { display: "Plus Jakarta Sans", sans: "Plus Jakarta Sans" }, weight: 700, tracking: "-.03em",
      palettes: [["Sky", "#f7fafc #11283d #1f66c2 #0f2a44 #e8f1fa #ffffff"],
        ["Sage", "#f6f8f5 #1d2b24 #2f7a5b #1d3a2e #eef5f0 #ffffff"],
        ["Coral", "#fffaf7 #2b1f1c #b8432f #3a2622 #fbeee9 #ffffff"]],
      summary: "A calm, trustworthy layout with a visit card, icon cards and star ratings.",
      brief: "Keep it calm and trustworthy: a clear headline with a pill-shaped label beside a large rounded photo, and a floating white card that invites a first visit with the address. Show services as bordered cards with tinted check icons and “Learn more” links, a quote under a row of stars, a soft tinted call-to-action panel and a dark footer.",
    },
    architectural: {
      name: "Studio index", moods: ["clean", "editorial"],
      fonts: { display: "Space Grotesk", sans: "Inter", mono: "JetBrains Mono" }, weight: 500, tracking: "-.045em",
      palettes: [["Graphite", "#f7f6f1 #22292f #2b5f86 #232b33 #f1f3f2 #ffffff"],
        ["Concrete", "#ecebe7 #1b1b1b #b5452f #2b2b2b #ecebe7 #ffffff"],
        ["Blueprint", "#f3f6fa #10233f #1f5fbf #10233f #e9eef6 #ffffff"]],
      summary: "A side navigation rail, a framed image and an index of entries on a strict grid.",
      brief: "Use a project-index layout: navigation in a dark side rail with numbered links on wide screens and a compact top bar on phones. Lead with a precisely framed wide image, then align the headline, description and action on a strict two-column grid. List services as index rows with monospaced numbers, hairlines and arrows.",
    },
    playful: {
      name: "Playroom", moods: ["bold", "warm"],
      fonts: { display: "Bricolage Grotesque", sans: "Nunito" }, weight: 800, tracking: "-.03em",
      palettes: [["Sunny", "#fff1a8 #2e1a47 #7136b0 #3b1d5c #fff1a8 #fff9ef"],
        ["Bubblegum", "#ffe4ec #2a1630 #c8285c #2a1630 #ffe4ec #ffffff"],
        ["Mint pop", "#dcf7ea #102e2a #ff6b3d #123b34 #dcf7ea #1a0d06"]],
      summary: "Chunky outlined tiles, a sticker and slightly tilted cards.",
      brief: "Build a modular composition from chunky, irregularly rounded tiles with thick outlines. Separate the photo and the message into two strong tiles, add a round tilted sticker, and mix one filled card with outlined, slightly rotated cards. Put the quote in a speech bubble. Keep the type big and friendly.",
    },
    atelier: {
      name: "Night cinema", moods: ["dark", "editorial"],
      fonts: { display: "Cormorant Garamond", sans: "Jost" }, weight: 600, tracking: "-.01em",
      palettes: [["Bronze", "#14171d #f6efe3 #e3bb84 #0c1016 #efe2cc #1a140d"],
        ["Velvet", "#1a1014 #f5e9ea #e28a9a #120a0d #f5e9ea #1a0a0e"],
        ["Silver", "#121416 #eef0f2 #b8c4cf #0b0c0e #e6e9ec #121416"]],
      summary: "A full-bleed photo under the navigation, with a low-set serif headline.",
      brief: "Open like a film title: one edge-to-edge photograph behind slim overlaid navigation, with a large serif headline and an outlined action anchored low over a readable gradient. Use dark sections, italic serif numerals and a large italic pull quote in the primary color, hairline frames and restrained uppercase labels.",
    },
    fieldnotes: {
      name: "Field guide", moods: ["editorial", "warm"],
      fonts: { display: "Source Serif 4", sans: "Source Sans 3", mono: "IBM Plex Mono" }, weight: 700, tracking: "-.02em",
      palettes: [["Forest", "#f0ebd9 #263c2e #406842 #2f4835 #f7f1df #fff9e9"],
        ["Ochre", "#f4ecd8 #3a2a17 #95561a #4a3520 #f6ecd6 #fff8ec"],
        ["Slate", "#e9ece9 #1f2a30 #3f6274 #26343c #eef1ef #ffffff"]],
      summary: "Ruled bands, a framed photo plate and a numbered contents list.",
      brief: "Borrow from a printed field guide: a header over a double rule, monospaced labels such as “No. 01” and “Plate I”, a framed photographic plate beside bookish serif copy, and a numbered contents list on a deep band. Put the quote on a ruled field-note card and frame the call to action with a double line.",
    },
    retro: {
      name: "Fresh daily", moods: ["warm", "editorial"],
      fonts: { display: "Instrument Serif", sans: "Figtree" }, weight: 400, tracking: "-.02em",
      palettes: [["Crust", "#faf5ee #2b1d16 #b04a26 #2b1d16 #faf5ee #ffffff"],
        ["Matcha", "#f4f5ee #1f2a1f #3f6d30 #24331f #f4f5ee #ffffff"],
        ["Espresso", "#1c1512 #f5ebe0 #e0a15c #2a1f19 #f5ebe0 #1c1512"]],
      summary: "A big serif headline, a rounded photo with today’s special, and a menu-style list.",
      brief: "Make it feel like a modern neighbourhood bakery board. Pair a large, light serif headline with a tall rounded photo and a small floating “Today” card for the special. Show services as a menu list with names in serif and short italic notes, on a softly tinted rounded panel. Use a large italic quote, pill buttons and a rounded dark call-to-action panel.",
    },
    swiss: {
      name: "Swiss type", moods: ["bold", "clean", "editorial"],
      fonts: { display: "Space Grotesk", sans: "DM Sans", mono: "IBM Plex Mono" }, weight: 700, tracking: "-.04em",
      palettes: [["Zürich", "#ffffff #111315 #d9381e #111315 #ffffff #ffffff"],
        ["Paper", "#f6f3ec #171a1f #1e50b5 #171a1f #f6f3ec #ffffff"],
        ["Obsidian", "#141619 #f3f5f7 #c5f03c #1f2328 #f3f5f7 #111315"]],
      summary: "A modernist typographic grid with strong rules and a numbered index — no hero photo needed.",
      brief: "Lead with bold modernist typography on a strict Swiss grid: heavy top and bottom rules, an oversized grotesque headline beside a structured summary card, and numbered index rows separated by hairlines. Keep imagery optional and let scale, contrast and crisp alignment carry the page.",
    },
    product: {
      name: "Product stage", moods: ["product", "clean"],
      fonts: { display: "Plus Jakarta Sans", sans: "Inter", mono: "JetBrains Mono" }, weight: 700, tracking: "-.035em",
      palettes: [["Slate", "#f8fafc #0f172a #4f46e5 #0f172a #f1f5f9 #ffffff"],
        ["Carbon", "#0b101b #eef2ff #38bdf8 #141c2f #e2e8f0 #08121f"],
        ["Sandstone", "#faf8f5 #1c1917 #0f766e #1c1917 #faf8f5 #ffffff"]],
      summary: "A SaaS and product showcase with a framed UI window, pill eyebrow and crisp feature cards.",
      brief: "Design it as a clear product showcase: an eyebrow badge, concise value-led headline and primary button beside a framed interface or product preview window. Follow with crisp bordered feature cards with numbered badges, optional metrics or pricing tiers, and a focused call to action.",
    },
    midnight: {
      name: "Signal dark", moods: ["dark", "product"],
      fonts: { display: "Syne", sans: "Inter", mono: "JetBrains Mono" }, weight: 700, tracking: "-.03em",
      palettes: [["Graphite", "#0d1117 #e6edf3 #58a6ff #161b22 #e6edf3 #091321"],
        ["Amber", "#12100e #f5efe6 #f59e0b #1c1915 #f5efe6 #1a1205"],
        ["Emerald", "#0b1412 #e8f5f0 #34d399 #12211d #e8f5f0 #061b14"]],
      summary: "A dark-first technical layout with a subtle grid, centered headline and hairline cards.",
      brief: "Use a dark-first precision layout: a subtle hairline grid behind a centered hero with a bordered eyebrow pill, expressive display type and high-contrast actions. Style sections as clean dark surfaces separated by 1px hairlines, monospaced labels and restrained accent highlights.",
    },
  };

  const moods = [
    ["all", "All"],
    ["bold", "Bold"],
    ["editorial", "Editorial"],
    ["warm", "Warm"],
    ["clean", "Clean"],
    ["dark", "Dark"],
    ["product", "Product"],
  ];

  const fontPairings = [
    { id: "auto", label: "Default for visual direction" },
    { id: "grotesk-inter", label: "Space Grotesk + Inter (Tech / Studio)", display: "Space Grotesk", sans: "Inter", mono: "JetBrains Mono", weight: 700, tracking: "-.04em" },
    { id: "jakarta", label: "Plus Jakarta Sans (Clean / Modern)", display: "Plus Jakarta Sans", sans: "Plus Jakarta Sans", weight: 700, tracking: "-.03em" },
    { id: "fraunces-franklin", label: "Fraunces + Libre Franklin (Editorial)", display: "Fraunces", sans: "Libre Franklin", weight: 600, tracking: "-.02em" },
    { id: "instrument-figtree", label: "Instrument Serif + Figtree (Refined)", display: "Instrument Serif", sans: "Figtree", weight: 400, tracking: "-.02em" },
    { id: "cormorant-jost", label: "Cormorant Garamond + Jost (Luxury)", display: "Cormorant Garamond", sans: "Jost", weight: 600, tracking: "-.01em" },
    { id: "barlow", label: "Barlow Condensed + Barlow (Poster)", display: "Barlow Condensed", sans: "Barlow", weight: 800, tracking: "-.01em" },
    { id: "bricolage-nunito", label: "Bricolage Grotesque + Nunito (Friendly)", display: "Bricolage Grotesque", sans: "Nunito", weight: 800, tracking: "-.03em" },
    { id: "syne-dm", label: "Syne + DM Sans (Bold / Expressive)", display: "Syne", sans: "DM Sans", mono: "IBM Plex Mono", weight: 700, tracking: "-.03em" },
    { id: "source-serif", label: "Source Serif 4 + Source Sans 3 (Bookish)", display: "Source Serif 4", sans: "Source Sans 3", mono: "IBM Plex Mono", weight: 700, tracking: "-.02em" },
  ];

  const tones = [
    ["auto", "Auto"],
    ["warm", "Warm & friendly"],
    ["direct", "Direct & practical"],
    ["refined", "Refined & quiet"],
    ["bold", "Bold & energetic"],
    ["technical", "Technical & clear"],
  ];
  const toneDescriptions = {
    warm: "Warm, approachable and human. Short sentences, welcoming headings, zero corporate jargon.",
    direct: "Direct, practical and clear. Put useful facts, prices and next steps upfront.",
    refined: "Refined, calm and restrained. Generous breathing room, understated copy, confident editing.",
    bold: "Bold, energetic and punchy. Strong verbs, short headlines, decisive calls to action.",
    technical: "Technical, precise and structured. Clear hierarchy, concrete specs and zero fluff.",
  };

  const photoStyleDescriptions = {
    candid: "Candid, natural-light photography showing real people, craft and environment.",
    editorial: "Editorial and studio photography with considered composition and consistent lighting.",
    architectural: "Minimal, architectural photography with clean geometry and calm tonal balance.",
    moody: "High-contrast dark and moody photography with rich shadows and focused highlights.",
    illustration: "Product UI screenshots, clean diagrams or custom SVG illustrations instead of stock photos.",
    "type-led": "Type-led design with minimal or no photography; let typography, rules and spacing carry the pages.",
  };

  const serifFonts = new Set(["Fraunces", "Cormorant Garamond", "Source Serif 4", "Instrument Serif"]);
  const monoFonts = new Set(["JetBrains Mono", "IBM Plex Mono"]);
  const fontStack = (family) => `"${family}", ${serifFonts.has(family) ? "Georgia, serif"
    : monoFonts.has(family) ? "ui-monospace, monospace" : "system-ui, sans-serif"}`;

  const frameworks = { tailwind: "Tailwind CSS", bootstrap: "Bootstrap", plain: "Plain CSS" };
  const steps = ["business", "look", "pages", "handoff"];
  const storageKey = "pinegrow-kit-builder-v3";
  const textFields = ["biz-name", "biz-tagline", "domain", "language", "website-url", "notes", "references", "image-folder", "extra"];
  const selectFields = ["starter", "font-pair", "photo-style", "design-strategy", "framework", "purpose", "images", "delivery"];

  const pageChoices = {
    home: "Home", services: "Services", work: "Work", prices: "Pricing", about: "About",
    contact: "Contact", faq: "FAQ", gallery: "Gallery", journal: "Journal", location: "Location",
  };

  const sectionChoices = {
    hero: "Hero",
    services: "Services / Highlights",
    stats: "Stats & proof",
    pricing: "Pricing tiers",
    quote: "Testimonial",
    faq: "FAQ",
    cta: "Call to action",
  };

  const multiStarterChoices = {
    local: "Local business / Venue",
    cafe: "Café & hospitality",
    studio: "Creative studio / Agency",
    portfolio: "Photographer / Portfolio",
    saas: "SaaS / Software product",
    personal: "Personal site / Writer",
    clinic: "Clinic / Practice",
    event: "Event / Conference",
  };

  const starters = {
    crux: {
      photo: { path: "./images/crux-climbing.webp", alt: "A boulderer in a red top climbs a steep indoor wall", position: "48% 28%" },
      name: "Crux Climbing", type: "Bouldering gym", action: "Plan your first visit", title: "Make your first move.",
      description: "Indoor bouldering for first-timers, regulars and the whole family.",
      idea: "Borrow the clarity of a climbing gym’s session board.",
      look: "bold", pages: ["home", "services", "prices", "contact", "faq"], features: ["faq", "form"],
      sections: ["hero", "services", "quote", "cta"],
      labels: { services: "Climbing & classes", prices: "Prices & memberships", contact: "Visit us" },
      nav: { services: "Climb", prices: "Prices", contact: "Visit us" },
      section: ["Find your next session", ["First visits", "Everything you need to start"], ["Classes", "Try a coached session"], ["Kids & parties", "Make it a family climb"]],
      stats: [["120+", "Weekly boulder problems"], ["7–22", "Open every day"], ["4.9★", "From local climbers"]],
      tiers: [["Day pass", "£14", "All-day wall access + shoe hire"], ["10-climb pack", "£115", "Shareable, valid 12 months", true], ["Monthly", "£58/mo", "Unlimited climbing & classes"]],
      faqs: ["Do I need to book my first visit?", "Can I hire climbing shoes at reception?", "What age can children start bouldering?"],
      secondary: "See prices", quote: ["The friendliest wall in town. I came for one session and stayed for the people.", "Maya, member since 2024"],
      cta: "Your first climb starts here.", address: "Unit 4, Harbour Works · Open daily 7–22",
    },
    splash: {
      photo: { path: "./images/splash-swim-school.webp", alt: "A swim instructor helps a child with a yellow kickboard", position: "55% 30%" },
      name: "Splash Swim School", type: "Swim school", action: "Find a lesson", title: "Find your feet in the water.",
      description: "Swimming lessons for little ones, growing swimmers and adults finding their confidence.",
      idea: "Let the pool timetable guide parents and adult learners to the right lesson.",
      look: "coastal", pages: ["home", "services", "prices", "about", "contact"], features: ["timetable", "form"],
      sections: ["hero", "services", "quote", "cta"],
      labels: { services: "Lessons", prices: "Prices & timetable" }, nav: { prices: "Timetable" },
      section: ["Lessons for every stage", ["Parent & baby", "First splashes together"], ["Kids", "Build skills at their own pace"], ["Adults", "Gain confidence in the pool"]],
      stats: [["Max 6", "Swimmers per group"], ["32°C", "Warm teaching pool"], ["7 days", "Morning & afternoon slots"]],
      tiers: [["Trial", "Free", "Meet your instructor in the water"], ["Termly", "£145", "10 weekly small-group lessons", true], ["1-to-1", "£34", "Focused individual coaching"]],
      faqs: ["What should we bring to our first lesson?", "How are children grouped by ability?", "Can we switch lesson times mid-term?"],
      secondary: "See the timetable", quote: ["Our daughter went from nervous to diving in, in a single term.", "Tom, parent"],
      cta: "Book a free trial lesson.", address: "Meadow Leisure Pool · Lessons 7 days a week",
    },
    yoga: {
      detail: { path: "./images/still-water-yoga-studio-detail.webp", alt: "Hands unfolding a woven blanket on a mat next to a cork yoga block", position: "50% 55%" },
      photo: { path: "./images/still-water-yoga-class.webp", alt: "Four people doing a seated side stretch in a softly lit yoga studio", position: "50% 35%" },
      name: "Still Water Yoga", type: "Yoga studio", action: "Find a class", title: "Make space to slow down.",
      description: "Small classes and thoughtful teaching, with room for every kind of practice.",
      idea: "Use the order and rhythm of a paper class register to organize classes, times and teachers.",
      look: "editorial", pages: ["home", "services", "about", "contact"], features: ["timetable", "form"],
      sections: ["hero", "services", "quote", "cta"],
      labels: { services: "Classes & timetable", about: "About & teachers" }, nav: { services: "Classes", about: "Teachers" },
      section: ["Find your practice", ["Vinyasa", "Movement and breath"], ["Slow Flow", "Time to notice the details"], ["Yin", "A quiet and steady practice"]],
      stats: [["12", "Mats per class max"], ["18", "Weekly sessions"], ["2019", "Teaching in Mill Lane"]],
      tiers: [["Drop-in", "£16", "Single class, mat included"], ["5-class pass", "£70", "Valid 3 months", true], ["Monthly", "£95/mo", "Unlimited studio classes"]],
      faqs: ["Are mats and blocks provided?", "Which class is best for complete beginners?", "How early should I arrive before class?"],
      secondary: "Meet the teachers", quote: ["The calmest hour of my week. The teachers notice everything.", "Ruth, student"],
      cta: "Your first class is on us.", address: "12 Mill Lane · Classes from 7am",
    },
    cafe: {
      photo: { path: "./images/ember-and-oat.webp", alt: "A bakery counter with fresh loaves and morning light", position: "60% 40%" },
      name: "Ember & Oat", type: "Café & bakery", action: "See the menu", title: "Fresh from the oven.",
      description: "Slow mornings, good coffee and small-batch baking in the heart of Leith.",
      idea: "Use the feel of a daily bakery board. Feature what is fresh and make the menu and opening hours easy to find.",
      look: "retro", pages: ["home", "services", "about", "location"], features: ["map", "menu"],
      sections: ["hero", "services", "quote", "cta"],
      labels: { services: "Menu", about: "Our story", location: "Find us" }, nav: {},
      section: ["On the counter", ["Sourdough", "A dark crust and soft crumb"], ["Cardamom buns", "Twisted and baked each morning"], ["House coffee", "Espresso or pour-over"]],
      stats: [["5:30am", "Ovens lit daily"], ["36 hr", "Slow sourdough ferment"], ["100%", "Scottish stoneground flour"]],
      tiers: [["Morning loaf", "£5.20", "Country white or seeded rye"], ["Pastry box", "£18", "Six fresh bakes from the counter", true], ["Coffee beans", "£11", "250g seasonal house roast"]],
      faqs: ["Can I pre-order loaves for the weekend?", "Do you have vegan and dairy-free bakes?", "Are dogs welcome inside the café?"],
      secondary: "Opening hours", quote: ["The cardamom buns are worth the queue. Every single time.", "Sam, a regular since day one"],
      cta: "Come in, the kettle is on.", address: "48 Shore Road, Leith · Open 8–4",
    },
    dental: {
      photo: { path: "./images/willowbend-dental.webp", alt: "A dental professional talking with a young patient and a parent", position: "55% 28%" },
      name: "Willowbend Family Dental", type: "Dental practice", action: "Request a visit", title: "A softer start to dental care.",
      description: "Get to know the team, see what happens at a first visit and choose how to get in touch.",
      idea: "Organize the site around a calm first visit and show the practical details in a clear sequence.",
      look: "clinic", pages: ["home", "services", "about", "faq", "contact"], features: ["form", "faq", "map"],
      sections: ["hero", "services", "quote", "faq", "cta"],
      labels: { services: "Dental care", about: "Our practice", contact: "Visit & contact" },
      nav: { services: "Care", about: "Practice", contact: "Visit" },
      section: ["What to expect", ["Before your visit", "Know what to bring"], ["Meet the team", "Get familiar with the practice"], ["Plan your next step", "Ask about an appointment"]],
      stats: [["15 yrs", "Caring for local families"], ["Same-day", "Urgent pain slots"], ["6 days", "Monday to Saturday"]],
      tiers: [["New patient", "£65", "Full exam, X-rays & care plan"], ["Family plan", "£22/mo", "Two check-ups & hygiene a year", true], ["Hygiene", "£75", "Gentle 40-minute clean"]],
      faqs: ["Are you accepting new patients?", "How do you help nervous patients feel at ease?", "Is there step-free access and parking?"],
      secondary: "Your first visit", quote: ["They made my son’s first check-up feel like an adventure.", "Priya, parent"],
      cta: "New patients are welcome.", address: "3 Willowbend Road · Monday to Saturday",
    },
    architecture: {
      photo: { path: "./images/northlight-interiors.webp", alt: "Oak shelving and a linen sofa in a sunlit interior", position: "55% 62%" },
      name: "Northlight Interiors", type: "Interior design studio", action: "Explore the projects", title: "Rooms made for living.",
      description: "Considered interiors shaped around everyday rituals, honest materials and the way light changes a room.",
      idea: "Use an architectural grid and give materials and project photos room to breathe.",
      look: "architectural", pages: ["home", "work", "services", "about", "contact"], features: ["lightbox", "form"],
      sections: ["hero", "services", "quote", "cta"],
      labels: { work: "Projects", services: "Design services", about: "Studio" }, nav: { work: "Work", services: "Services" },
      section: ["Selected work", ["The Oak House", "A warmer family room"], ["Leith Kitchen", "Space for gathering"], ["The Studio", "A place to make things"]],
      stats: [["34", "Completed residences"], ["100%", "Natural timber & stone"], ["6–18 mo", "Typical project span"]],
      tiers: [["Consultation", "£450", "Two-hour on-site spatial review"], ["Single room", "From £4k", "Drawings, materials & sourcing", true], ["Full home", "Custom", "Concept through site completion"]],
      faqs: ["When should we bring you into a renovation?", "Do you work with our existing architect?", "What project budgets do you typically work with?"],
      secondary: "Our process", quote: ["They understood how we live before they drew a single line.", "The Harlow family"],
      cta: "Let’s talk about your rooms.", address: "Studio 2, Northlight Yard",
    },
    portfolio: {
      photo: { path: "./images/ana-ruiz.webp", alt: "A woman standing in a doorway in warm late-afternoon light", position: "56% 40%" },
      name: "Ana Ruiz", type: "Photographer", action: "View selected work", title: "Quiet things, closely seen.",
      description: "Portraits, stories and spaces, photographed in the light they have.",
      idea: "Let a strong photo and short captions do most of the work. Use tight editing and clear project and inquiry paths.",
      look: "atelier", pages: ["home", "work", "about", "contact"], features: ["lightbox", "form"],
      sections: ["hero", "services", "quote", "cta"],
      labels: { work: "Portfolio", contact: "Enquiries" }, nav: {},
      section: ["Recent stories", ["People", "Portraits at work and at home"], ["Places", "Rooms and streets in between"], ["Editorial", "Stories told in sequences"]],
      stats: [["11 yrs", "Editorial & portrait work"], ["40+", "Published features"], ["Lisbon", "Available worldwide"]],
      tiers: [["Portrait", "€480", "Half-day session on location"], ["Editorial", "€1,200", "Full-day story & licensing", true], ["Commission", "Custom", "Multi-day travel & print archive"]],
      faqs: ["How far in advance should we book?", "Do you shoot film as well as digital?", "How are final images delivered and licensed?"],
      secondary: "About Ana", quote: ["Ana sees the quiet moments everyone else misses.", "A client in Lisbon"],
      cta: "Booking spring commissions now.", address: "Lisbon · Available worldwide",
    },
    agency: {
      photo: { path: "./images/field-office.webp", alt: "Four people working around a large table in a bright studio", position: "50% 32%" },
      name: "Field Office", type: "Web design agency", action: "Start a project", title: "Websites people actually use.",
      description: "A small studio for clear, fast websites with systems that teams can keep working with.",
      idea: "Lead with outcomes and put work samples near the first call to action.",
      look: "playful", pages: ["home", "services", "work", "about", "journal", "contact"], features: ["form", "newsletter"],
      sections: ["hero", "services", "stats", "quote", "cta"],
      labels: { work: "Case studies", about: "Studio" }, nav: { work: "Work" },
      section: ["How we can help", ["Design", "Find the clearest route"], ["Development", "Build it to last"], ["Handover", "Give your team the tools"]],
      stats: [["48", "Sites shipped since 2021"], ["99/100", "Average performance score"], ["4 wks", "Typical launch sprint"]],
      tiers: [["Audit", "$1,800", "UX, speed & accessibility review"], ["Launch site", "$6,500", "Design, build & Pinegrow kit", true], ["Retainer", "$2,400/mo", "Ongoing design & engineering"]],
      faqs: ["Will our team be able to edit pages ourselves?", "How long does a typical site build take?", "Do you work with existing brand guidelines?"],
      secondary: "See our work", quote: ["The first agency that handed us a site we could actually run.", "Head of marketing, Fernwood"],
      cta: "Got a site that needs fixing?", address: "Field Office, 9 Canal Street",
    },
    saas: {
      name: "Relay", type: "Release & changelog tool", action: "Start free trial", title: "Ship updates your customers read.",
      description: "Turn merged pull requests into clear changelogs, in-app banners and customer release notes in minutes.",
      idea: "Borrow the clarity of a release dashboard: crisp status pills, real product previews and scannable pricing.",
      look: "product", pages: ["home", "services", "prices", "about", "contact"], features: ["pricing", "faq", "form"],
      sections: ["hero", "services", "stats", "pricing", "faq", "cta"],
      labels: { services: "Features", prices: "Pricing" }, nav: { services: "Features", prices: "Pricing" },
      section: ["Built for product teams", ["Auto-drafts", "Pulls context straight from GitHub"], ["In-app widget", "Show updates right where users work"], ["Customer digests", "Weekly summaries with zero busywork"]],
      stats: [["2,400+", "Product teams"], ["99.98%", "Uptime SLA"], ["< 4 min", "Average release publish"]],
      tiers: [["Starter", "$0/mo", "For indie builders & small apps"], ["Team", "$39/mo", "Custom domain, widget & SSO", true], ["Scale", "$129/mo", "Multiple products & audit logs"]],
      faqs: ["Does Relay connect to private GitHub repos?", "Can we host our changelog on our own domain?", "Is there a free plan for open-source projects?"],
      secondary: "View live demo", quote: ["Our support tickets dropped 30% the month we started publishing clear weekly updates.", "Elena, VP Product at Northstar"],
      cta: "Publish your first release today.", address: "Relay Software · SOC 2 Type II",
    },
    personal: {
      name: "Sam Rivera", type: "Writer & product advisor", action: "Read the essays", title: "Clear thinking on calm software.",
      description: "Independent advisor helping founders simplify products, pricing and writing. Weekly essays on craft.",
      idea: "Use the discipline of a printed colophon and essay index — generous type, sharp rules, zero clutter.",
      look: "swiss", pages: ["home", "work", "journal", "about", "contact"], features: ["newsletter", "social"],
      sections: ["hero", "services", "quote", "cta"],
      labels: { work: "Advisory", journal: "Essays" }, nav: { work: "Advisory", journal: "Essays" },
      section: ["Selected work", ["Product teardown", "Two-week UX and positioning audit"], ["Founder advisory", "Monthly cadence for seed to Series B"], ["Weekly essays", "14,000 readers every Sunday"]],
      stats: [["14,000", "Newsletter subscribers"], ["30+", "Teams advised"], ["2 books", "On software craft"]],
      tiers: [["Office hours", "$350", "Single 60-minute working session"], ["Advisory", "$2,500/mo", "Ongoing async & bi-weekly calls", true], ["Workshop", "$4,800", "Full-day team alignment"]],
      faqs: ["How do you typically work with founders?", "Are you available for speaking or workshops?", "Where should I start reading?"],
      secondary: "Subscribe to newsletter", quote: ["Sam cut our onboarding in half in a single afternoon.", "Marcus, co-founder at Finch"],
      cta: "Have a tricky product problem?", address: "Brooklyn & remote · New essay every Sunday",
    },
    event: {
      name: "Craft & Code", type: "Annual design & web conference", action: "Get tickets", title: "Two days on the open web.",
      description: "Talks, live workshops and hallway conversations for designers and developers who care how things are built.",
      idea: "Treat the site like a festival poster and pocket programme — bold dates, clear schedule tracks and direct ticket tiers.",
      look: "midnight", pages: ["home", "services", "prices", "faq", "location"], features: ["timetable", "pricing", "faq", "map"],
      sections: ["hero", "services", "stats", "pricing", "faq", "cta"],
      labels: { services: "Programme", prices: "Tickets", location: "Venue" }, nav: { services: "Programme", prices: "Tickets", location: "Venue" },
      section: ["What’s on stage", ["Keynotes", "14 talks on CSS, systems and craft"], ["Workshops", "Hands-on small-group build sessions"], ["Community", "Lightning talks & evening social"]],
      stats: [["Oct 16–17", "2026 in Ljubljana"], ["14", "Speakers & workshop leads"], ["400", "Attendees, single track"]],
      tiers: [["Early bird", "€190", "Full 2-day conference access"], ["Workshop + Conf", "€340", "Conference plus one full-day workshop", true], ["Team (4×)", "€680", "Four full-access conference passes"]],
      faqs: ["Will talks be recorded and captioned?", "Can I transfer my ticket to a colleague?", "Are student or scholarship tickets available?"],
      secondary: "See the schedule", quote: ["The rare conference where every single talk makes you want to open your editor.", "Lukas, attendee 2025"],
      cta: "Reserve your seat for October.", address: "Cankarjev dom, Ljubljana · 16–17 Oct 2026",
    },
    blank: {
      name: "", type: "", action: "", title: "", description: "",
      idea: "", look: "bold", pages: ["home", "services", "about", "contact"], features: [],
      sections: ["hero", "services", "quote", "cta"],
      labels: {}, nav: {}, section: ["On this site", ["Your offer", "Show visitors what you do"], ["Your story", "Share what makes it yours"], ["Get in touch", "Give visitors a next step"]],
      stats: [["10+", "Years of experience"], ["500+", "Happy customers"], ["100%", "Focused on quality"]],
      tiers: [["Starter", "$99", "Essential package to get going"], ["Standard", "$249", "Most popular option for clients", true], ["Custom", "Let’s talk", "Tailored to your exact scope"]],
      faqs: ["How do we get started?", "What is included in your service?", "How quickly can we expect a reply?"],
      secondary: "Learn more", quote: ["A short quote from a happy customer goes here.", "Customer name"],
      cta: "A clear invitation to get in touch.", address: "Your address · Opening hours",
    },
  };

  // [label, what the person sees, what the agent is asked to build]
  const featureChoices = {
    form: ["Enquiry form", "Visitors send a message from the site.", "Build an enquiry form with labelled fields and success and failure states. Place it on Contact if selected, or on Home otherwise."],
    faq: ["FAQ accordion", "Questions that open to show their answers.", "Build a keyboard-accessible FAQ accordion with editable questions and answers."],
    booking: ["External booking", "A button to your booking service.", "Link to the supplied external booking service. If its URL is missing, mark it for setup."],
    timetable: ["Timetable", "Classes or opening times you edit in Pinegrow.", "Make the timetable editable in Pinegrow. Treat it as a static schedule and label example times."],
    pricing: ["Pricing / comparison table", "Clear tiers or packages visitors can compare.", "Build a responsive pricing or package comparison section with clear inclusions and Content panel fields."],
    lightbox: ["Gallery lightbox", "Photos open large, one after another.", "Provide a keyboard-accessible lightbox with meaningful alternative text for the photos."],
    map: ["Map & directions", "How to get there, with a map link.", "Add written directions and a link to a map for the supplied address."],
    newsletter: ["Newsletter signup", "Collect emails with your mailing service.", "Connect a supplied signup provider or document that setup as pending."],
    menu: ["Menu download", "A link to a PDF menu or price list.", "Add a clearly labelled link to a user-supplied menu file. Mark the link as pending if there is no file."],
    filters: ["Category filters", "Filter a list of work or products.", "Add accessible client-side filters to the listing with visible active and empty states."],
    social: ["Social links", "Links to your social profiles.", "Add links to confirmed social profiles and keep unconfirmed links out of production navigation."],
    darkmode: ["Live theme switcher", "Let visitors toggle light and dark appearance.", "Add an accessible light/dark appearance toggle using the kit's design tokens and respecting system preference."],
  };

  const purposes = {
    client: "One website for me or my client. Tailor it to this business.",
    agency: "A reusable base for future client sites. Document how to replace the sample content and reuse the designs and blocks.",
    template: "A kit to distribute or sell. Include populated examples, a clean starter and buyer documentation. Record asset sources and redistribution rights.",
  };
  const deliveryOptions = {
    later: "Hosting and form provider undecided. Document how to connect and test a provider.",
    netlify: "Prepare the enquiry form for Netlify Forms. Include setup and a submission test.",
    external: "Prepare the enquiry form for a separate form service. Leave the endpoint for the user to configure and document a submission test.",
  };

  // --- WCAG AA color math for custom brand palette generation ---
  function normalizeHex(raw) {
    const clean = (raw || "").trim().replace(/^#/, "");
    if (/^[0-9a-f]{3}$/i.test(clean)) {
      return "#" + clean.split("").map((c) => c + c).join("").toLowerCase();
    }
    if (/^[0-9a-f]{6}$/i.test(clean)) {
      return "#" + clean.toLowerCase();
    }
    return null;
  }
  function hexToRgb(hex) {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function rgbToHex(r, g, b) {
    const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
    return "#" + [clamp(r), clamp(g), clamp(b)].map((v) => v.toString(16).padStart(2, "0")).join("");
  }
  function mixHex(hexA, hexB, weightA) {
    const a = hexToRgb(hexA);
    const b = hexToRgb(hexB);
    return rgbToHex(
      a[0] * weightA + b[0] * (1 - weightA),
      a[1] * weightA + b[1] * (1 - weightA),
      a[2] * weightA + b[2] * (1 - weightA),
    );
  }
  function luminance(hex) {
    const [r, g, b] = hexToRgb(hex).map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  function contrastRatio(hexA, hexB) {
    const l1 = luminance(hexA);
    const l2 = luminance(hexB);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }
  function pickTextOn(bgHex) {
    const light = "#ffffff";
    const dark = "#111418";
    return contrastRatio(bgHex, light) >= contrastRatio(bgHex, dark) ? light : dark;
  }
  function deriveBrandPalette(brandHex, surface) {
    const valid = normalizeHex(brandHex) || "#1f66c2";
    let page, ink, band, onBand, primary = valid;
    if (surface === "dark") {
      page = mixHex(valid, "#0e1116", 0.08);
      ink = "#f2f5f7";
      band = mixHex(valid, "#171c24", 0.16);
      onBand = "#f2f5f7";
      // Ensure accent pops on dark page
      if (contrastRatio(primary, page) < 4.5) {
        primary = mixHex(valid, "#ffffff", 0.55);
      }
    } else if (surface === "warm") {
      page = mixHex(valid, "#faf6ef", 0.05);
      ink = mixHex(valid, "#1e1a17", 0.12);
      band = mixHex(valid, "#221e1b", 0.22);
      onBand = "#faf6ef";
      if (contrastRatio(primary, page) < 3.2) {
        primary = mixHex(valid, "#1e1a17", 0.68);
      }
    } else {
      page = mixHex(valid, "#f8fafc", 0.04);
      ink = mixHex(valid, "#111827", 0.14);
      band = mixHex(valid, "#0f172a", 0.24);
      onBand = "#f8fafc";
      if (contrastRatio(primary, page) < 3.2) {
        primary = mixHex(valid, "#0f172a", 0.68);
      }
    }
    const onPrimary = pickTextOn(primary);
    return [page, ink, primary, band, onBand, onPrimary];
  }

  // --- App state ---
  const custom = { pages: [], features: [] };
  let look = "bold";
  let palette = 0;
  let activeMood = "all";
  let tone = "auto";
  let brandColor = ""; // empty means using direction's curated palette
  let brandSurface = "light";
  let step = clientMode ? "look" : "business";
  let reached = clientMode ? 1 : 0;
  let device = "desktop";
  let pickedFolder = "";
  let promptText = "";
  let manualPromptEdit = false;

  const fromText = (tag, text, className) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    element.textContent = text;
    return element;
  };

  function activeColors(key, paletteIndex) {
    if (key === look && brandColor) {
      return deriveBrandPalette(brandColor, brandSurface);
    }
    return looks[key].palettes[paletteIndex][1].split(" ");
  }

  function activeTypography(key) {
    const pairId = value("font-pair");
    if (pairId && pairId !== "auto") {
      const pair = fontPairings.find((p) => p.id === pairId);
      if (pair) {
        return {
          fonts: { display: pair.display, sans: pair.sans, ...(pair.mono ? { mono: pair.mono } : {}) },
          weight: pair.weight,
          tracking: pair.tracking,
        };
      }
    }
    const dir = looks[key];
    return { fonts: dir.fonts, weight: dir.weight, tracking: dir.tracking };
  }

  function renderMoodBar() {
    field("moods").replaceChildren(...moods.map(([id, label]) => {
      const btn = fromText("button", label, "pill-btn");
      btn.type = "button";
      btn.dataset.mood = id;
      btn.setAttribute("aria-pressed", String(id === activeMood));
      return btn;
    }));
  }

  function renderTonePills() {
    field("tones").replaceChildren(...tones.map(([id, label]) => {
      const btn = fromText("button", label, "pill-btn");
      btn.type = "button";
      btn.dataset.tone = id;
      btn.setAttribute("aria-pressed", String(id === tone));
      return btn;
    }));
  }

  function renderFontSelect() {
    field("font-pair").replaceChildren(...fontPairings.map((p) => {
      const opt = fromText("option", p.label);
      opt.value = p.id;
      return opt;
    }));
  }

  function renderPageChoices(labels, checked) {
    field("pages").replaceChildren(...Object.keys(pageChoices).map((key) => {
      const label = fromText("label", "", "choice");
      const input = document.createElement("input");
      input.type = "checkbox";
      input.value = key;
      input.checked = key === "home" || checked.includes(key);
      input.disabled = key === "home";
      label.append(input, document.createTextNode(labels[key] || pageChoices[key]));
      return label;
    }));
  }

  function renderSectionChoices(checked) {
    field("sections").replaceChildren(...Object.entries(sectionChoices).map(([key, title]) => {
      const label = fromText("label", "", "choice");
      const input = document.createElement("input");
      input.type = "checkbox";
      input.value = key;
      input.checked = key === "hero" || checked.includes(key);
      input.disabled = key === "hero";
      label.append(input, document.createTextNode(title));
      return label;
    }));
  }

  function renderMultiStarterChoices(checked) {
    field("multi-starters").replaceChildren(...Object.entries(multiStarterChoices).map(([key, title]) => {
      const label = fromText("label", "", "choice");
      const input = document.createElement("input");
      input.type = "checkbox";
      input.value = key;
      input.checked = checked.includes(key);
      label.append(input, document.createTextNode(title));
      return label;
    }));
  }

  function renderFeatureChoices(checked) {
    field("features").replaceChildren(...Object.entries(featureChoices).map(([key, [title, help]]) => {
      const label = fromText("label", "", "choice");
      const input = document.createElement("input");
      input.type = "checkbox";
      input.value = key;
      input.checked = checked.includes(key);
      const text = fromText("span", "", "choice-text");
      text.append(fromText("strong", title), fromText("small", help));
      label.append(input, text);
      return label;
    }));
  }

  // Homepage concept markup shared by large preview and direction thumbnails.
  const siteMarkup = `
    <div class="s-header">
      <span class="s-brand" data-fill="name"></span>
      <span class="s-nav" data-fill="nav"></span>
      <span class="s-hcta" data-fill="action"></span>
      <span class="s-menu"><i></i><i></i><i></i></span>
    </div>
    <div class="s-hero">
      <div class="s-copy">
        <p class="s-eyebrow" data-fill="type"></p>
        <p class="s-title" data-fill="title"></p>
        <p class="s-lead" data-fill="description"></p>
        <div class="s-actions">
          <span class="s-btn"><span data-fill="action"></span><span>→</span></span>
          <span class="s-link" data-fill="secondary"></span>
        </div>
      </div>
      <div class="s-photo" data-photo="photo"><img alt="" decoding="async"></div>
      <div class="s-mockup" aria-hidden="true">
        <div class="s-mockup-bar"><i></i><i></i><i></i></div>
        <div class="s-mockup-body">
          <div class="s-mockup-nav"><span></span><span></span><span></span><span></span></div>
          <div class="s-mockup-main">
            <div class="s-mockup-metric">
              <div class="s-mockup-card"><b>99.9%</b><small>Active status</small></div>
              <div class="s-mockup-card"><b>2.4k</b><small>Monthly reach</small></div>
            </div>
            <div class="s-mockup-bars">
              <i style="height:38%"></i><i style="height:56%"></i><i style="height:48%"></i>
              <i style="height:82%"></i><i style="height:64%"></i><i style="height:94%"></i>
            </div>
          </div>
        </div>
      </div>
      <span class="s-sticker">Say hello!</span>
      <span class="s-special"><small>Today</small><b data-fill="special"></b><span data-fill="specialDetail"></span></span>
      <span class="s-card"><b data-fill="cta"></b><span data-fill="address"></span><span class="s-card-link"><span data-fill="action"></span> →</span></span>
    </div>
    <div class="s-services" data-sec="services">
      <p class="s-section-title" data-fill="sectionTitle"></p>
      <div class="s-items" data-fill="items"></div>
      <div class="s-photo s-detail" data-photo="detail"><img alt="" decoding="async"></div>
    </div>
    <div class="s-stats" data-sec="stats" data-fill="stats"></div>
    <div class="s-pricing" data-sec="pricing">
      <p class="s-section-title">Simple options</p>
      <div class="s-tiers" data-fill="tiers"></div>
    </div>
    <div class="s-quote" data-sec="quote"><p data-fill="quote"></p><cite data-fill="quoteBy"></cite></div>
    <div class="s-faq" data-sec="faq">
      <p class="s-section-title">Common questions</p>
      <div class="s-faq-list" data-fill="faqs"></div>
    </div>
    <div class="s-cta" data-sec="cta">
      <p class="s-cta-title" data-fill="cta"></p>
      <span class="s-btn"><span data-fill="action"></span><span>→</span></span>
    </div>
    <div class="s-footer">
      <span class="s-brand" data-fill="name"></span>
      <span class="s-address" data-fill="address"></span>
      <span class="s-fnav" data-fill="nav"></span>
      <span class="s-copyright">© 2026 <span data-fill="name"></span></span>
    </div>`;

  function createSite(owner) {
    const site = document.createElement("div");
    site.className = "site";
    site.innerHTML = siteMarkup;
    owner.replaceChildren(site);
    return site;
  }

  function fillSite(site, content, key, paletteIndex, shownDevice, isThumb = false) {
    const colors = activeColors(key, paletteIndex);
    const typo = key === look ? activeTypography(key) : { fonts: looks[key].fonts, weight: looks[key].weight, tracking: looks[key].tracking };
    ["page", "ink", "accent", "band", "on-band", "on-accent"].forEach((name, i) => {
      site.style.setProperty(`--${name}`, colors[i]);
    });
    site.style.setProperty("--display", fontStack(typo.fonts.display));
    site.style.setProperty("--text", fontStack(typo.fonts.sans));
    site.style.setProperty("--mono", fontStack(typo.fonts.mono || typo.fonts.sans));
    site.style.setProperty("--dw", typo.weight);
    site.style.setProperty("--tracking", typo.tracking);
    site.dataset.look = key;
    site.dataset.device = shownDevice;
    const corners = radio("corners");
    const density = radio("density");
    if (!isThumb && corners && corners !== "auto") {
      site.dataset.corners = corners;
    } else {
      delete site.dataset.corners;
    }
    if (!isThumb && density && density !== "auto") {
      site.dataset.density = density;
    } else {
      delete site.dataset.density;
    }

    const activeSections = isThumb ? ["hero", "services"] : content.sections;
    site.querySelectorAll("[data-sec]").forEach((el) => {
      el.hidden = !activeSections.includes(el.dataset.sec);
    });

    site.querySelectorAll("[data-fill]").forEach((element) => {
      const fillKey = element.dataset.fill;
      const text = content[fillKey];
      if (fillKey === "nav") {
        element.replaceChildren(...text.map((label) => fromText("span", label)));
      } else if (fillKey === "items") {
        element.replaceChildren(...text.map(([title, detail], i) => {
          const item = fromText("div", "", "s-item");
          item.append(fromText("i", String(i + 1).padStart(2, "0"), "s-num"), fromText("b", title), fromText("span", detail));
          return item;
        }));
      } else if (fillKey === "stats") {
        element.replaceChildren(...text.map(([num, label]) => {
          const stat = fromText("div", "", "s-stat");
          stat.append(fromText("b", num), fromText("span", label));
          return stat;
        }));
      } else if (fillKey === "tiers") {
        element.replaceChildren(...text.map(([name, price, desc, featured]) => {
          const tier = fromText("div", "", featured ? "s-tier is-featured" : "s-tier");
          tier.append(fromText("small", name), fromText("strong", price), fromText("span", desc));
          return tier;
        }));
      } else if (fillKey === "faqs") {
        element.replaceChildren(...text.map((q) => fromText("div", q, "s-faq-item")));
      } else {
        element.textContent = text;
      }
    });
    site.querySelectorAll("[data-photo]").forEach((figure) => {
      const photo = content[figure.dataset.photo];
      const image = figure.querySelector("img");
      figure.classList.toggle("is-empty", !photo);
      image.hidden = !photo;
      if (photo && image.getAttribute("src") !== photo.path) {
        image.src = photo.path;
      }
      figure.style.setProperty("--focus", photo?.position || "50% 50%");
    });
    site.querySelector(".s-services").classList.toggle("has-detail", Boolean(content.detail));
  }

  function siteContent(starter, pages, sections) {
    const isSingle = radio("site-type") === "single";
    const nav = isSingle
      ? sections.filter((id) => id !== "hero" && id !== "cta").map((id) => sectionChoices[id].split(" / ")[0])
      : pages.filter((id) => id !== "home").map((id) => starter.nav[id] || starter.labels[id] || pageChoices[id]).concat(custom.pages);
    const [sectionTitle, ...items] = starter.section;
    const customName = value("biz-name");
    const customTagline = value("biz-tagline");
    return {
      name: customName || starter.name || "Your business",
      type: starter.type || "Kind of business",
      title: customTagline || starter.title || "Your homepage headline",
      description: starter.description || "Introduce the business and give visitors a clear next step.",
      action: starter.action || "Get in touch",
      secondary: starter.secondary,
      nav: nav.slice(0, 4),
      sectionTitle,
      items,
      stats: starter.stats,
      tiers: starter.tiers,
      faqs: starter.faqs,
      sections,
      special: items[0][0],
      specialDetail: items[0][1],
      quote: starter.quote[0],
      quoteBy: starter.quote[1],
      cta: starter.cta,
      address: starter.address,
      photo: starter.photo,
      detail: starter.detail,
    };
  }

  function renderLookButtons() {
    field("looks").replaceChildren(...Object.entries(looks).map(([key, direction]) => {
      const button = fromText("button", "", "look");
      button.type = "button";
      button.dataset.look = key;
      const thumb = fromText("span", "", "look-thumb");
      thumb.setAttribute("aria-hidden", "true");
      createSite(thumb);
      const text = fromText("span", "", "look-text");
      text.append(fromText("strong", direction.name));
      button.append(thumb, text);
      return button;
    }));
  }

  function startFrom(key) {
    const starter = starters[key];
    look = starter.look;
    palette = 0;
    brandColor = "";
    field("brand-clear").hidden = true;
    renderPageChoices(starter.labels, starter.pages);
    renderSectionChoices(starter.sections || ["hero", "services", "quote", "cta"]);
    renderFeatureChoices(starter.features);
  }

  function showStep(next, moveFocus = false) {
    if (clientMode) {
      next = "look";
    }
    step = next;
    reached = Math.max(reached, steps.indexOf(step));
    root.dataset.step = step;
    root.querySelectorAll("[data-step]").forEach((button) => {
      const index = steps.indexOf(button.dataset.step);
      button.setAttribute("aria-pressed", String(button.dataset.step === step));
      button.classList.toggle("is-done", index < reached && button.dataset.step !== step);
    });
    root.querySelectorAll("[data-panel]").forEach((panel) => { panel.hidden = panel.dataset.panel !== step; });
    field("prompt-view").hidden = step !== "handoff";
    const previewView = field("preview-view");
    if (step === "handoff") {
      root.querySelector(".handoff-side").prepend(previewView);
    } else {
      root.querySelector(".studio-stage").prepend(previewView);
    }
    root.querySelector(".studio-controls").scrollTop = 0;
    if (moveFocus && !clientMode) {
      root.querySelector(`[data-step="${step}"]`).focus();
    }
    fitPreview();
  }

  function renderCustom(group) {
    const items = custom[group].map((label, index) => {
      const chip = fromText("span", label, "token");
      const remove = fromText("button", "×");
      remove.type = "button";
      remove.dataset.remove = group;
      remove.dataset.index = index;
      remove.setAttribute("aria-label", `Remove ${label}`);
      chip.append(remove);
      return chip;
    });
    field(`custom-${group}`).replaceChildren(...items);
  }

  const mode = () => radio("mode") || "new";
  const ownBusiness = () => mode() === "existing" || Boolean(value("notes")) || Boolean(value("biz-name")) || Boolean(value("biz-tagline"));
  const isExampleBusiness = (starter) => Boolean(starter.type) && !ownBusiness();

  function pageLabels(starter) {
    return ownBusiness() ? pageChoices : { ...pageChoices, ...starter.labels };
  }

  function renderLookStep(content) {
    const direction = looks[look];
    root.querySelectorAll("button[data-mood]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.mood === activeMood));
    });
    root.querySelectorAll("button[data-look]").forEach((button) => {
      const key = button.dataset.look;
      const visible = activeMood === "all" || looks[key].moods.includes(activeMood);
      button.hidden = !visible;
      button.setAttribute("aria-pressed", String(key === look));
      if (visible) {
        fillSite(button.querySelector(".site"), content, key, key === look ? palette : 0, "desktop", true);
      }
    });
    field("palettes").replaceChildren(...direction.palettes.map(([name], index) => {
      const button = fromText("button", "", "palette");
      button.type = "button";
      button.dataset.palette = index;
      button.setAttribute("aria-pressed", String(!brandColor && index === palette));
      const dots = fromText("span", "", "palette-dots");
      dots.setAttribute("aria-hidden", "true");
      const pal = looks[look].palettes[index][1].split(" ");
      dots.append(...[0, 2, 3, 1].map((i) => {
        const dot = fromText("span", "");
        dot.style.background = pal[i];
        return dot;
      }));
      button.append(dots, fromText("span", name));
      return button;
    }));
    field("brand-clear").hidden = !brandColor;
    if (brandColor) {
      field("brand-color").value = brandColor;
      field("brand-hex").value = brandColor;
    }
    write("look-summary", direction.summary);
    const typo = activeTypography(look);
    const fonts = field("fonts");
    fonts.replaceChildren(fromText("span", "Headings "), document.createTextNode(typo.fonts.display),
      fromText("span", " · Text "), document.createTextNode(typo.fonts.sans));
    if (typo.fonts.mono) {
      fonts.append(fromText("span", " · Labels "), document.createTextNode(typo.fonts.mono));
    }
    const strategy = value("design-strategy");
    const designsNote = strategy === "1-design"
      ? "The kit gets 1 saved design matching your chosen colours and fonts."
      : strategy === "3-moods"
        ? "The kit gets 3 distinct saved designs (Light, Dark, and Brand) with varied font pairings."
        : "The kit gets 3 saved designs: your colours first, then two complementary palettes.";
    write("designs-note", designsNote);
  }

  function renderPreview(starter, pages, sections) {
    const content = siteContent(starter, pages, sections);
    const preview = field("preview");
    const site = preview.firstElementChild || createSite(preview);
    fillSite(site, content, look, palette, shownDevice(), false);
    root.querySelectorAll("button[data-device-choice]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.deviceChoice === device));
    });
    const palName = brandColor ? `Custom (${brandColor})` : looks[look].palettes[palette][0];
    write("look-status", `${looks[look].name} · ${palName}`);
    renderLookStep(content);
  }

  function describePhotoFolder() {
    const path = value("image-folder");
    if (!path) {
      return "Use my own photos. Ask for the local folder path if it is missing.";
    }
    const folder = JSON.stringify(path);
    if (path === pickedFolder) {
      return `Use my own photos from the selected folder ${folder}. Look for it inside the agent’s workspace. Ask for the full path if the folder is elsewhere. Map suitable images to placements and identify gaps.`;
    }
    return `Use my own photos from this local path: ${folder}. Resolve a relative path from the project workspace. Map suitable images to placements and identify gaps.`;
  }

  function collectWarnings(starter) {
    const warnings = [];
    if (mode() === "existing" && !value("website-url")) {
      warnings.push("Current website selected, but no URL is entered yet.");
    }
    if (value("images") === "local" && !value("image-folder")) {
      warnings.push("“Use my own photos” is selected, but no folder path is set.");
    }
    if (!isExampleBusiness(starter) && mode() === "new" && !value("notes") && !value("biz-name")) {
      warnings.push("No business name or description yet — the agent will ask before building.");
    }
    return warnings;
  }

  function makePrompt({ starter, pages, sections, features, buildLibrary, framework, wordpress }) {
    const bundledSupport = framework === "tailwind" && !wordpress;
    const delivery = value("delivery");
    const publishing = wordpress ? "WordPress hosting to be decided." : "Static hosting to be decided.";
    const imageOptions = {
      placeholder: "Use replaceable placeholders. List the photos to replace and their intended aspect ratios.",
      local: describePhotoFolder(),
      generated: "Generate the needed images with an available image-generation tool. Keep photographic style and cropping consistent, and identify any missing assets.",
      stock: "Find suitable photographs on Unsplash. Verify usage rights and record the source URL and photographer for each selected image.",
    };
    const direction = looks[look];
    const typo = activeTypography(look);
    const activePalColors = activeColors(look, palette);
    const activePalName = brandColor ? `Brand (${brandColor})` : direction.palettes[palette][0];
    const strategy = value("design-strategy");
    const designCount = strategy === "1-design" ? 1 : 3;
    const url = value("website-url");
    const plannedDomain = value("domain");
    const liveDomain = mode() === "existing" ? url : plannedDomain;
    const bizName = value("biz-name");
    const bizTagline = value("biz-tagline");
    const language = value("language") || "English";
    const references = value("references");
    const extra = value("extra");
    const isSingle = radio("site-type") === "single";
    const purpose = value("purpose");
    const multiStarters = purpose !== "client"
      ? selected("multi-starters").map((k) => multiStarterChoices[k])
      : [];
    const example = isExampleBusiness(starter);

    let business;
    if (mode() === "existing") {
      business = url
        ? `${bizName ? `${bizName} (` : ""}${url}${bizName ? ")" : ""}`
        : `${bizName || "The business on the user’s current website"} (ask for its address)`;
    } else if (example) {
      business = `${starter.name} (${starter.type}), a sample business`;
    } else {
      business = bizName || (value("notes") ? "The business described in the notes" : "The user’s business (ask about it)");
    }

    const redesignNotes = [];
    if (mode() === "existing") {
      redesignNotes.push(field("keep-copy").checked
        ? "Keep existing facts and copy where they work, tightening clarity."
        : "Rewrite and sharpen the copy for clarity and conversion.");
      redesignNotes.push(field("keep-brand").checked
        ? "Respect the current site’s brand colors and identity where possible."
        : "Apply the fresh visual direction and palette specified below.");
      redesignNotes.push(field("keep-structure").checked
        ? "Keep the current page structure and navigation."
        : "Reorganize pages and navigation to better serve visitors.");
    }

    const concept = example ? [
      `Kind of business: ${starter.type}`,
      `Main visitor action: ${starter.action}`,
      `Homepage headline: ${bizTagline || starter.title}`,
      `Homepage introduction: ${starter.description}`,
    ] : [
      ...(bizName ? [`Business name: ${bizName}`] : []),
      ...(bizTagline ? [`Homepage headline / tagline: ${bizTagline}`] : []),
      ...(mode() === "existing" ? [`Current website: Read it first. ${redesignNotes.join(" ")} Reuse its photos only if the user confirms they may.`] : []),
      "Work out the kind of business, the main visitor action, the homepage headline and the introduction from what the user supplied. Ask only if it is unclear.",
    ];

    const styleTweaks = [];
    const corners = radio("corners");
    const density = radio("density");
    if (corners === "sharp") styleTweaks.push("Use sharp, crisp 0px corners throughout.");
    if (corners === "soft") styleTweaks.push("Use soft rounded cards and pill-shaped primary buttons.");
    if (density === "spacious") styleTweaks.push("Use extra-generous section padding and open breathing room.");
    if (density === "compact") styleTweaks.push("Keep vertical rhythm tight and information-dense.");
    const photoStyle = value("photo-style");
    if (photoStyle !== "auto" && photoStyleDescriptions[photoStyle]) {
      styleTweaks.push(`Imagery direction: ${photoStyleDescriptions[photoStyle]}`);
    }
    if (tone !== "auto" && toneDescriptions[tone]) {
      styleTweaks.push(`Tone of voice: ${toneDescriptions[tone]}`);
    }
    if (references) {
      styleTweaks.push(`Design references: ${references}`);
    }

    const featureLines = features.map((key) => `- ${featureChoices[key][0]}: ${featureChoices[key][2]}`)
      .concat(custom.features.map((feature) => `- Custom feature: ${feature}`));

    const fontLines = [
      `- display: ${typo.fonts.display}, headings at weight ${typo.weight}`,
      `- sans: ${typo.fonts.sans}`,
      ...(typo.fonts.mono ? [`- mono: ${typo.fonts.mono}`] : []),
    ];

    let savedDesignLines;
    if (strategy === "1-design") {
      savedDesignLines = [
        `Build 1 saved design (${activePalName}) using the Color roles and Fonts above.`,
      ];
    } else if (strategy === "3-moods") {
      savedDesignLines = [
        `Make ${activePalName} (the colors and fonts above) the active design, and add 2 genuinely distinct saved designs with complementary moods and their own Google Font pairings (for example: a dark mode design and a crisp editorial or brand-tinted alternative). Keep the same color role names across all 3 designs.`,
      ];
    } else {
      const otherPalettes = brandColor
        ? [
          `- Dark: ${colorRoles.map((role, i) => `${role} ${deriveBrandPalette(brandColor, "dark")[i]}`).join(", ")}`,
          `- Alternate: ${colorRoles.map((role, i) => `${role} ${deriveBrandPalette(brandColor, brandSurface === "warm" ? "light" : "warm")[i]}`).join(", ")}`,
        ]
        : direction.palettes.map(([name], index) => [name, index]).filter(([, index]) => index !== palette)
          .map(([name, index]) => `- ${name}: ${colorRoles.map((role, i) => `${role} ${direction.palettes[index][1].split(" ")[i]}`).join(", ")}`);
      savedDesignLines = [
        `Make ${activePalName} (the colors above) the active design, and add these two:`,
        ...otherPalettes,
      ];
    }

    const pageScopeText = isSingle
      ? `${business}: Single-page site (Home with section navigation)`
      : `${business}: ${list(pages)}`;

    return [
      `Build an editable Pinegrow website kit from this brief with the pinegrow-website-kit skill (v${skillVersion} or later). The brief answers the skill’s questions, so ask only about what is missing.`,
      ...(agentMode ? [
        "",
        "# Skill version check",
        `- If the workspace has a kit-builder folder with SKILL.md, use it directly. Otherwise check the \`version\` field in your installed pinegrow-website-kit SKILL.md: if it is missing or older than ${skillVersion}, tell the user that v${skillVersion} is available and ask whether you may download ${skillZip} and replace the installed skill folder before building. If they decline or you are offline, continue with the installed version and note anything unsupported.`,
      ] : [
        "",
        "# Setup",
        "- If the workspace has a kit-builder folder with SKILL.md, use it and skip the rest of this setup.",
        `- If the pinegrow-website-kit skill is already installed, check the \`version\` field in its SKILL.md. If it is ${skillVersion} or newer, use it and skip the rest of this setup.`,
        `- If the installed skill is older than ${skillVersion} (or has no \`version\` field), tell the user that pinegrow-website-kit v${skillVersion} is available from https://github.com/Pinegrow/pinegrow-website-kit and ask whether you may download ${skillZip} (about 500 KB) and replace the installed skill folder. Wait for their answer. If they decline or you are offline, continue with the installed version and note anything unsupported.`,
        "- If the skill is not installed yet, tell the user that this needs the free Pinegrow kit-builder skill from https://github.com/Pinegrow/pinegrow-website-kit and ask whether you may download it (about 500 KB). Wait for their answer.",
        `- If they agree, download ${skillZip} and unzip it. It holds the skill folder pinegrow-website-kit.`,
        "- Ask whether to install it for later kits by copying that folder into your skills folder (Claude Code: ~/.claude/skills, Codex: ~/.codex/skills). If they decline, use it from where you unzipped it.",
        "- Read its SKILL.md and follow it with the brief below.",
      ]),
      ...(bundledSupport ? [] : ["The bundled skill covers Tailwind CSS static kits. Check whether your Pinegrow workflow supports the build target below and use that workflow when available. If it is unavailable, explain what is missing before substituting another framework or output."]),
      "",
      "# Kit brief",
      `Purpose: ${purposes[purpose]}`,
      `Businesses and pages: ${pageScopeText}`,
      ...(liveDomain ? [`Domain: ${liveDomain}`] : []),
      ...(multiStarters.length ? [`Starter homepages: Include dedicated starter home pages for: ${list(multiStarters)} (plus index-blank.html).`] : []),
      `Language: ${language}`,
      `CSS: ${frameworks[framework]}`,
      `WordPress: ${wordpress ? "yes (block theme)" : "no"}`,
      `Designs: ${designCount}`,
      `Block library: ${buildLibrary ? "yes" : "no"}`,
      `Publishing: ${publishing}${features.includes("form") ? ` ${deliveryOptions[delivery]}` : ""}`,
      `Images: ${imageOptions[value("images")]}`,
      "",
      "## Concept",
      ...concept,
      `Visual direction: ${direction.name}. ${direction.brief}`,
      ...styleTweaks,
      ...(starter.idea && example ? [`Idea: ${starter.idea}`] : []),
      "",
      "## Color roles",
      `The active saved design, ${activePalName}. Add surface, muted and line to fit, and check WCAG AA contrast.`,
      ...colorRoles.map((role, i) => `- ${role}: ${activePalColors[i]}`),
      "",
      "## Fonts",
      strategy === "3-moods" ? "Google Fonts for the active design (vary pairings across the other two saved designs)." : "Google Fonts, the same in every saved design.",
      ...fontLines,
      "",
      "## Saved designs",
      ...savedDesignLines,
      "",
      isSingle ? "## Homepage sections (single-page site)" : "## Pages & homepage sections",
      ...(isSingle
        ? ["- Single-page layout with anchor links in the header and footer.", ...sections.map((s) => `- Section: ${sectionChoices[s]}`)]
        : [...pages.map((page) => `- Page: ${page}`), `- Homepage sections: ${sections.map((s) => sectionChoices[s]).join(" → ")}`]),
      "",
      "## Page structure and block library",
      "Plan the sections and page layouts from the site goals, page list, features and visual direction. Choose the content hierarchy and composition for each page.",
      buildLibrary
        ? "For every distinct section used anywhere on the site, design the version used on the page and two genuinely different layout alternatives. Keep each version self-contained and editable in Pinegrow’s Content panel. Put all versions in named categories in the Pinegrow Insert panel, using the shared designs and styles."
        : "Create the sections directly in the pages with the appropriate Pinegrow annotations and shared components. The brief opts out of generating a separate block library, so leave the library and its source collection out of this build.",
      "",
      ...(wordpress ? [
        "## WordPress export",
        "Configure the Pinegrow project for WordPress block-theme export and provide the installable theme. Include templates and styles and make applicable content editable in the WordPress Site Editor. Document how to re-export and verify installation, the Site Editor and the front end when a WordPress test site is available. Report any remaining verification.",
        "",
      ] : []),
      "## Features and integrations",
      ...(featureLines.length ? featureLines : ["- No additional site behavior requested."]),
      ...(features.includes("form") ? [] : ["- Use contact details wherever a contact section or page is needed. Add a form only if it was explicitly requested as a custom feature."]),
      "",
      "## Favicon and social sharing",
      mode() === "existing"
        ? "- Favicon: Reuse the existing site’s SVG/PNG favicon or derive it from its brand logo. Provide images/favicon.svg (when vector), images/favicon.png (32×32) and images/apple-touch-icon.png (180×180), and link them in every page’s <head>."
        : value("images") === "generated"
          ? "- Favicon: Create a crisp geometric images/favicon.svg in the active design’s primary/on-primary colors, or generate a bold 1:1 icon into source/images/favicon.png and run kit.py optimize for images/favicon.png (32×32) and images/apple-touch-icon.png (180×180). Link them in every page’s <head>."
          : "- Favicon: Create a crisp geometric images/favicon.svg (or derive from a supplied logo) plus images/favicon.png (32×32) and images/apple-touch-icon.png (180×180), and link them in every page’s <head>.",
      liveDomain
        ? `- Open Graph & Twitter Card: Create a 1200×630 JPG social preview image (source/images/og-image.png → website/images/og-image.jpg via kit.py optimize). Add per-page <meta name="description">, og:type, og:site_name, og:title, og:description, og:locale, og:image (1200×630), og:image:alt and twitter:card="summary_large_image", and run kit.py domain with ${liveDomain} so canonical, og:url and og:image use absolute URLs.`
        : "- Open Graph & Twitter Card: Create a 1200×630 JPG social preview image (source/images/og-image.png → website/images/og-image.jpg via kit.py optimize). Add per-page <meta name=\"description\">, og:type, og:site_name, og:title, og:description, og:locale, og:image (images/og-image.jpg, 1200×630), og:image:alt and twitter:card=\"summary_large_image\". Note in README.md to run kit.py domain <kit> https://your-domain.com before publishing so social URLs are absolute.",
      "",
      "## Notes",
      value("notes") || (example
        ? "Use the sample business above, and label its content as sample content."
        : "No notes about the business. Ask for the facts the site needs, and label sample content."),
      ...(extra ? ["", "## Extra instructions", extra] : []),
      "",
      `Write all visible copy, labels, dates and currency in ${language}. Save the brief as KIT-BRIEF.md. Build shared header and footer components across the saved designs. Make text, images and repeated entries editable in Pinegrow’s Content panel.`,
      "Use supplied facts and label missing production content. Run the kit checker and report deployment or form setup, asset replacement and any remaining Pinegrow compilation or editor verification. Ask only about missing information that changes the build.",
    ].join("\n");
  }

  function renderBrief(text) {
    const nodes = [];
    let listElement = null;
    for (const line of text.split("\n")) {
      if (line.startsWith("- ")) {
        if (!listElement) {
          listElement = document.createElement("ul");
          nodes.push(listElement);
        }
        const item = fromText("li", "");
        const color = line.match(/^- ([a-z-]+): (#[0-9a-f]{6})$/i);
        if (color) {
          const chip = fromText("span", "", "color-chip");
          chip.style.setProperty("--chip", color[2]);
          item.append(chip, fromText("b", color[1]), document.createTextNode(` ${color[2]}`));
        } else {
          item.textContent = line.slice(2);
        }
        listElement.append(item);
        continue;
      }
      listElement = null;
      if (!line) continue;
      if (line.startsWith("## ")) {
        nodes.push(fromText("h4", line.slice(3)));
      } else if (line.startsWith("# ")) {
        nodes.push(fromText("h3", line.slice(2)));
      } else {
        const fact = line.match(/^([A-Z][A-Za-z ]{1,30}): (.+)$/);
        if (fact) {
          const p = fromText("p", "", "brief-fact");
          p.append(fromText("b", `${fact[1]}: `), document.createTextNode(fact[2]));
          nodes.push(p);
        } else {
          nodes.push(fromText("p", line));
        }
      }
    }
    field("brief").replaceChildren(...nodes);
  }

  function render() {
    const starter = starters[value("starter")];
    const pickedPages = selected("pages");
    const pickedSections = selected("sections");
    const pickedFeatures = selected("features");
    const labels = pageLabels(starter);
    field("pages").querySelectorAll("input").forEach((input) => { input.nextSibling.textContent = labels[input.value]; });
    const pages = Array.from(new Set(pickedPages.map((key) => labels[key]).concat(custom.pages)));
    const existing = mode() === "existing";
    const isSingle = radio("site-type") === "single";

    field("existing-group").hidden = !existing;
    field("domain-field").hidden = existing;
    field("multipage-group").hidden = isSingle;
    field("starters-group").hidden = value("purpose") === "client";

    field("notes").placeholder = existing
      ? "What should change, and anything the site doesn’t say: new services, prices, tone."
      : "What the business does, who it is for, and facts like address, opening hours and prices.";
    write("notes-help", existing
      ? "The agent works out the rest from your current website."
      : starter.type
        ? ownBusiness()
          ? "The agent builds for your business using the structure and look you chose."
          : `Leave empty to build the sample business (${starter.name}), or enter your business name above to switch.`
        : "The agent works out the headline, introduction and main action from it.");

    root.querySelectorAll("button[data-tone]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.tone === tone));
    });

    const buildLibrary = field("library").checked;
    const wordpress = field("wordpress").checked;
    const framework = value("framework");
    const format = `${wordpress ? "WordPress theme" : "Static site"} · ${frameworks[framework]}`;
    field("delivery-field").hidden = !pickedFeatures.includes("form");
    field("image-folder-field").hidden = value("images") !== "local";
    write("folder-note", pickedFolder
      ? "The chooser gives only the folder name. Paste the full path if the folder is outside the agent’s workspace."
      : "Paste a local path, or choose a folder in the agent’s workspace.");

    renderPreview(starter, pickedPages, pickedSections);

    const featureCount = pickedFeatures.length + custom.features.length;
    const scopePages = isSingle ? `Single-page (${pickedSections.length} sections)` : `${pages.length} pages`;
    const count = `${scopePages} · ${featureCount} ${featureCount === 1 ? "feature" : "features"}${buildLibrary ? " · Block library" : ""}`;
    write("scope-status", count);

    const bizSummary = existing
      ? (value("biz-name") || value("website-url") || "Current website")
      : isExampleBusiness(starter)
        ? `${starter.name} (sample)`
        : value("biz-name") || (value("notes") ? "From your description" : "Not described yet");
    write("review-business", bizSummary);
    write("sample-status", ownBusiness() && starter.type ? `Preview layout from ${starter.name}` : "");
    const palName = brandColor ? `Custom (${brandColor})` : looks[look].palettes[palette][0];
    write("review-look", `${looks[look].name} · ${palName}`);
    write("review-format", format);
    write("review-scope", count);

    const warnings = collectWarnings(starter);
    const warnBox = field("warnings");
    warnBox.hidden = warnings.length === 0;
    if (warnings.length) {
      const ul = document.createElement("ul");
      warnings.forEach((w) => ul.append(fromText("li", w)));
      warnBox.replaceChildren(fromText("strong", "Quick check before copying"), ul);
    }

    if (!manualPromptEdit) {
      promptText = makePrompt({ starter, pages, sections: pickedSections, features: pickedFeatures, buildLibrary, framework, wordpress });
      field("prompt-text").value = promptText;
    }
    renderBrief(promptText);
  }

  // --- Persistence & Sharing ---
  function currentState() {
    const state = {
      look, palette, activeMood, tone, brandColor, brandSurface, device, custom,
      mode: mode(),
      siteType: radio("site-type"),
      corners: radio("corners"),
      density: radio("density"),
      keepCopy: field("keep-copy").checked,
      keepBrand: field("keep-brand").checked,
      keepStructure: field("keep-structure").checked,
      pages: selected("pages"),
      sections: selected("sections"),
      features: selected("features"),
      multiStarters: selected("multi-starters"),
      buildLibrary: field("library").checked,
      wordpress: field("wordpress").checked,
    };
    for (const id of [...textFields, ...selectFields]) {
      state[id] = field(id).value;
    }
    return state;
  }

  function saveState() {
    if (clientMode) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(currentState()));
    } catch {
      // Storage unavailable
    }
  }

  function encodeState(state) {
    const bytes = new TextEncoder().encode(JSON.stringify(state));
    return btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
  }

  function decodeState(text) {
    const binary = atob(text.replaceAll("-", "+").replaceAll("_", "/"));
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(binary, (c) => c.charCodeAt(0))));
  }

  function loadState() {
    const shared = new URLSearchParams(location.hash.slice(1)).get("kit");
    try {
      if (shared) return decodeState(shared);
      return JSON.parse(localStorage.getItem(storageKey)) || {};
    } catch {
      return {};
    }
  }

  function restoreState(state) {
    const pick = (id, wanted) => {
      const el = field(id);
      const option = Array.from(el.options).find((o) => o.value === wanted && !o.disabled);
      if (option) el.value = wanted;
    };
    const setRadio = (name, wanted) => {
      const el = root.querySelector(`input[name="pk-${name}"][value="${wanted}"]`);
      if (el) el.checked = true;
    };

    pick("starter", state.starter);
    startFrom(value("starter"));
    for (const id of selectFields.slice(1)) {
      pick(id, state[id]);
    }
    for (const id of textFields) {
      if (typeof state[id] === "string") {
        field(id).value = state[id];
      }
    }
    setRadio("mode", state.mode === "existing" ? "existing" : "new");
    setRadio("site-type", state.siteType === "single" ? "single" : "multi");
    setRadio("corners", ["auto", "sharp", "soft"].includes(state.corners) ? state.corners : "auto");
    setRadio("density", ["auto", "spacious", "compact"].includes(state.density) ? state.density : "auto");

    if (typeof state.keepCopy === "boolean") field("keep-copy").checked = state.keepCopy;
    if (typeof state.keepBrand === "boolean") field("keep-brand").checked = state.keepBrand;
    if (typeof state.keepStructure === "boolean") field("keep-structure").checked = state.keepStructure;

    if (Object.hasOwn(looks, state.look || "")) {
      look = state.look;
      palette = [0, 1, 2].includes(state.palette) ? state.palette : 0;
    }
    if (moods.some(([id]) => id === state.activeMood)) activeMood = state.activeMood;
    if (tones.some(([id]) => id === state.tone)) tone = state.tone;
    if (normalizeHex(state.brandColor)) {
      brandColor = normalizeHex(state.brandColor);
      brandSurface = ["light", "warm", "dark"].includes(state.brandSurface) ? state.brandSurface : "light";
      setRadio("brand-surface", brandSurface);
    }
    if (["desktop", "phone"].includes(state.device)) {
      device = state.device;
    }
    for (const id of ["pages", "sections", "features", "multi-starters"]) {
      const key = id === "multi-starters" ? "multiStarters" : id;
      if (Array.isArray(state[key])) {
        field(id).querySelectorAll("input").forEach((input) => {
          input.checked = input.disabled || state[key].includes(input.value);
        });
      }
      if ((id === "pages" || id === "features") && Array.isArray(state.custom?.[id])) {
        custom[id] = state.custom[id].filter((item) => typeof item === "string");
        renderCustom(id);
      }
    }
    if (typeof state.buildLibrary === "boolean") field("library").checked = state.buildLibrary;
    if (typeof state.wordpress === "boolean" && !field("wordpress").disabled) field("wordpress").checked = state.wordpress;
  }

  function resetAll() {
    try { localStorage.removeItem(storageKey); } catch { /* ignore */ }
    if (location.hash) {
      history.replaceState(null, "", location.pathname + location.search);
    }
    custom.pages = [];
    custom.features = [];
    renderCustom("pages");
    renderCustom("features");
    activeMood = "all";
    tone = "auto";
    brandColor = "";
    brandSurface = "light";
    manualPromptEdit = false;
    field("edit-prompt").setAttribute("aria-pressed", "false");
    field("prompt-text").hidden = true;
    field("brief").hidden = false;
    field("starter").value = "crux";
    field("font-pair").value = "auto";
    field("photo-style").value = "auto";
    field("design-strategy").value = "3-palettes";
    field("purpose").value = "client";
    field("images").value = "generated";
    field("delivery").value = "later";
    field("library").checked = true;
    for (const id of textFields) {
      field(id).value = id === "language" ? "English" : "";
    }
    field("mode-new").checked = true;
    field("site-multi").checked = true;
    root.querySelector('input[name="pk-corners"][value="auto"]').checked = true;
    root.querySelector('input[name="pk-density"][value="auto"]').checked = true;
    root.querySelector('input[name="pk-brand-surface"][value="light"]').checked = true;
    field("keep-copy").checked = true;
    field("keep-brand").checked = false;
    field("keep-structure").checked = false;
    startFrom("crux");
    renderMultiStarterChoices(["local", "cafe", "studio"]);
    render();
    showStep("business");
    toast("Settings reset.");
  }

  // --- Toast, Copy, Share, Download ---
  let toastTimer = 0;
  function toast(message) {
    const status = field("copy-status");
    status.textContent = message;
    status.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => status.classList.remove("is-visible"), 2600);
  }

  async function copyText(text, done) {
    try {
      await navigator.clipboard.writeText(text);
      toast(done);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      root.append(area);
      area.select();
      let copied = false;
      try { copied = document.execCommand("copy"); } catch { /* ignore */ }
      area.remove();
      toast(copied ? done : "Copying is blocked here. Open the Prompt step and select the text.");
    }
  }

  function buildShareUrl(forClient = false) {
    const state = currentState();
    delete state["image-folder"];
    const url = new URL(location.href);
    url.searchParams.delete("agent");
    if (forClient) {
      url.searchParams.set("client", "1");
    } else {
      url.searchParams.delete("client");
    }
    url.hash = `kit=${encodeState(state)}`;
    return url.href;
  }

  function copyClientChoices() {
    const palName = brandColor ? `Custom (${brandColor}, ${brandSurface} base)` : looks[look].palettes[palette][0];
    const typo = activeTypography(look);
    const note = value("client-note");
    const setupUrl = buildShareUrl(false);
    const summary = [
      `Visual direction: ${looks[look].name}`,
      `Colours: ${palName}`,
      `Fonts: ${typo.fonts.display} / ${typo.fonts.sans}`,
      ...(radio("corners") !== "auto" ? [`Corners: ${radio("corners")}`] : []),
      ...(radio("density") !== "auto" ? [`Spacing: ${radio("density")}`] : []),
      ...(note ? [`Feedback: ${note}`] : []),
      `Setup link: ${setupUrl}`,
    ].join("\n");
    void copyText(summary, "Choices copied! Paste them into a message to send back.");
  }

  function download() {
    const host = value("website-url").replace(/^https?:\/\/(www\.)?/, "").split("/")[0];
    const slug = (value("biz-name") || host || (isExampleBusiness(starters[value("starter")]) ? starters[value("starter")].name : "") || "website")
      .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "website";
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([promptText + "\n"], { type: "text/markdown" }));
    link.download = `${slug}-kit-prompt.md`;
    root.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  // --- Preview zoom & sizing ---
  const designWidth = { desktop: 1100, phone: 390 };
  const heroHeight = 680;
  const narrow = matchMedia("(max-width: 860px)");
  const isCompact = () => narrow.matches || step === "handoff";
  const shownDevice = () => isCompact() ? "desktop" : device;

  function fitPreview() {
    const compact = isCompact();
    root.classList.toggle("is-compact-preview", compact);
    const frame = root.querySelector(".preview-frame");
    const site = field("preview").firstElementChild;
    if (site) {
      site.dataset.device = shownDevice();
      let zoom = Math.min(1, frame.clientWidth / designWidth[shownDevice()]);
      if (narrow.matches && step !== "handoff") {
        zoom = Math.min(zoom, innerHeight * .34 / heroHeight);
      }
      if (zoom > 0) {
        site.style.zoom = String(zoom);
        frame.style.maxHeight = compact ? `${Math.round(heroHeight * zoom)}px` : "";
      }
    }
    const thumb = field("looks").querySelector(".look:not([hidden]) .look-thumb");
    if (thumb?.clientWidth) {
      root.style.setProperty("--thumb-zoom", String(thumb.clientWidth / designWidth.desktop));
    }
    const stage = root.querySelector(".studio-stage");
    root.style.setProperty("--stage-height", narrow.matches && step !== "handoff" ? `${stage.offsetHeight}px` : "0px");
  }
  const resizes = new ResizeObserver(fitPreview);
  resizes.observe(root.querySelector(".preview-frame"));
  resizes.observe(field("looks"));
  narrow.addEventListener("change", fitPreview);
  addEventListener("resize", fitPreview);

  function addCustom(group) {
    const input = field(`other-${group}`);
    const entries = (group === "pages" ? input.value.split(",") : [input.value]).map((item) => item.trim()).filter(Boolean);
    if (entries.length) {
      custom[group] = Array.from(new Set([...custom[group], ...entries]));
      input.value = "";
      renderCustom(group);
      render();
      saveState();
    }
    input.focus();
  }

  // --- Events ---
  root.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    if (button === field("reset")) { resetAll(); return; }
    if (button === field("client-copy")) { copyClientChoices(); return; }
    if (button.dataset.add) { addCustom(button.dataset.add); return; }
    if (button.dataset.copy) {
      void copyText(promptText, "Prompt copied. Paste it into your AI agent.");
      return;
    }
    if (button === field("choose-folder")) { field("folder-picker").click(); return; }
    if (button === field("share")) {
      void copyText(buildShareUrl(false), "Setup link copied.");
      return;
    }
    if (button === field("client-share")) {
      void copyText(buildShareUrl(true), "Client feedback link copied! Send it to your client to pick a look.");
      return;
    }
    if (button === field("download")) { download(); return; }
    if (button === field("edit-prompt")) {
      const editing = button.getAttribute("aria-pressed") !== "true";
      button.setAttribute("aria-pressed", String(editing));
      button.textContent = editing ? "Done editing" : "Edit prompt";
      field("prompt-text").hidden = !editing;
      field("brief").hidden = editing;
      if (editing) {
        field("prompt-text").focus();
      } else {
        promptText = field("prompt-text").value;
        renderBrief(promptText);
      }
      return;
    }
    if (button === field("shuffle")) {
      const keys = Object.keys(looks).filter((k) => activeMood === "all" || looks[k].moods.includes(activeMood));
      if (keys.length) {
        const nextLook = keys[Math.floor(Math.random() * keys.length)];
        look = nextLook;
        palette = Math.floor(Math.random() * looks[nextLook].palettes.length);
        brandColor = "";
        manualPromptEdit = false;
        render();
        saveState();
      }
      return;
    }
    if (button === field("brand-apply")) {
      const hex = normalizeHex(field("brand-hex").value) || normalizeHex(field("brand-color").value);
      if (hex) {
        brandColor = hex;
        brandSurface = radio("brand-surface") || "light";
        manualPromptEdit = false;
        render();
        saveState();
      } else {
        toast("Enter a valid hex colour like #1f66c2.");
      }
      return;
    }
    if (button === field("brand-clear")) {
      brandColor = "";
      manualPromptEdit = false;
      render();
      saveState();
      return;
    }
    if (button.dataset.step || button.dataset.next) {
      showStep(button.dataset.step || button.dataset.next, Boolean(button.dataset.next));
      return;
    }
    if (button.dataset.mood) {
      activeMood = button.dataset.mood;
      render();
      fitPreview();
      saveState();
      return;
    }
    if (button.dataset.tone) {
      tone = button.dataset.tone;
      manualPromptEdit = false;
      render();
      saveState();
      return;
    }
    if (button.dataset.look) {
      if (look !== button.dataset.look) {
        look = button.dataset.look;
        palette = 0;
      }
      manualPromptEdit = false;
    } else if (button.dataset.palette) {
      palette = Number(button.dataset.palette);
      brandColor = "";
      manualPromptEdit = false;
    } else if (button.dataset.deviceChoice) {
      device = button.dataset.deviceChoice;
      fitPreview();
    } else if (button.dataset.remove) {
      const group = button.dataset.remove;
      custom[group].splice(Number(button.dataset.index), 1);
      renderCustom(group);
      manualPromptEdit = false;
      field(`other-${group}`).focus();
    }
    render();
    saveState();
  });

  root.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" || event.isComposing) return;
    if (event.target.id?.startsWith("pk-other-")) {
      event.preventDefault();
      addCustom(event.target.id.slice("pk-other-".length));
    } else if (event.target === field("brand-hex")) {
      event.preventDefault();
      field("brand-apply").click();
    }
  });

  root.addEventListener("input", (event) => {
    const target = event.target;
    if (target === field("folder-picker") || target.id?.startsWith("pk-other-")) return;
    if (target === field("prompt-text")) {
      manualPromptEdit = true;
      promptText = target.value;
      return;
    }
    if (target === field("brand-color")) {
      field("brand-hex").value = target.value;
      brandColor = target.value;
      brandSurface = radio("brand-surface") || "light";
      manualPromptEdit = false;
      render();
      saveState();
      return;
    }
    if (target === field("brand-hex")) {
      const hex = normalizeHex(target.value);
      if (hex) field("brand-color").value = hex;
      return;
    }
    if (target.name === "pk-brand-surface") {
      brandSurface = target.value;
      if (!brandColor) {
        brandColor = normalizeHex(field("brand-color").value) || "#1f66c2";
      }
      manualPromptEdit = false;
      render();
      saveState();
      return;
    }
    if (target === field("image-folder")) {
      pickedFolder = "";
    }
    if (target === field("starter")) {
      startFrom(value("starter"));
    }
    manualPromptEdit = false;
    render();
    saveState();
  });

  field("folder-picker").addEventListener("change", (event) => {
    const picker = event.currentTarget;
    const relativePath = picker.files[0]?.webkitRelativePath || "";
    picker.value = "";
    if (!relativePath.includes("/")) {
      write("folder-note", "Paste the folder path to use it in the prompt.");
      return;
    }
    pickedFolder = relativePath.split("/", 1)[0];
    field("image-folder").value = pickedFolder;
    manualPromptEdit = false;
    render();
    saveState();
  });

  renderMoodBar();
  renderTonePills();
  renderFontSelect();
  renderLookButtons();
  renderMultiStarterChoices(["local", "cafe", "studio"]);
  restoreState(loadState());
  render();
  showStep(clientMode ? "look" : "business");
})();
