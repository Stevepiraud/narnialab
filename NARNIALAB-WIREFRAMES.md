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
              │    LOST ARTEFACTS       │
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
    │  lost artefacts link             │
    └──────────────────────────────────┘
```

Navigation is deliberately minimal. Two destinations from anywhere: The Lab (home) and Lost Artefacts. Everything else is reached through the content — enter expeditions from the stream, find dispatches in the flow, reach dead-end experiments by following branches.

---

## 1. The Lab (Home)

The landing page. No traditional hero section. You land directly inside the work. The weather state colors everything. The fox greets first-time visitors with one line.

The featured experiment takes center stage — a large app preview (active version) with a smaller next-version thumbnail on the right. Clicking the thumbnail swipes it into the center while the current center image animates out to the left (carousel-style). A small lineage tree icon sits below the header for accessing the full iteration tree. Below: a horizontal row of recent experiments as image-forward cards.

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  NarniaLab  [🌿 tree]             Lost Artefacts │ About    │
│  ─────────                                                  │
│  ● Live: Storm ⛈ │ 3 experiments running  ⓘ               │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  FEATURED EXPERIMENT                                        │
│  Nutricare — Web app tracking nutriments                    │
│  Made in 1 week with Claude Code                            │
│  Designer: Steve │ Iterations: 4                            │
│                                                             │
│  ┌─────────────────────────────────────────────────────┐    │
│  │                                                     │    │
│  │  ┌───────────────────────────────────┐  ┌────────┐  │    │
│  │  │                                   │  │        │  │    │
│  │  │                                   │  │  app   │  │    │
│  │  │                                   │  │  img   │  │    │
│  │  │         APP IMAGE                 │  │        │  │    │
│  │  │         (active version, large)   │  │  v2    │  │    │
│  │  │                                   │  │ (small)│  │    │
│  │  │                                   │  │        │  │    │
│  │  │                                   │  ├────────┤  │    │
│  │  │                                   │  │ V2     │  │    │
│  │  │                                   │  │ Prompt │  │    │
│  │  │                                   │  │ ~~~    │  │    │
│  │  └───────────────────────────────────┘  └────────┘  │    │
│  │                                                     │    │
│  │  V1 Prompt: ~~~~~~~~~~~~~~~                         │    │
│  │                                                     │    │
│  │       click v2 thumbnail:                           │    │
│  │       ←── center (v1) slides out left               │    │
│  │       ←── right (v2) swipes into center             │    │
│  │       ←── next version (v3) appears on right        │    │
│  │                                                     │    │
│  └─────────────────────────────────────────────────────┘    │
│                                                             │
│  ── Recent from da lab ─────────────────────────────────    │
│                                                             │
│  ┌──────────────────┐ ┌──────────────────┐ ┌──────────────┐ │
│  │                  │ │                  │ │              │ │
│  │                  │ │                  │ │              │ │
│  │   image preview  │ │   image preview  │ │ image preview│ │
│  │                  │ │                  │ │              │ │
│  │                  │ │                  │ │              │ │
│  ├──────────────────┤ ├──────────────────┤ ├──────────────┤ │
│  │  "Let it cook"   │ │ "Magic supermate"│ │ "Screenshot  │ │
│  │                  │ │                  │ │  to idea"    │ │
│  └──────────────────┘ └──────────────────┘ └──────────────┘ │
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

---

## 2. Expedition Page (Lineage Tree)

The deepest page. You're inside a single experiment's journey. The tree panel is hidden by default — the fox icon in the top-left opens it. The focus is on the experiment: its name, description, the version carousel, and metadata.

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  ← Back to the Lab                     Lost Artefacts │ About│
│                                                             │
│  ┌───┐  LET IT COOK                                        │
│  │ 🦊│  Web app making recipes of your leftovers.           │
│  └───┘                                                      │
│  ↑ opens                                                    │
│  the tree                                                   │
│                                                             │
│  ┌───────────────────────────────────────────┐  ┌────────┐  │
│  │                                           │  │        │  │
│  │                                           │  │  App   │  │
│  │                                           │  │  Image │  │
│  │              App Image                    │  │        │  │
│  │              (active version, large)      │  │  v2    │  │
│  │                                           │  │ (small)│  │
│  │                                           │  ├────────┤  │
│  │                                           │  │ V2     │  │
│  │                                           │  │ Prompt │  │
│  │                                           │  │ ~~~    │  │
│  └───────────────────────────────────────────┘  └────────┘  │
│                                                             │
│  V1 Prompt: ~~~~~~~~~~~~~~~                                 │
│                                                             │
│                                                             │
│                                                             │
│                                                             │
│                                                             │
│  Made in 1 day with Claude Code & Magic Pattern             │
│  Designer: Steve │ Iterations: 2                            │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 3. Dispatch (Single Design)

Simple, clean. The design, the prompt, a note. No forced complexity.

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  ← Back to the Lab                    Lost Artefacts │ About│
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│         SIMPLE SYNTH                                        │
│         A synthesizer modelised as a web app                │
│                                                             │
│         ┌───────────────────────────────────┐               │
│         │                                   │               │
│         │                                   │               │
│         │                                   │               │
│         │                                   │               │
│         │            App Image              │               │
│         │                                   │               │
│         │                                   │               │
│         │                                   │               │
│         │                                   │               │
│         └───────────────────────────────────┘               │
│                                                             │
│         Prompt: ~~~~~~~~~~~~~~~                             │
│                                                             │
│                                                             │
│                                                             │
│                                                             │
│                                                             │
│                                                             │
│         Made in 1 hour with Claude Code (Opus 4.6)         │
│         Designer: Steve │ Iterations: None                  │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

## 4. Lost Artefacts

Its own world. Visually different from the rest of the site. Loose, scattered layout — the lack of structure is intentional.

```
┌─────────────────────────────────────────────────────────────┐
│                                                             │
│  ← Back to the Lab                   Lost Artefacts │ About │
│                                                             │
│  ┌───┐  "I have no idea what half of this is.               │
│  │ 🦊│   Neither did the designer. It's great."             │
│  └───┘                                                      │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│     Bizarre things that escaped from the Lab.               │
│                                                             │
│  ┌──────────────────────────┐                               │
│  │                          │  ┌────────────────────────┐   │
│  │                          │  │                        │   │
│  │                          │  │       App Image 2      │   │
│  │                          │  │                        │   │
│  │       App Image 1        │  └────────────────────────┘   │
│  │                          │                               │
│  │                          │        ┌───┐                  │
│  │                          │        │ 🦊│                  │
│  │                          │        └───┘                  │
│  │                          │     "This one bites."         │
│  │                          │                               │
│  └──────────────────────────┘                               │
│                                                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │                                                      │   │
│  │                                                      │   │
│  │                    App Image 3                        │   │
│  │                                                      │   │
│  │                                                      │   │
│  └──────────────────────────────────────────────────────┘   │
│                                                             │
│                       · · ·                                 │
│                 (more artefacts)                            │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

