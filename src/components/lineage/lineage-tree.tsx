"use client";

/**
 * Lineage tree navigation panel for expeditions.
 *
 * - Slides in/out from the left
 * - Open: exploration mode (tree + detail side by side)
 * - Closed: focus mode (full-width design, prev/next navigation)
 * - Uses GSAP for slide animation
 */
export function LineageTree({ expeditionSlug: _slug }: { expeditionSlug: string }) {
  // TODO: Fetch lineage nodes for this expedition
  // TODO: Render interactive tree with GSAP-powered panel

  return (
    <aside className="fixed inset-y-0 left-0 z-2 w-80 translate-x-full border-r border-lab-border bg-lab-surface transition-transform">
      {/* Tree nodes will render here */}
    </aside>
  );
}
