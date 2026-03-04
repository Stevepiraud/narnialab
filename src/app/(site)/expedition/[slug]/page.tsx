interface ExpeditionPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ExpeditionPage({ params }: ExpeditionPageProps) {
  const { slug } = await params;

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">
        Expedition: {slug}
      </h1>
      <p className="mt-4 text-lab-muted">
        Lineage tree and design viewer will render here.
      </p>
    </div>
  );
}
