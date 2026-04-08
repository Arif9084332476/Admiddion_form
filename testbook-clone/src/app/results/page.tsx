'use client';

import { useSearchParams } from 'next/navigation';

export default function ResultsPage() {
  const params = useSearchParams();
  const score = Number(params.get('score') ?? '0');
  const total = Number(params.get('total') ?? '0');
  const percent = total ? Math.round((score / total) * 100) : 0;

  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <div className="rounded-2xl border bg-white p-8 text-center shadow-sm">
        <h1 className="text-3xl font-bold">Test Completed 🎉</h1>
        <p className="mt-4 text-xl">Score: <span className="font-black text-brand-600">{score}/{total}</span></p>
        <p className="mt-2 text-slate-600">Accuracy: {percent}%</p>
      </div>
    </main>
  );
}
