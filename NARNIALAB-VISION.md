# NarniaLab — Vision & Core Pillars

## What NarniaLab Is

NarniaLab is not a portfolio site. It's a place you enter — a design laboratory where experiments are crafted by AI with the judgment, taste, and direction of a designer. The name evokes crossing a threshold into somewhere else. Visitors don't browse work; they stumble into a living lab.

The site has character, not just features. Everything coheres around a single idea: **making the design process visible, honest, and emotionally resonant.**

---

## The Four Pillars

### 1. Design Lineage Trees

The core of NarniaLab. Every meaningful experiment is shown not as a finished piece but as a **tree of decisions** — the branching, iterative path from intention to result.

**Each node in a tree holds:**

- The visual — the design at that stage
- The prompt — what was asked of the AI
- The intent — one sentence explaining *why* this prompt, in the designer's words
- The verdict — did it work? What broke? What surprised?
- Branch metadata — what caused a fork? A detail worth pulling? A happy accident?

**Three types of nodes:**

- **Root** — the starting point. The problem, brief, or emotion to capture. No design yet, just intent. Example: *"I want a dashboard that feels like looking at the night sky."*
- **Iterations** — linear refinements along the same direction. These form the trunk.
- **Forks** — where one element gets pulled into a different direction. These are the branches. A fork means a decision was made — the most interesting moments.

**Navigation feel:** Not a literal tree diagram. More like a timeline you walk through, with branches visible as side paths. Follow the main trunk or step off onto a branch. Dead ends are marked but not hidden.

**Two types of published work:**

- **Expeditions** — work with a lineage tree (3+ nodes, real iteration). Full treatment: navigable tree, fox commentary, branch points. Flagship content.
- **Dispatches** — single designs, no iteration. A card with the design, the prompt, a one-line note. Quick, self-contained. Keeps the lab feeling active between expeditions.

Both types coexist on the site, visually distinct. No forced structure on work that doesn't need it.

**Capture method:** Manual snapshots. Save a version, write a quick note — like git commits for design thinking. Intentional, not automated.

---

### 2. The Fox — Opinionated Narrator

A fox character that gives the site a living presence. Not a mascot. Not a helper. An **opinionated companion** with a consistent voice.

**Personality:**

- Dry, observant, slightly theatrical
- Warm underneath the dryness
- Think: a well-read friend who notices things you missed and tells you with a raised eyebrow

**What the fox is NOT:**

- Not a helper bot ("Click here to learn more!")
- Not a mascot ("Welcome to NarniaLab!")
- Not mean-spirited — it teases the work, never the visitor

**What the fox IS:**

- A voice that makes the site feel alive
- Commentary that rewards attention — you have to notice the fox to hear it
- An editorial layer — opinions the designer holds, channeled through a character

**Where the fox appears (scarcity matters):**

