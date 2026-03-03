# NarniaLab — Brainstorm Session

Full conversation log from the initial brainstorming session. Captures the evolution of ideas, decisions made, and reasoning behind them.

---

## Starting Point

Haiku had already produced a feature list covering conventional ideas: design galleries, experiment cards, design system/component library, lab dashboard, journey/breadcrumb trails, favorites/collections, fox as guide, connected experiments, design breakdowns, prompt-to-reality viewer, design challenges, designer spotlights, "impossible made real" section, export tools, and search/filters.

Haiku's suggested MVP: design galleries with prompts visible, fox guide with minimal personality, related/connected experiments, favorites & collections, designer spotlights.

The request: bring fresh, genuinely different ideas beyond this conventional list.

---

## Round 1 — Fresh Ideas

### The core insight

The name is NarniaLab. That's not a gallery — it's a *place you enter*. The most interesting thing to build isn't a portfolio site with filters. It's an experience that feels like walking through a wardrobe into somewhere else.

### 10 ideas proposed

1. **Design Lineage Tree** — Every design has ancestry. Show the prompt chain — not just the prompt, but the evolution. Prompt v1 → result was too cold → tweaked warmth → v2 → pulled color into different layout → v3. Show thinking made visible. The tree is navigable — click any branch point to see what diverged and why.

2. **Design Autopsies** — Not breakdowns (those are everywhere). Honest about what didn't work. "This prompt produced garbage five times before this." Vulnerability builds trust faster than polish.

3. **The Mood Room** — Instead of filtering by tags, enter a mood. The site shifts — colors, typography, ambient sound, the fox's posture. You're not browsing "minimal" designs, you're *in* a minimal space.

4. **The Fox as Unreliable Narrator** — Not a helpful guide. Has opinions. "Honestly? I'd have gone bolder here." "This one took 47 iterations. I counted." Dry, slightly mischievous — not helpful assistant, but opinionated companion. Think GLaDOS energy but warm.

5. **The Compost Heap** — A section for beautiful failures. Designs that are technically impressive but wrong for their purpose. Prompts that produced unexpected chaos. Showing what you don't ship proves you have taste.

6. **Design Weather** — The site has a subtle ambient state: Storm (intense experimentation), Calm (refinement), Dawn (new direction), Night (resting). Shifts based on what's happening in the lab. Makes every visit slightly different.

7. **Prompt Archaeology** — Layer by layer digging. Surface: final design. Layer 1: the prompt. Layer 2: the reference that inspired the prompt. Layer 3: the real-world problem or emotion behind the reference. Rewards curiosity.

8. **The Blank Canvas Moment** — First arrival shows a single empty frame and one question: "What are you looking for today?" Fox interprets free text and takes them somewhere specific.

9. **Time Capsules** — Periodically seal a collection of work with a note. Lock it. Becomes a sealed artifact capturing a moment in creative evolution.

10. **The Counter-Prompt** — For every design, show its polar opposite. Minimal → maximal. Dark → light. Turns passive viewing into active thinking.

### Recommended MVP (from this round)

Three things:
1. The Blank Canvas Entry — makes the first 10 seconds unforgettable
2. Design Lineage Trees — unique IP, nobody else does this
3. The fox with opinions — gives the whole thing a voice

---

## Round 2 — User Feedback & Refinement

### What resonated

- **Design Lineage Tree** — "indispensable feature." NarniaLab is where experiments happen — stuff crafted by AI with the designer's judgment, taste, and direction. The lineage captures that.
- **Fox as Unreliable Narrator** — "something cool." But where does the fox have opinions? In the lineage trees specifically?
- **Compost Heap** — "really cool." Already has existing work (like a synthesizer) that could be incorporated directly into the website.
- **Design Weather** — "kind of cool" but questions about how to control it. How to shift from Dawn to Storm from the admin side?
- **Emotional direction** — strong preference over intellectual/process direction. Emotional design matters.

### What was questioned or rejected

- **Blank Canvas Moment** — concern about friction. People might not understand what to do. Having to click/type something every time they enter the site adds friction.
- **Counter-Prompt** — didn't fully land. Requested more explanation.

### Decisions made

**Fox lives in the lineage trees.** The fox becomes most interesting *inside* the lineage tree. It comments on decisions, hesitations, breakthroughs. Examples:
- At a branch point: *"The designer almost went left here. I would have."*
- At a dead-end branch: *"This is where things got... interesting. And by interesting I mean terrible."*
- During rapid iteration: *"Something was clearly bothering them. Five tries in twenty minutes."*
- When someone lingers: *"You keep coming back to this one. I get it."*

The fox makes the lineage feel like a story, not a flowchart.

**Compost Heap includes the synthesizer.** The synth lives directly in the site. The Compost Heap frames it as: "Things the lab produced that escaped their original purpose." Interactive, playable, touchable.

