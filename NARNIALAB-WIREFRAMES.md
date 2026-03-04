# NarniaLab — Wireframes

---

## #1 — The Lab: Homepage

```
┌─────────────────────────────────────────────────────────────────┐
│  NarniaLab                          Lost Artefacts  |  About   │
├─────────────────────────────────────────────────────────────────┤
│  ● Storm ⛈                                                     │
│  "3 dashboard experiments running simultaneously"               │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  FEATURED EXPERIMENT                                            │
│  Nutricare — Web app tracking nutriments                        │
│  Made in 1 week with Claude Code                                │
│  Designer: Steve  |  Iterations: 4                              │
│                                                                 │
│  ┌─────────────────────────────────────────────────┐            │
│  │                                                 │            │
│  │                                                 │            │
│  │                                                 │            │
│  │                                                 │            │
│  │              Hero Image                         │            │
│  │          (latest / best version)                │            │
│  │                                                 │            │
│  │                                                 │            │
│  │                                                 │            │
│  └─────────────────────────────────────────────────┘            │
│                                                                 │
│  ──── Follow the lineage →                                      │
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

### Homepage Notes

- **No carousel/tree on homepage.** The featured experiment shows a single hero image — the latest or best version. Full visual impact, no interaction complexity.
- **"Follow the lineage"** is the entry point into the expedition page where the full tree lives. The homepage teases, the expedition delivers.
- **Weather bar (Option A):** Weather state (icon + label) on top, lab note (designer's voice) directly below it. Same bar, two layers — system mood + human context.
- **Recent cards** are a horizontal row of clickable previews — expeditions and dispatches mixed together.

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
│    │                                           │  │  V3      │  │
│    │            ACTIVE VERSION                 │  │  thumb   │  │
│    │               (V2)                        │  │ (small)  │  │
│    │                                           │  └─────────┘  │
│    │                                           │               │
│    │                                           │               │
│    └───────────────────────────────────────────┘               │
│    V2 Prompt: "Add warm gradient, bigger recipe cards"          │
│    V2 Intent: Trying to make it feel more inviting              │
│    V2 Verdict: ✓ Gradient works, cards still too rigid          │
│                                                                 │
│                                                                 │
│  Made in 1 day with Claude Code & Magic Pattern                 │
│  Designer: Steve                                                │
│  Iterations: 2                                                  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Lineage Tree — Interaction Model

The lineage tree viewer uses a **carousel** for navigating versions. One version is active (center, full size). Adjacent versions appear as **smaller thumbnails** — scaled-down instances of the same screenshot.

### Linear Trunk (Default)

Most expeditions are linear: V1 → V2 → V3 → V4. The carousel handles this naturally.

```
                     ┌─────────┐
                     │ PREV    │  ← small thumbnail, top or left
                     │ (V1)    │     same image, scaled down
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
                     │ (V3)    │     same image, scaled down
                     └─────────┘

    V2 Prompt: "Make the recipe cards larger and add
    a warm gradient background"
    V2 Intent: ...
    V2 Verdict: ...
```

### Click / Tap Behavior

Clicking a **thumbnail** swaps it with the active version:

```
BEFORE (V2 is active):
                    ┌───────┐
                    │  V1   │  (small, prev)
                    └───┬───┘
   ┌────────────────────┴────────────────────┐   ┌───────┐
   │              V2 (active)                │   │  V3   │ (small, next)
   └─────────────────────────────────────────┘   └───────┘


  User clicks V3 →


AFTER (V3 is now active):
                    ┌───────┐
                    │  V2   │  (small, prev — was active)
                    └───┬───┘
   ┌────────────────────┴────────────────────┐
   │              V3 (active)                │    no next → end of trunk
   └─────────────────────────────────────────┘
```

### Animation

| Action | What happens |
|---|---|
| **Click next (right)** | Active slides left + shrinks. Next slides to center + grows. |
| **Click prev (top/left)** | Active slides right + shrinks. Prev slides to center + grows. |
| **Transition** | Smooth ease-out, ~400ms. Scale + position animate simultaneously. |
| **Prompt / intent / verdict** | Crossfade to match the newly active version. |

### Fork Points — Where the Carousel Pauses

Forks are rare but they're the most interesting moments. When the active version has branches, the carousel **breaks its linear flow** to surface the decision:

```
                    ┌───────┐
                    │  V1   │  (prev)
                    └───┬───┘
   ┌────────────────────┴────────────────────┐   ┌───────┐
   │                                         │   │ V3a   │ (branch A)
   │             V2 (active)                 │   ├───────┤
   │                                         │   │ V3b   │ (branch B)
   └─────────────────────────────────────────┘   └───────┘

   Two thumbnails appear on the right — one per branch.
   The visitor chooses which path to follow.

   After choosing → back to normal carousel along that branch.
```

The fork isn't a UI problem — it's a **content moment.** The designer faced a choice, and now so does the visitor. The carousel pausing here makes the decision visible instead of flattening it.

### Rules

- **Always 1 active version** at full size in center.
- **Thumbnails are smaller instances of the same screenshot** — not different assets. Same image, scaled down.
- **Only adjacent versions visible.** If V3 is active, only V2 (prev) and V4 (next) show as thumbnails.
- **First version:** No prev thumbnail. Just active + next.
- **Last version:** No next thumbnail. Just prev + active.
- **Each version carries:** prompt, intent (one sentence why), verdict (did it work?). All update on swap.
- **Fork points:** Multiple thumbnails on the right (one per branch). Visitor picks a path.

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

**No carousel, no tree.** Dispatches are single designs — one image, one prompt, metadata. No fox. Quick, self-contained.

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
| **Weather bar** | Homepage only. Weather state (icon + label) on top, lab note (designer's voice) below. Two layers, one bar. |
| **Fox** | High in Expeditions & Lost Artefacts. Absent in Dispatches and homepage. |
| **Homepage** | Single hero image for featured experiment. "Follow the lineage" entry point. No tree on homepage. |
| **Lineage tree** | Carousel for linear trunk. Pauses at fork points to surface the designer's decision. Lives on expedition pages only. |
| **Prompts** | Shown below active version with intent + verdict. Updates on carousel swap. |
| **Metadata** | Tools used, designer, iteration count — always at page bottom. |
| **Lost Artefacts** | Renamed from "Compost Heap" — same concept. |
