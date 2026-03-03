# NarniaLab — Wireframes

ASCII wireframes for all main pages. Reference alongside NARNIALAB-VISION.md.

---

## Site Structure Overview

```
                    ┌─────────────────────┐
                    │                     │
                    │     THE LAB         │
                    │     (home)          │
                    │                     │
                    └──┬──────────────┬───┘
                       │              │
            click card │              │ click card
                       │              │
              ┌────────▼────┐   ┌─────▼──────────┐
              │             │   │                 │
              │ EXPEDITION  │   │   DISPATCH      │
              │ (lineage)   │   │   (single)      │
              │             │   │                 │
              └──────┬──────┘   └─────────────────┘
                     │
                     │ follow dead-end branch
                     │
              ┌──────▼──────────────────┐
              │                         │
              │    COMPOST HEAP         │
              │                         │
              │  (also reachable        │
              │   directly from nav)    │
              │                         │
              └─────────────────────────┘


    Persistent on every page:
    ┌──────────────────────────────────┐
    │  logo (→ home)                   │
    │  weather indicator + lab note    │
    │  fox (corner, subtle)            │
    │  compost link                    │
    └──────────────────────────────────┘
```

Navigation is deliberately minimal. Two destinations from anywhere: The Lab (home) and The Compost Heap. Everything else is reached through the content — enter expeditions from the stream, find dispatches in the flow, reach dead-end experiments by following branches.

---

## 1. The Lab (Home)

The landing page. No traditional hero section. You land directly inside the work. The weather state colors everything. The fox greets first-time visitors with one line.

Below the featured expedition: a mixed stream of expeditions and dispatches, visually distinct. Not a grid — a vertical flow where items have different visual weights. Expeditions are larger, they pull you in. Dispatches are lighter, quicker.

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  NarniaLab                              Compost   About     │
│  ─────────                                                  │
│  ░░ Storm ░░  "3 dashboard experiments running"             │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────────────────────────────────────┐    │
│  │                                                     │    │
│  │            ╔═══════════════════════════╗             │    │
│  │            ║   FEATURED EXPEDITION     ║             │    │
│  │            ║                           ║             │    │
│  │            ║   "Night Sky Dashboard"   ║             │    │
│  │            ║                           ║             │    │
│  │            ║   ┌──┐ ┌──┐ ┌──┐ ┌──┐    ║             │    │
│  │            ║   │v1│→│v2│→│v3│→│v4│    ║             │    │
│  │            ║   └──┘ └──┘ └──┘ └──┘    ║             │    │
│  │            ║                           ║             │    │
│  │            ║   12 iterations           ║             │    │
│  │            ║                           ║             │    │
│  │            ╚═══════════════════════════╝             │    │
│  │                                                     │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                             │
│  ── Recent from the lab ──────────────────────────────────  │
│                                                             │
│  ┌───────────────────────────────┐  ┌──────────────────┐    │
│  │  EXPEDITION                   │  │  DISPATCH         │    │
│  │                               │  │                   │    │
│  │  ┌───────────────────────┐    │  │  ┌───────────┐    │    │
│  │  │                       │    │  │  │           │    │    │
│  │  │    design preview     │    │  │  │  design   │    │    │
│  │  │                       │    │  │  │  preview  │    │    │
│  │  │                       │    │  │  │           │    │    │
│  │  └───────────────────────┘    │  │  └───────────┘    │    │
│  │                               │  │                   │    │
│  │  "Brutalist Forms"            │  │  "Quick study     │    │
│  │  ┌──┐ ┌──┐ ┌──┐              │  │   in warm tones"  │    │
│  │  │v1│→│v2│→│v3│              │  │                   │    │
│  │  └──┘ └──┘ └──┘              │  │  prompt + note    │    │
│  │  8 iterations                 │  │                   │    │
│  │                               │  │                   │    │
│  └───────────────────────────────┘  └──────────────────┘    │
│                                                             │
│  ┌──────────────────┐  ┌───────────────────────────────┐    │
│  │  DISPATCH         │  │  EXPEDITION                   │    │
│  │                   │  │                               │    │
│  │  ┌───────────┐    │  │  ┌───────────────────────┐    │    │
│  │  │           │    │  │  │                       │    │    │
│  │  │  design   │    │  │  │    design preview     │    │    │
│  │  │  preview  │    │  │  │                       │    │    │
│  │  │           │    │  │  │                       │    │    │
│  │  └───────────┘    │  │  └───────────────────────┘    │    │
│  │                   │  │                               │    │
│  │  "Neon type       │  │  "The Calm Interface"         │    │
│  │   experiment"     │  │  ┌──┐ ┌──┐ ┌──┐ ┌──┐ ┌──┐    │    │
│  │                   │  │  │v1│→│v2│→│v3│→│v4│→│v5│    │    │
│  │  prompt + note    │  │  └──┘ └──┘ └──┘ └──┘ └──┘    │    │
│  │                   │  │  6 iterations                 │    │
│  │                   │  │                               │    │
│  └──────────────────┘  └───────────────────────────────┘    │
│                                                             │
│                          · · ·                              │
│                       (more work)                           │
│                                                             │
│                                                     ┌───┐   │
│                                                     │ 🦊│   │
│                                                     └───┘   │
│                                        "Keep up. Things     │
│                                         are moving fast."   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Notes:**
- Expedition cards show iteration thumbnails (v1→v2→v3) and iteration count — immediately communicates "this has a journey"
- Dispatch cards are smaller, simpler — just design + prompt + note
- Asymmetric card sizes: expeditions are larger to reflect their depth
- The weather particle effects (rain during Storm, etc.) render behind all cards on a canvas layer
- Fox is fixed in the corner, expression matches the weather state