**Design Weather is manually set.** Like a Discord status or commit message. Admin panel with two fields: Weather dropdown + Lab note text. Changed when the vibe shifts. Could be daily, weekly. The irregularity is part of the charm.

**Blank Canvas Moment killed.** Friction concern was correct. Better approach: lead with the most striking lineage tree. Drop visitors straight into a journey. The fox greets them there: *"Oh, you're here. We're in the middle of something. Come look."* Instant immersion. The Narnia metaphor works better — you don't choose to enter Narnia, you stumble into it.

**Counter-Prompt dropped.** Weaker than the other ideas. Forced "opposite" feels gimmicky. The lineage tree already shows alternative paths organically. Energy better spent elsewhere.

### The four pillars established

1. **Lineage Trees** (core)
2. **Fox as Opinionated Narrator** (voice)
3. **Compost Heap as Interactive Playground** (texture)
4. **Design Weather** (atmosphere)

How they connect:
```
Weather    →  sets the mood of the whole site (atmosphere)
  ↓
Fox        →  gives that mood a voice (personality)
  ↓
Lineage    →  shows the work inside that mood (substance)
  ↓
Compost    →  catches what falls off the edges (texture)
```

---

## Round 3 — Deep Dive into Each Pillar

### Pillar 1: Design Lineage Trees

**What each node holds:** The visual, the prompt, the intent, the verdict, branch metadata.

**Three node types:** Root (starting intent, no design), Iterations (linear refinements, the trunk), Forks (branches where a decision was made — the most interesting part).

**How someone explores it:** Not a tree diagram. A timeline you walk through, with branches visible as side paths. Dead ends are marked but not hidden.

**What makes a good lineage to publish:** Not every experiment needs a tree. Some are one-shots. The lineage trees are for experiments where the journey is as interesting as the destination — maybe 30% of work, but the 30% people remember.

**Capture method:** Manual snapshots — save a version, write a quick note. Like git commits for design thinking. Intentional, not automated.

### Pillar 2: The Fox

**Personality defined:** Dry, observant, slightly theatrical. Not cute. Not snarky. A well-read friend who notices things you missed and tells you with a raised eyebrow. Warm underneath the dryness.

**What the fox is NOT:** Not a helper bot, not a mascot, not mean-spirited.

**What the fox IS:** A voice that makes the site feel alive, commentary that rewards attention, an editorial layer.

**Where it appears (scarcity matters):**
- High presence: lineage trees, compost heap, first visit
- Low presence: gallery views, functional pages
- Triggered: when someone lingers, follows dead ends, revisits, or weather changes

**Content:** Authored by the designer, not AI-generated. Optional comments — maybe 1 in 4 nodes gets a fox line. The constraint makes each one count.

**Technical approach:**
- v1: Static SVG with 4 expression states (neutral, amused, skeptical, impressed)
- v2: Rive animation — state machines for reactive behavior

**Character creation:** AI (Midjourney/DALL-E) for concept exploration → clean vector illustration → Rive for animation later.

### Pillar 3: Compost Heap

**Three categories:** Dead branches (from lineage trees), escaped experiments (synth, interactive toys), prompt failures worth seeing (unexpected results).

**Feel:** Different energy from the rest of the site. Less curated, more loose. Scattered layout, collage-like. Feels like rummaging through a drawer. Fox is most relaxed and playful here.

**Key principle:** Embedding interactive things (synth) establishes NarniaLab produces *things*, not just images. Unpredictability makes people come back.

**Structure:** No categories, no filters. The lack of structure is the design choice. Each item needs a visual/interactive embed, optional one-sentence context, optional fox comment, optional link to origin expedition.

### Pillar 4: Design Weather

**Original five states:** Dawn, Storm, Calm, Fog, Night.

**What changes:** Background color/texture (5-10% shift), accent color temperature, spacing rhythm, fox's idle expression, one-line lab status note.

**How it's set:** Manually via admin panel — Weather dropdown + Lab note. Changed when the vibe shifts.

**Night mode:** Most interesting because there's intentionally *less*. Very minimal, almost nothing visible. Intimate. People who visit during Night feel like they caught the lab sleeping.

---

## Round 4 — Refinements

### Lineage Trees — edge case resolved

**Two types of published work:**
- **Expeditions** — work with a lineage tree (3+ nodes, real iteration). Full treatment.
- **Dispatches** — single designs, no iteration. A card with the design, prompt, one-line note. Quick, self-contained. Keeps the lab active between big expeditions.

Both coexist on the site, visually distinct. No forced lineage tree on work that doesn't have a journey.

### Fox — character creation tools discussed

**For creating the character:** AI for concept art, then clean vector illustration (Illustrator/Figma) for the final version used on the site.

**For animation:**
- **Rive** — recommended. Built for interactive character animation on web. Design states, create transitions, control with code. Tiny runtime, performant, state machine system perfect for reactive characters.
- **Lottie** — good for pre-baked animation, weaker for interactive/reactive behavior.
- **SVG + CSS/GSAP** — minimal approach, animate individual SVG parts. More manual, zero dependency.
- **Viggle/Runway Gen-3** — AI animation tools exist but results tend to feel "AI-generated" which may clash with crafted design.

