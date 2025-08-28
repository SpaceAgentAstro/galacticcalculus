"use client";

import { useMemo, useState } from "react";
import { MathInline } from "@/components/MathText";
// no server imports in client component

type Question = {
  id: string;
  prompt: string;
  choices: string[];
  answerIndex: number;
  explanation: string;
};

function generateDifferentiationQuestion(seed: number): Question {
  const n = (seed % 5) + 2; // 2..6
  const prompt = `Find \\frac{d}{dx} x^{${n}}`;
  const correct = `${n}x^${n - 1}`;
  const distractors = [
    `${n - 1}x^${n - 2}`,
    `${n + 1}x^${n}`,
    `${n}x^${n}`,
  ];
  const choices = [correct, ...distractors].sort();
  const answerIndex = choices.indexOf(correct);
  return {
    id: `diff-${seed}`,
    prompt,
    choices,
    answerIndex,
    explanation: `By the power rule, (x^n)' = n x^{n-1}. Here n = ${n}.`,
  };
}

function generateIntegrationQuestion(seed: number): Question {
  const n = (seed % 5) + 1; // 1..5
  const prompt = `Compute \\int x^{${n}} \\; dx`;
  const correct = `x^${n + 1}/${n + 1} + C`;
  const distractors = [
    `x^${n}/${n} + C`,
    `${n + 1}x^${n + 1} + C`,
    `x^${n + 2}/${n + 2} + C`,
  ];
  const choices = [correct, ...distractors].sort();
  const answerIndex = choices.indexOf(correct);
  return {
    id: `int-${seed}`,
    prompt,
    choices,
    answerIndex,
    explanation: `By the power rule, ∫ x^n dx = x^{n+1}/(n+1) + C.`,
  };
}

function useQuiz(numQuestions: number) {
  const questions = useMemo(() => {
    const qs: Question[] = [];
    for (let i = 0; i < numQuestions; i++) {
      const isDiff = i % 2 === 0;
      qs.push(isDiff ? generateDifferentiationQuestion(i + 2) : generateIntegrationQuestion(i + 3));
    }
    return qs;
  }, [numQuestions]);

  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = questions[index];

  async function submit() {
    if (selected == null) return;
    if (selected === current.answerIndex) setScore((s) => s + 1);
    if (index + 1 === questions.length) setFinished(true);
    else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
    if (index + 1 === questions.length) {
      const ids = questions.map(q => q.id);
      const selections = [] as number[];
      // For demo, we don't track all selections yet, push current only
      if (selected != null) selections.push(selected);
      try {
        await fetch('/api/attempt', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ topic: 'MIXED', questionIds: ids, selected: selections, score: selected === current.answerIndex ? score + 1 : score, total: questions.length })
        });
      } catch {}
    }
  }

  return { questions, index, current, selected, setSelected, submit, score, finished };
}

async function persistAttempt({ topic, questionIds, selected, score, total }: { topic: string; questionIds: string[]; selected: number[]; score: number; total: number; }) {
  await fetch("/api/attempt", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ topic, questionIds, selected, score, total }),
  });
}

export default function QuizPage() {
  const { current, index, questions, selected, setSelected, submit, score, finished } = useQuiz(8);

  if (!current) return null;

  return (
    <main className="mx-auto max-w-3xl px-6 py-8">
      <h1 className="text-2xl font-semibold">Quick Quiz</h1>
      <p className="mt-1 text-sm text-gray-600">Question {index + 1} of {questions.length}</p>

      <div className="mt-6 rounded-lg border bg-white p-6 shadow-sm">
        <p className="text-lg font-medium"><MathInline>{current.prompt}</MathInline></p>
        <div className="mt-4 grid gap-3">
          {current.choices.map((c, i) => (
            <button
              key={i}
              className={`rounded border px-4 py-2 text-left ${selected === i ? "border-indigo-600 bg-indigo-50" : "hover:bg-gray-50"}`}
              onClick={() => setSelected(i)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={submit}
            className="rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 disabled:opacity-50"
            disabled={selected == null}
          >
            {index + 1 === questions.length ? "Finish" : "Submit"}
          </button>
          <span className="text-sm text-gray-600">Score: {score}</span>
        </div>
        {selected != null && (
          <p className="mt-4 text-sm text-gray-700">
            {selected === current.answerIndex ? "Correct." : "Incorrect."} {current.explanation}
          </p>
        )}
        {finished && (
          <div className="mt-4 rounded bg-green-50 p-3 text-green-700">You scored {score} / {questions.length}.</div>
        )}
      </div>
    </main>
  );
}

