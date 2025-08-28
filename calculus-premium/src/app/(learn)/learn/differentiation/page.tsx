export default function DifferentiationPage() {
  return (
    <main className="prose prose-indigo max-w-none">
      <h1>Differentiation</h1>
      <p>
        Differentiation measures instantaneous rate of change. For a function f(x), the derivative f'(x)
        describes how f changes as x changes.
      </p>
      <h2>Core Rules</h2>
      <ul>
        <li>Power rule: d/dx x^n = n x^(n-1)</li>
        <li>Product rule: (uv)' = u'v + uv'</li>
        <li>Quotient rule: (u/v)' = (u'v - uv') / v^2</li>
        <li>Chain rule: (f(g(x)))' = f'(g(x)) g'(x)</li>
      </ul>
      <p>
        Work through examples and then try the quizzes to build fluency.
      </p>
    </main>
  );
}