**Recommendation:** Start static SVG with 4 states → move to Rive when ready to animate.

### Design Weather — Fog removed

**Fog dropped.** Describes an internal creative state (being stuck) that doesn't translate well to visitor experience. Four states remain: Dawn, Storm, Calm, Night.

Final weather states:

| State | Energy | Fox |
|---|---|---|
| **Dawn** | New direction beginning | *"Something new. Not sure what yet."* |
| **Storm** | Intense output | *"Keep up. Things are moving fast."* |
| **Calm** | Refinement mode | *"The work is in the details you remove."* |
| **Night** | Lab is resting | *"The lab is resting. Come back soon."* |

---

## Round 5 — Site Structure

### Pages

Minimal. Fewer pages = more the site feels like a space rather than a website.

1. **The Lab (home)** — land directly inside the work. Featured expedition visible immediately. Mixed stream of expeditions and dispatches below. Weather sets the tone. Fox greets first-time visitors.

2. **Expedition page** — the deepest page. Inside a single experiment's journey. Tree panel slides in/out from the left. Two modes: exploration (tree open) and focus (tree closed, full-width design). Prev/next navigation when tree is closed.

3. **Dispatch page** — simple. Design, prompt, note. Related expeditions at the bottom.

4. **Compost Heap** — its own world. Visually different, scattered layout. Interactive pieces embedded directly.

5. **About** — who you are, what NarniaLab is, design philosophy. Reachable via subtle link.

### Navigation

Minimal persistent navigation. Two destinations from anywhere: The Lab (home) and The Compost Heap. Everything else reached through content.

**Persistent elements on every page:**
- Logo/wordmark (→ home)
- Weather indicator + lab status note
- Fox (corner, subtle)
- Compost link

**Movement pattern:**
- The Lab → click expedition card → Expedition page (navigate tree) → follow dead-end → Compost Heap
- The Lab → click dispatch card → Dispatch view
- Compost Heap → follow breadcrumb → back to origin Expedition
- Any page → The Lab or Compost Heap via persistent nav

---

## Round 6 — Wireframe Feedback

### Home page
- Changed "nodes" and "branches" to "iterations" — more understandable for visitors
- Expedition cards show iteration count and version thumbnails (v1→v2→v3)

### Expedition page
- Tree panel becomes a **sliding panel** that opens/closes from the left
- When open: exploration mode with tree + detail side by side
- When closed: focus mode, full-width design. Thin grab handle on left edge to reopen. Prev/next navigation at bottom for linear stepping
- Two distinct user modes without leaving the page

### Dispatch page
- Confirmed as-is. Simple and understandable.

### Compost Heap
- Confirmed as-is. Especially liked the fox comment approach.

---

## Round 7 — Weather Particle Effects

### The idea

Instead of just subtle color shifts for weather states, add live particle effects: rain and lightning for Storm, drifting particles for Dawn, stars for Night.

### Decision: yes, with restraint

The rule: **effects should feel like looking through a window, not standing in the rain.**

### Layer architecture

Effects render on a canvas between the background and content:

```
z-index: 3  →  Fox (always on top)
z-index: 2  →  Content (cards, text, images)
z-index: 1  →  Weather effects layer (canvas)
z-index: 0  →  Background (color/texture)
```

Rain falls behind cards and text, never over them.

### Per-state effects

| State | Effect |
|---|---|
| **Dawn** | Soft warm particles drifting upward, like dust in a sunbeam |
| **Storm** | Light rain streaks (thin, semi-transparent) + distant lightning flicker (~once per 30-45 seconds, 5-10% brightness bump). Rare = magical. |
| **Calm** | Almost nothing. Slowest drift of faint particles. Absence is the effect. |
| **Night** | Very slow faint stars or subtle ambient glow. Or nothing. |

### Technical approach — scalable

Wrapped in a single component: `<WeatherLayer state="storm" />`

- **MVP: tsparticles** — lightweight, configurable via JSON, built-in rain/particle/drift presets, handles performance automatically. One dependency. Build in a weekend.
- **Future: Three.js** — swap internals for cinematic effects (rain with depth/parallax, lightning that illuminates backgrounds, volumetric light rays, rotating starfield). ~30 minutes of refactoring since only component internals change.

### Scalability confirmed

The weather layer is self-contained. Migration from tsparticles to Three.js requires changing the inside of one component. The rest of the app still just passes `state="storm"`. No technical debt, no rework.

---

## Documents Created

- **`NARNIALAB-VISION.md`** — The four pillars and general vision, including weather effects system
- **`NARNIALAB-WIREFRAMES.md`** — ASCII wireframes for all main pages with navigation map
- **`NARNIALAB-BRAINSTORM.md`** — This file. Full conversation log.
