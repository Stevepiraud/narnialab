# NarniaLab — Wireframes

---

## #1 — The Lab: Homepage (Featured Expedition + Recent Work)

```
┌─────────────────────────────────────────────────────────────────┐
│  NarniaLab                          Lost Artefacts  |  About   │
├─────────────────────────────────────────────────────────────────┤
│        ● Live: Storm ⛈  |  3 experiments running  ⓘ           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  FEATURED EXPERIMENT                                            │
│  Nutricare — Web app tracking nutriments                        │
│  Made in 1 week with Claude Code                                │
│  Designer: Steve  |  Iterations: 4                              │
│                                                                 │
│                    ┌───────────┐                                 │
│                    │           │                                 │
│    ┌───────────────┤  V1 thumb ├───────────────┐                │
│    │               │  (small)  │               │                │
│    │               └───────────┘               │                │
│    │                                           │  ┌─────────┐  │
│    │                                           │  │  V2      │  │
│    │            ACTIVE VERSION                 │  │  thumb   │  │
│    │             (full size)                   │  │ (small)  │  │
│    │                                           │  └─────────┘  │
│    │                                           │               │
│    │                                           │               │
│    └───────────────────────────────────────────┘               │
│    V1 Prompt: ~~~~~~~~~~~                                       │
│                                                                 │
│    See interaction model below.                                 │
│                                                                 │
│  ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─  │
│                                                                 │
│  RECENT FROM DA LAB                                             │
│                                                                 │
│  ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐  │
│  │                 │ │                 │ │                 │  │
│  │                 │ │                 │ │                 │  │
│  │                 │ │                 │ │                 │  │
│  │  Let it cook    │ │ Magic supermate │ │ Somewhat of     │  │
│  │                 │ │                 │ │ an idea         │  │
│  └─────────────────┘ └─────────────────┘ └─────────────────┘  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## #2 — Experiment Page: Expedition (Lineage Tree)

```
┌─────────────────────────────────────────────────────────────────┐
│  ← Back 2 the Lab                   Lost Artefacts  |  About   │
├─────────────────────────────────────────────────────────────────┤
│  🦊                                                             │
│  ╭─╮                                                            │
│  │ │  LET IT COOK                                               │
│  ╰─╯                                                            │
│  Web app making recipes of your leftovers.                      │
│                                                                 │
│                    ┌───────────┐                                 │
│                    │           │                                 │
│    ┌───────────────┤  V1 thumb ├───────────────┐                │
│    │               │  (small)  │               │                │
│    │               └───────────┘               │                │
│    │                                           │  ┌─────────┐  │
│    │                                           │  │  V2      │  │
│    │            ACTIVE VERSION                 │  │  thumb   │  │
│    │             (full size)                   │  │ (small)  │  │
│    │                                           │  └─────────┘  │
│    │                                           │               │
│    │                                           │               │
│    └───────────────────────────────────────────┘               │
│    Active Prompt: ~~~~~~~~~~~                                   │
│                                                                 │
│    See interaction model below.                                 │
│                                                                 │
│                                                                 │
│  Made in 1 day with Claude Code & Magic Pattern                 │
│  Designer: Steve                                                │
│  Iterations: 2                                                  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Lineage Tree Carousel — Interaction Model

The lineage tree viewer is a **carousel of versions**. One version is always active (center, full size). The others appear as **smaller thumbnails** — preview echoes of the active image.

### Layout (3 versions example)

```
                     ┌─────────┐
                     │ PREV    │  ← small thumbnail, top or left
                     │ (V1)    │     partially visible / faded
                     └────┬────┘
                          │
    ┌─────────────────────┴─────────────────────┐
    │                                           │
    │                                           │
    │            ACTIVE VERSION                 │
    │              (V2 — full size)             │
    │                                           │
    │                                           │
    │                                           │
    └─────────────────────┬─────────────────────┘
                          │
                     ┌────┴────┐
                     │ NEXT    │  ← small thumbnail, right
                     │ (V3)    │     partially visible / faded
                     └─────────┘

    Active Prompt: "Make the recipe cards larger and add
    a warm gradient background"
```

### Click / Tap Behavior

Clicking a **thumbnail** triggers a swap animation:

```
BEFORE (V2 is active):
                    ┌───────┐
                    │  V1   │  (small, top)
                    └───┬───┘
   ┌────────────────────┴────────────────────┐   ┌───────┐
   │              V2 (active)                │   │  V3   │ (small, right)
   └─────────────────────────────────────────┘   └───────┘


  User clicks V3 thumbnail →


AFTER (V3 is now active):
                    ┌───────┐
                    │  V2   │  (small, top — was center)
                    └───┬───┘
   ┌────────────────────┴────────────────────┐
   │              V3 (active)                │    no next → end of tree
   └─────────────────────────────────────────┘
```

