'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { collection, getDocs, query, where } from 'firebase/firestore';
import ProtectedRoute from '@/components/ProtectedRoute';
import { db } from '@/lib/firebase';
import { demoQuestions } from '@/lib/constants';
import { Question } from '@/types';

const TEST_DURATION = 10 * 60;

export default function MockTestPage({ params }: { params: { category: string } }) {
  const decodedCategory = decodeURIComponent(params.category);

  return (
    <ProtectedRoute>
      <TestEngine category={decodedCategory} />
    </ProtectedRoute>
  );
}

function TestEngine({ category }: { category: string }) {
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(TEST_DURATION);

  useEffect(() => {
    const loadQuestions = async () => {
      const q = query(collection(db, 'questions'), where('category', '==', category));
      const snap = await getDocs(q);

      if (snap.empty) {
        setQuestions(demoQuestions.filter((item) => item.category === category));
      } else {
        setQuestions(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Question) })));
      }
      setLoading(false);
    };

    loadQuestions().catch(() => {
      setQuestions(demoQuestions.filter((item) => item.category === category));
      setLoading(false);
    });
  }, [category]);

  useEffect(() => {
    if (loading || questions.length === 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  });

  const formattedTime = useMemo(() => {
    const minutes = String(Math.floor(timeLeft / 60)).padStart(2, '0');
    const seconds = String(timeLeft % 60).padStart(2, '0');
    return `${minutes}:${seconds}`;
  }, [timeLeft]);

  const handleAnswer = (optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [current]: optionIndex }));
  };

  const handleSubmit = () => {
    const score = questions.reduce((acc, question, idx) => {
      if (answers[idx] === question.correctAnswer) return acc + 1;
      return acc;
    }, 0);

    router.push(`/results?score=${score}&total=${questions.length}`);
  };

  if (loading) {
    return <main className="p-10 text-center">Loading test...</main>;
  }

  if (questions.length === 0) {
    return <main className="p-10 text-center">No questions available for this category.</main>;
  }

  const q = questions[current];

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">{category} Mock Test</h1>
        <p className="rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-700">⏱ {formattedTime}</p>
      </div>

      <div className="rounded-xl border bg-white p-6">
        <p className="text-sm text-slate-500">Question {current + 1} of {questions.length}</p>
        <h2 className="mt-2 text-xl font-semibold">{q.question}</h2>

        <div className="mt-4 grid gap-3">
          {q.options.map((option, idx) => (
            <button
              key={option}
              onClick={() => handleAnswer(idx)}
              className={`rounded-lg border p-3 text-left ${answers[current] === idx ? 'border-brand-600 bg-brand-50' : 'bg-white'}`}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={() => setCurrent((prev) => Math.max(prev - 1, 0))}
            disabled={current === 0}
            className="rounded-lg border px-4 py-2 disabled:opacity-50"
          >
            Previous
          </button>

          <button
            onClick={() => setCurrent((prev) => Math.min(prev + 1, questions.length - 1))}
            disabled={current === questions.length - 1}
            className="rounded-lg border px-4 py-2 disabled:opacity-50"
          >
            Next
          </button>

          <button onClick={handleSubmit} className="rounded-lg bg-brand-600 px-4 py-2 text-white">
            Submit Test
          </button>
        </div>
      </div>
    </main>
  );
}