---

## 2. Expedition Page (Lineage Tree)

The deepest page. You're inside a single experiment's journey. The tree panel slides in/out from the left.

### 2a. Tree Panel Open (default on desktop)

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  ← The Lab                              Compost   About     │
│                                                             │
│  "Night Sky Dashboard"                                      │
│  ══════════════════════                                     │
│                                                             │
├──────────────────────────────────┬──────────────────────────┤
│                                  │                          │
│   THE TREE              [close →]│   ACTIVE NODE            │
│                                  │                          │
│                                  │  ┌────────────────────┐  │
│   ●  Root                        │  │                    │  │
│   │  "A dashboard that feels     │  │                    │  │
│   │   like the night sky"        │  │   design visual    │  │
│   │                              │  │   at this stage    │  │
│   ○  v1 — first attempt          │  │                    │  │
│   │                              │  │                    │  │
│   ○  v2 — warmer tones           │  └────────────────────┘  │
│   │                              │                          │
│   ├──┐                           │  PROMPT                  │
│   │  ○  branch: pulled the       │  "Take the color palette │
│   │  │  gradient into cards      │  from v2 but apply it to │
│   │  │                           │  a minimal grid with     │
│   │  ○  → dead end               │  generous whitespace"    │
│   │  ╵  (→ compost heap)         │                          │
│   │                              │  INTENT                  │
│   ○  v3 — stripped back ←[active]│  "The warmth was right   │
│   │                              │  but the layout was too  │
│   ○  v4 — final refinement       │  busy. Wanted to let the │
│   │                              │  colors breathe."        │
│   ◉  Published result            │                          │
│                                  │  VERDICT                 │
│                                  │  "This is where it       │
│                                  │  clicked. Removing the   │
│                                  │  sidebar changed         │
│                                  │  everything."            │
│                                  │                          │
│                                  │          ┌───┐           │
│                                  │          │ 🦊│           │
│                                  │          └───┘           │
│                                  │  "Something was clearly  │
│                                  │   bothering them. Five   │
│                                  │   tries in 20 minutes."  │
│                                  │                          │
└──────────────────────────────────┴──────────────────────────┘
```

### 2b. Tree Panel Closed (slid out to the left)

When closed, the content expands to full width. A thin grab handle on the left edge lets you slide the tree back in. A prev/next navigation appears so you can still step through iterations linearly.

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  ← The Lab                              Compost   About     │
│                                                             │
│  "Night Sky Dashboard"                                      │
│  ══════════════════════                                     │
│                                                             │
├─┬───────────────────────────────────────────────────────────┤
│ │                                                           │
│[│          ACTIVE NODE (full width)                         │
│ │                                                           │
│o│  ┌─────────────────────────────────────────────────────┐  │
│p│  │                                                     │  │
│e│  │                                                     │  │
│n│  │                                                     │  │
│ │  │              design visual                          │  │
│t│  │              (much larger now)                       │  │
│r│  │                                                     │  │
│e│  │                                                     │  │
│e│  │                                                     │  │
│]│  └─────────────────────────────────────────────────────┘  │
│ │                                                           │
│ │  PROMPT                                                   │
│ │  "Take the color palette from v2 but apply it to          │
│ │  a minimal grid with generous whitespace"                 │
│ │                                                           │
│ │  INTENT                                                   │
│ │  "The warmth was right but the layout was too busy.       │
│ │  Wanted to let the colors breathe."                       │
│ │                                                           │
│ │  VERDICT                                                  │
│ │  "This is where it clicked. Removing the sidebar          │
│ │  changed everything."                                     │
│ │                                                           │
│ │  ── iteration ─────────────  v3 of 5  ── ‹ prev  next › ──│
│ │                                                           │
│ │                                               ┌───┐       │
│ │                                               │ 🦊│       │
│ │                                               └───┘       │
│ │                                  "Something was clearly   │
│ │                                   bothering them."        │
│ │                                                           │
└─┴───────────────────────────────────────────────────────────┘
```

