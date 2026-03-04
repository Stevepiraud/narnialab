import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-3 flex items-center justify-between border-b border-lab-border bg-lab-bg/80 px-6 py-4 backdrop-blur-md">
      <Link href="/" className="text-lg font-bold tracking-tight">
        NarniaLab
      </Link>

      <nav className="flex items-center gap-6 text-sm text-lab-muted">
        <Link href="/" className="transition-colors hover:text-lab-text">
          The Lab
        </Link>
        <Link href="/compost" className="transition-colors hover:text-lab-text">
          Compost Heap
        </Link>
      </nav>
    </header>
  );
}