- **High presence:** Inside lineage trees (narrating the journey — home territory), in the compost heap (most relaxed, playful), on first visit (one line, memorable)
- **Low presence:** Gallery/index views (subtle idle state, no commentary), functional pages (about, contact — the fox doesn't narrate boring stuff)
- **Triggered presence:** When someone lingers on a design, follows a dead-end branch, visits the same design twice, or when the weather changes

**Fox commentary in lineage trees (examples):**

- At a branch point: *"The designer almost went left here. I would have."*
- At a dead end: *"This is where things got... interesting. And by interesting I mean terrible."*
- During rapid iteration: *"Something was clearly bothering them. Five tries in twenty minutes."*
- When someone lingers: *"You keep coming back to this one. I get it."*

**Content creation:** The fox's lines are authored, not AI-generated. The designer writes optional fox comments for lineage nodes — maybe 1 in 4 gets a line. The constraint makes each one count.

**Technical approach:**

- **v1:** Static SVG fox with 4 expression states (neutral, amused, skeptical, impressed). Swap illustrations based on context.
- **v2:** Animate with Rive — state machines for interactive, reactive behavior. Ears, tail, eyes respond to context.

**Character creation path:**

- Use AI (Midjourney/DALL-E) for concept exploration
- Final character as clean vector illustration (Illustrator/Figma)
- Rive for animation when ready to evolve past static states

---

### 3. Compost Heap — Interactive Playground

A section for things the lab produced that **escaped their original purpose**. Not a rejection pile — a playground where discarded work, weird experiments, and side projects live and breathe.

**Three categories of content:**

- **Dead branches** — designs from lineage trees that were abandoned but have interesting qualities. Follow a dead-end branch in a lineage tree and you arrive here. The transition is intentional: you didn't hit a wall, you found a hidden room.
- **Escaped experiments** — projects made in the lab that don't fit the "design portfolio" frame. Interactive toys, generative tools, weird prototypes. Example: a synthesizer that lives directly in the site, playable by visitors.
- **Prompt failures worth seeing** — prompts that produced something genuinely unexpected. Not bad designs — surprising ones. The gap between intent and result is the point.

**Feel and energy:**

- Different from the rest of the site. Less curated, more loose.
- Layout is less structured — more scattered, collage-like. Items might overlap slightly.
- Feels like rummaging through a drawer, not browsing a shelf.
- The fox is most relaxed here: *"I have no idea what this was supposed to be. Neither did the designer. It's great."*

**Key principle:** By embedding interactive things (like the synth), the compost heap establishes that NarniaLab produces more than flat designs — it produces *things*. This unpredictability makes people want to come back.

**Each compost item needs:**

- A visual or interactive embed
- One sentence of context (optional — some things are better without explanation)
- An optional fox comment
- A link back to the lineage tree it came from (if applicable)

**No categories, no filters.** The lack of structure is the design choice.

---

### 4. Design Weather — Ambient Atmosphere

The site has a subtle ambient state that shifts based on what's happening in the lab. It gives repeat visitors a reason to wonder: *"What's happening in the lab right now?"*

**Four states:**

| State | Energy | Fox | What visitors feel |
|---|---|---|---|
| **Dawn** | New direction beginning | *"Something new. Not sure what yet."* | Anticipation — the lab is starting something |
| **Storm** | Intense output | *"Keep up. Things are moving fast."* | Energy — lots to explore, come back often |
| **Calm** | Refinement mode | *"The work is in the details you remove."* | Contemplation — fewer pieces, more depth |
| **Night** | Lab is resting | *"The lab is resting. Come back soon."* | Quiet — almost intimate, caught the lab sleeping |

**What changes on the site — two layers:**

The weather system operates on two levels: ambient visual shifts and live particle effects.

*Ambient shifts (always active):*

- Background color/texture — slight shift, 5-10% different
- Accent color temperature — warmer in Dawn, cooler in Storm
- Spacing rhythm — tighter in Storm (more energy), generous in Calm
- The fox's idle expression — different default per weather
- A one-line "lab status" — the designer's manual note about what's happening

*Particle effects (the immersive layer):*

Live visual effects rendered on a canvas layer that sits between the background and the content. Effects fall behind cards and text, never over them. The fox sits above everything.

```
z-index: 3  →  Fox (always on top)
z-index: 2  →  Content (cards, text, images)
z-index: 1  →  Weather effects layer (canvas)
z-index: 0  →  Background (color/texture)
```

| State | Particle effect |
|---|---|
| **Dawn** | Soft warm particles drifting upward, like dust in a sunbeam. Gentle, almost meditative. |
| **Storm** | Light rain streaks falling across the screen — thin, semi-transparent. Occasional distant lightning: a brief 5-10% brightness flicker, roughly once every 30-45 seconds. Rare = magical. |
| **Calm** | Almost nothing. Slowest possible drift of very faint particles. The absence of effects *is* the effect — after seeing Storm, Calm feels intentionally quiet. |
| **Night** | Very slow-moving faint stars or subtle ambient glow. Or nothing at all — just darkness and stillness. |

The rule: **effects should feel like looking through a window, not standing in the rain.**

*Ambient sound (the third layer):*

Each weather state has an optional ambient sound — short, subtle, toggle-able by the visitor. Sound plays on interaction (not autoplay) and loops seamlessly.

| State | Sound |
|---|---|
| **Dawn** | A single sustained note — warm, rising. Like a room waking up. |
| **Storm** | Distant rumble. Not dramatic thunder — the storm is outside the window, not inside. |
| **Calm** | Near silence. Maybe a faint tone so low you're not sure it's there. The absence of sound *is* the sound. |
| **Night** | Nothing. Or the faintest hum. Stillness has a sound — it's the sound of paying attention. |

The rule: **sound should feel like the room you're in, not a soundtrack playing at you.** A visitor should wonder "wait, is the site making that sound?" before they're sure. If the sound is noticeable on first listen, it's too loud.

Technical approach: A single `<WeatherAudio state="storm" />` component. Wraps the Web Audio API or Howler.js. Fades between states. Mute toggle persists in localStorage. Respects `prefers-reduced-motion` by defaulting to muted.

*Technical approach — scalable by design:*

The weather effects are wrapped in a single component (`<WeatherLayer state="storm" />`). The rest of the app passes a state and doesn't care what renders inside.

- **MVP:** tsparticles (lightweight, configurable via JSON, supports rain/particle/drift presets, handles performance automatically). Build it in a weekend.
- **Future upgrade:** Swap internals to Three.js for cinematic effects — rain with depth and parallax, lightning that illuminates the background, volumetric light rays for Dawn, slow-rotating starfield for Night. ~30 minutes of refactoring since only the component internals change.

This is a free upgrade path. No rework, no technical debt.

**How it's set:** Manually, via admin panel. Two fields:

```
Weather:  [ Storm ]
Lab note: "3 dashboard experiments running simultaneously"
```

Changed when the vibe shifts. Could be daily, could be weekly. The irregularity is part of the charm.

**Night mode note:** The most interesting state because there's intentionally less. The site goes very minimal — almost nothing visible. Just the fox, a quiet note, maybe one featured piece. Visitors who come during Night feel like they caught the lab sleeping.

**Why it matters:** It shifts the visitor relationship from "did they post new work?" to "what's happening in the lab?" One is about content consumption. The other is about **presence**. Presence builds loyalty.

---

## How the Four Pillars Connect

They're not separate features. They're layers of the same experience:

```
Weather    →  sets the mood of the whole site (atmosphere)
  ↓
Fox        →  gives that mood a voice (personality)
  ↓
Lineage    →  shows the work inside that mood (substance)
  ↓
Compost    →  catches what falls off the edges (texture)
```

A visitor arrives. The weather tells them the lab is in Storm mode. The fox seems energized. They explore a lineage tree and see rapid iteration — branches everywhere, bold experiments. They follow a dead-end branch and tumble into the compost heap where discarded experiments still feel warm. Everything coheres.

That's not a portfolio site. That's a place.