**Notes:**
- Tree panel slides in/out from the left — can be toggled by the user
- When open: exploration mode (compare iterations, see the full journey)
- When closed: focus mode (full attention on one design and its story)
- Prev/next at the bottom when tree is closed — never trapped without navigation
- Thin grab handle on left edge to reopen
- Dead-end branches in the tree link to the compost heap
- The fox appears in the detail panel, not the tree panel

---

## 3. Dispatch (Single Design)

Simple, clean. The design, the prompt, a note. No forced complexity.

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  ← The Lab                              Compost   About     │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                                                             │
│         ┌───────────────────────────────────┐               │
│         │                                   │               │
│         │                                   │               │
│         │                                   │               │
│         │                                   │               │
│         │         design visual             │               │
│         │           (large)                 │               │
│         │                                   │               │
│         │                                   │               │
│         │                                   │               │
│         │                                   │               │
│         └───────────────────────────────────┘               │
│                                                             │
│         "Neon type experiment"                              │
│         ──────────────────────                              │
│                                                             │
│         PROMPT                                              │
│         "A typographic poster using neon colors             │
│          on a deep charcoal background, brutalist           │
│          grid, oversized sans-serif"                        │
│                                                             │
│         NOTE                                                │
│         "Didn't iterate on this — the first result          │
│          captured exactly the energy I wanted."             │
│                                                             │
│                                                             │
│         ── Related expeditions ──────────                   │
│         ┌──────────────┐  ┌──────────────┐                  │
│         │  Brutalist    │  │  Type as     │                  │
│         │  Forms        │  │  Interface   │                  │
│         │  (expedition) │  │  (expedition)│                  │
│         └──────────────┘  └──────────────┘                  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Notes:**
- Deliberately simple — no iteration UI, no tree, no complexity
- Related expeditions at the bottom create pathways for further exploration
- Fox may or may not appear — most dispatches don't warrant a comment

---

## 4. The Compost Heap

Its own world. Visually different from the rest of the site. Loose, scattered layout — the lack of structure is intentional.

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  ← The Lab          THE COMPOST HEAP            About       │
│                                                             │
│  ┌───┐  "I have no idea what half of this is.               │
│  │ 🦊│   Neither did the designer. It's great."             │
│  └───┘                                                      │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│     Things the lab produced that escaped                    │
│     their original purpose.                                 │
│                                                             │
│  ┌──────────────────────────┐                               │
│  │                          │         ┌──────────────┐      │
│  │   ♪ SYNTHESIZER ♪        │         │              │      │
│  │                          │         │  dead branch │      │
│  │   ┌──┬──┬──┬──┬──┬──┐   │         │  from        │      │
│  │   │  │  │  │  │  │  │   │         │  "Night Sky" │      │
│  │   │  │  │  │  │  │  │   │         │              │      │
│  │   └──┴──┴──┴──┴──┴──┘   │         │  ← from      │      │
│  │   [interactive — play]   │         │  expedition  │      │
│  │                          │         │              │      │
│  └──────────────────────────┘         └──────────────┘      │
│                                                             │
│              ┌─────────────────────────────────────┐        │
│              │                                     │        │
│              │   PROMPT FAILURE                     │        │
│              │                                     │        │
│              │   "Design a peaceful meditation     │        │
│              │    app" → produced chaos             │        │
│              │                                     │        │
│              │   ┌─────────────────────────────┐   │        │
│              │   │                             │   │        │
│              │   │    unexpected visual         │   │        │
│              │   │                             │   │        │
│              │   └─────────────────────────────┘   │        │
│              │                                     │        │
│              └─────────────────────────────────────┘        │
│                                                             │
│  ┌───────────────────┐                                      │
│  │                   │      ┌────────────────────────────┐  │
│  │  generative       │      │                            │  │
│  │  sketch tool      │      │   dead branch from         │  │
│  │                   │      │   "Brutalist Forms"        │  │
│  │  [interactive]    │      │                            │  │
│  │                   │      │   "The gradient was wild   │  │
│  └───────────────────┘      │    but didn't serve the    │  │
│                             │    layout at all"          │  │
│                             │                            │  │
│                             │   ← from expedition        │  │
│                             └────────────────────────────┘  │
│                                                             │
│          ┌──────────────┐                                   │
│          │              │                                   │
│          │  weird UI    │                                   │
│          │  prototype   │                                   │
│          │              │        ┌───┐                      │
│          │  [interact]  │        │ 🦊│  "This one bites."  │
│          │              │        └───┘                      │
│          └──────────────┘                                   │
│                                                             │
│                       · · ·                                 │
│                   (more compost)                            │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**Notes:**
- Deliberately uneven, scattered layout — items aren't on a grid
- Different sizes, different positions — feels like rummaging, not browsing
- Interactive pieces (synth, generative tools) are embedded and playable directly
- Dead branches link back to their origin expedition
- The fox is at its most relaxed and playful here
- No categories, no filters, no search — scroll and stumble
