'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { defaultCategories } from '@/lib/constants';
import { Category } from '@/types';

export default function ExamCategoryPage() {
  const [categories, setCategories] = useState<Category[]>(defaultCategories);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const run = async () => {
      const snap = await getDocs(collection(db, 'categories'));
      if (!snap.empty) {
        setCategories(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Category) })));
      }
    };

    run().catch(() => undefined);
  }, []);

  const visible = useMemo(
    () => (filter === 'All' ? categories : categories.filter((c) => c.name === filter)),
    [categories, filter]
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-3xl font-bold">Exam Categories</h1>
      <div className="mt-4 flex flex-wrap gap-2">
        {['All', ...categories.map((c) => c.name)].map((name) => (
          <button
            key={name}
            onClick={() => setFilter(name)}
            className={`rounded-full px-4 py-2 text-sm ${filter === name ? 'bg-brand-600 text-white' : 'bg-white border'}`}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((category) => (
          <article key={category.name} className="rounded-xl border bg-white p-5 shadow-sm">
            <p className="text-3xl">{category.icon}</p>
            <h3 className="mt-2 text-xl font-semibold">{category.name}</h3>
            <p className="mt-1 text-sm text-slate-600">Top exams, full mocks, and live classes.</p>
            <Link href={`/exam-category/${category.name}`} className="mt-4 inline-block text-sm font-semibold text-brand-600">
              View Exams →
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
