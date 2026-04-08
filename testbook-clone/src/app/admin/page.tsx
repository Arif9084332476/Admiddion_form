'use client';

import { FormEvent, useEffect, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  serverTimestamp,
  updateDoc
} from 'firebase/firestore';
import ProtectedRoute from '@/components/ProtectedRoute';
import { db } from '@/lib/firebase';
import { defaultCategories } from '@/lib/constants';
import { Category, Question } from '@/types';

const emptyQuestion: Question = {
  question: '',
  options: ['', '', '', ''],
  correctAnswer: 0,
  category: 'SSC'
};

export default function AdminPage() {
  return (
    <ProtectedRoute adminOnly>
      <AdminDashboard />
    </ProtectedRoute>
  );
}

function AdminDashboard() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [categories, setCategories] = useState<Category[]>(defaultCategories);
  const [form, setForm] = useState<Question>(emptyQuestion);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newCategory, setNewCategory] = useState({ name: '', icon: '📘' });
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    const [qSnap, cSnap] = await Promise.all([
      getDocs(collection(db, 'questions')),
      getDocs(collection(db, 'categories'))
    ]);

    setQuestions(qSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Question) })));

    if (!cSnap.empty) {
      setCategories(cSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Category) })));
    }
  };

  useEffect(() => {
    loadData().catch(() => undefined);
  }, []);

  const submitQuestion = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const payload = { ...form, createdAt: serverTimestamp() };

    if (editingId) {
      await updateDoc(doc(db, 'questions', editingId), payload);
      setEditingId(null);
    } else {
      await addDoc(collection(db, 'questions'), payload);
    }

    setForm(emptyQuestion);
    await loadData();
    setLoading(false);
  };

  const editQuestion = (q: Question) => {
    setEditingId(q.id ?? null);
    setForm({
      question: q.question,
      options: q.options,
      correctAnswer: q.correctAnswer,
      category: q.category
    });
  };

  const removeQuestion = async (id: string) => {
    await deleteDoc(doc(db, 'questions', id));
    await loadData();
  };

  const addCategory = async (e: FormEvent) => {
    e.preventDefault();
    if (!newCategory.name.trim()) return;

    await addDoc(collection(db, 'categories'), newCategory);
    setNewCategory({ name: '', icon: '📘' });
    await loadData();
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-3xl font-bold">Admin Panel</h1>

      <section className="mt-8 grid gap-6 lg:grid-cols-2">
        <form onSubmit={submitQuestion} className="space-y-3 rounded-xl border bg-white p-6">
          <h2 className="text-xl font-semibold">{editingId ? 'Edit Question' : 'Add Question'}</h2>
          <textarea
            placeholder="Question"
            value={form.question}
            onChange={(e) => setForm((prev) => ({ ...prev, question: e.target.value }))}
            required
          />
          {form.options.map((option, idx) => (
            <input
              key={idx}
              placeholder={`Option ${idx + 1}`}
              value={option}
              onChange={(e) =>
                setForm((prev) => {
                  const options = [...prev.options];
                  options[idx] = e.target.value;
                  return { ...prev, options };
                })
              }
              required
            />
          ))}
          <select
            value={form.correctAnswer}
            onChange={(e) => setForm((prev) => ({ ...prev, correctAnswer: Number(e.target.value) }))}
          >
            {[0, 1, 2, 3].map((index) => (
              <option key={index} value={index}>
                Correct Option {index + 1}
              </option>
            ))}
          </select>
          <select
            value={form.category}
            onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
          >
            {categories.map((category) => (
              <option key={category.name} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
          <button className="rounded-lg bg-brand-600 px-4 py-2 text-white" disabled={loading}>
            {loading ? 'Saving...' : editingId ? 'Update Question' : 'Add Question'}
          </button>
        </form>

        <form onSubmit={addCategory} className="space-y-3 rounded-xl border bg-white p-6">
          <h2 className="text-xl font-semibold">Add Exam Category</h2>
          <input
            placeholder="Category name"
            value={newCategory.name}
            onChange={(e) => setNewCategory((prev) => ({ ...prev, name: e.target.value }))}
            required
          />
          <input
            placeholder="Emoji icon"
            value={newCategory.icon}
            onChange={(e) => setNewCategory((prev) => ({ ...prev, icon: e.target.value }))}
            required
          />
          <button className="rounded-lg bg-slate-900 px-4 py-2 text-white">Add Category</button>
        </form>
      </section>

      <section className="mt-10 rounded-xl border bg-white p-6">
        <h2 className="text-xl font-semibold">All Questions ({questions.length})</h2>
        <div className="mt-4 space-y-4">
          {questions.map((question) => (
            <article key={question.id} className="rounded-lg border p-4">
              <p className="font-medium">{question.question}</p>
              <p className="mt-1 text-sm text-slate-600">Category: {question.category}</p>
              <div className="mt-3 flex gap-2">
                <button onClick={() => editQuestion(question)} className="rounded-md border px-3 py-1 text-sm">Edit</button>
                <button
                  onClick={() => question.id && removeQuestion(question.id)}
                  className="rounded-md bg-red-600 px-3 py-1 text-sm text-white"
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
          {questions.length === 0 && <p className="text-sm text-slate-500">No questions found.</p>}
        </div>
      </section>
    </main>
  );
}
