export default function HomePage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight">Calculus Premium</h1>
      <p className="mt-4 text-lg text-gray-700">
        Master differentiation and integration with interactive lessons, adaptive quizzes, and detailed feedback.
      </p>
      <div className="mt-8 flex gap-4">
        <a className="rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700" href="/learn/differentiation">Start Differentiation</a>
        <a className="rounded border border-gray-300 px-4 py-2 hover:bg-gray-100" href="/learn/integration">Start Integration</a>
      </div>
    </main>
  );
}

