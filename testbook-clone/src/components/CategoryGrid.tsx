import Link from 'next/link';
import { Category } from '@/types';

export default function CategoryGrid({ categories }: { categories: Category[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <h2 className="text-2xl font-bold">Exam Categories</h2>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {categories.map((category) => (
          <Link
            href={`/exam-category/${category.name}`}
            key={category.name}
            className="rounded-xl border bg-white p-4 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <p className="text-3xl">{category.icon}</p>
            <p className="mt-2 font-semibold">{category.name}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