### Animation

| Action | What happens |
|---|---|
| **Click next thumbnail (right)** | Active slides left + shrinks to thumbnail. Next thumbnail slides to center + grows to full size. |
| **Click prev thumbnail (top/left)** | Active slides right + shrinks to thumbnail. Prev thumbnail slides to center + grows to full size. |
| **Transition** | Smooth ease-out, ~400ms. Scale + position animate simultaneously. |
| **Prompt text** | Crossfades to match the newly active version. |

### Rules

- **Always 1 active version** at full size in center.
- **Thumbnails are smaller instances of the same image** — not different assets. They are the same design screenshot, just scaled down.
- **Thumbnails hint at what's next** — they give a preview without requiring navigation.
- **Only adjacent versions show as thumbnails.** If V3 is active, only V2 (prev) and V4 (next) are visible. Others are off-screen.
- **Dead ends / forks:** If a version has branches, multiple thumbnails may appear on the right side (one per branch). The user chooses which path to follow.
- **First version:** No prev thumbnail — just the active image + next thumbnail(s).
- **Last version:** No next thumbnail — just prev + the active image.
- **Prompt updates with active version.** Each version carries its own prompt text below the carousel.

### With Branches (Fork Example)

```
                    ┌───────┐
                    │  V1   │  (prev)
                    └───┬───┘
   ┌────────────────────┴────────────────────┐   ┌───────┐
   │                                         │   │ V3a   │ (branch A)
   │             V2 (active)                 │   ├───────┤
   │                                         │   │ V3b   │ (branch B)
   └─────────────────────────────────────────┘   └───────┘

   Two possible next paths. Clicking either one
   makes it the active version.
```

---

## #3 — Experiment Page: Dispatch (Single Design, No Tree)

```
┌─────────────────────────────────────────────────────────────────┐
│  ← Back 2 the Lab                   Lost Artefacts  |  About   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  SIMPLE SYNTH                                                   │
│  A synthesizer modelised as a web app                           │
│                                                                 │
│  ┌─────────────────────────────────────────┐                    │
│  │                                         │                    │
│  │                                         │                    │
│  │                                         │                    │
│  │                                         │                    │
│  │              App Image                  │                    │
│  │                                         │                    │
│  │                                         │                    │
│  │                                         │                    │
│  │                                         │                    │
│  └─────────────────────────────────────────┘                    │
│  Prompt: ~~~~~~~~~~~                                            │
│                                                                 │
│                                                                 │
│  Made in 1 hour with Claude Code (Opus 4.6)                     │
│  Designer: Steve                                                │
│  Iterations: None                                               │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**No carousel.** Dispatches are single designs — one image, one prompt, metadata. No fox. Quick and self-contained.

---

## #4 — Lost Artefacts (Compost Heap)

```
┌─────────────────────────────────────────────────────────────────┐
│  ← Back 2 the Lab                   Lost Artefacts  |  About   │
├─────────────────────────────────────────────────────────────────┤
│  🦊 "I have no idea what half of this is.                       │
│      Neither did the designer. It's great."                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Bizarre things that escaped from the lab.                      │
│                                                                 │
│  ┌───────────────────────┐                                      │
│  │                       │  ┌─────────────────┐                 │
│  │                       │  │                 │                 │
│  │                       │  │   App Image 2   │                 │
│  │     App Image 1       │  │                 │                 │
│  │                       │  └─────────────────┘                 │
│  │                       │                                      │
│  │                       │        🦊                             │
│  │                       │      /    \                           │
│  └───────────────────────┘     ( nap  )                         │
│                                                                 │
│                          ╭──────────────────╮                   │
│                          │ "This one bites" │                   │
│                          ╰──────────────────╯                   │
│                                                                 │
│  ┌─────────────────────────────────────────────────┐            │
│  │                                                 │            │
│  │                App Image 3                      │            │
│  │                                                 │            │
│  └─────────────────────────────────────────────────┘            │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Intentionally unstructured.** Cards vary in size, overlap slightly. The fox is most relaxed here — lounging between items. No grid, no filters. Like rummaging through a drawer.

---

## Summary: Patterns Across Pages

| Element | Behavior |
|---|---|
| **Nav** | "NarniaLab" (homepage) or "← Back 2 the Lab" + "Lost Artefacts \| About" |
| **Weather bar** | Homepage only — current state, icon, lab note |
| **Fox** | High in Expeditions & Lost Artefacts, absent in Dispatches |
| **Lineage carousel** | Active version full-size center, adjacent versions as small thumbnails. Click to swap with slide+scale animation. |
| **Prompts** | Always shown below active version. Updates on carousel swap. |
| **Metadata** | Tools used, designer, iteration count — always at page bottom |
| **Lost Artefacts** | Renamed from "Compost Heap" — same concept, better label |
