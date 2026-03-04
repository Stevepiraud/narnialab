interface DispatchPageProps {
  params: Promise<{ slug: string }>;
}

export default async function DispatchPage({ params }: DispatchPageProps) {
  const { slug } = await params;

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-bold tracking-tight">
        Dispatch: {slug}
      </h1>
      <p className="mt-4 text-lab-muted">
        Design, prompt, and note will render here.
      </p>
    </div>
  );
}
