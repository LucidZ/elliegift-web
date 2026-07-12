export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <span className="text-6xl" role="img" aria-label="gift">
        🎁
      </span>
      <h1 className="text-4xl font-bold tracking-tight text-sage-dark">
        Ellie Gift
      </h1>
      <p className="max-w-md text-lg text-muted">
        Where great gift ideas wait for their big day.
      </p>
      <p className="text-sm text-muted">App coming soon.</p>
    </main>
  );
}
