export default function LearnLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <nav className="flex items-center justify-between border-b pb-4">
        <a href="/" className="text-xl font-semibold">Calculus Premium</a>
        <div className="flex gap-4 text-sm">
          <a href="/learn/differentiation" className="hover:underline">Differentiation</a>
          <a href="/learn/integration" className="hover:underline">Integration</a>
          <a href="/quiz" className="hover:underline">Quiz</a>
        </div>
      </nav>
      <div className="mt-6">{children}</div>
    </div>
  );
}

