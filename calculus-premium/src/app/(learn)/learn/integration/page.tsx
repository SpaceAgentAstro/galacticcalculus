export default function IntegrationPage() {
  return (
    <main className="prose prose-indigo max-w-none">
      <h1>Integration</h1>
      <p>
        Integration accumulates quantities. The indefinite integral ∫ f(x) dx yields antiderivatives F(x) such that F'(x) = f(x).
      </p>
      <h2>Core Techniques</h2>
      <ul>
        <li>Power rule: ∫ x^n dx = x^(n+1)/(n+1) + C, n ≠ -1</li>
        <li>Substitution: let u = g(x), du = g'(x) dx</li>
        <li>Integration by parts: ∫ u dv = uv - ∫ v du</li>
        <li>Partial fractions (rational functions)</li>
      </ul>
    </main>
  );
}

