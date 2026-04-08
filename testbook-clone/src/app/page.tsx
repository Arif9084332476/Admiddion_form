import Link from 'next/link';
import CategoryGrid from '@/components/CategoryGrid';
import TestSeriesSection from '@/components/TestSeriesSection';
import LiveClasses from '@/components/LiveClasses';
import { defaultCategories } from '@/lib/constants';

export default function Home() {
  return (
    <main>
      <section className="bg-gradient-to-br from-brand-50 to-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 md:grid-cols-2 md:items-center">
          <div>
            <h1 className="text-4xl font-black leading-tight md:text-5xl">Crack Your Dream Exam with Smart Practice</h1>
            <p className="mt-4 text-slate-600">Mock tests, live classes, and expertly curated content in one place.</p>
            <div className="mt-6 flex gap-3">
              <Link href="/signup" className="rounded-lg bg-brand-600 px-5 py-3 text-white">Start Free</Link>
              <Link href="/exam-category" className="rounded-lg border px-5 py-3">Explore Exams</Link>
            </div>
          </div>
          <div className="rounded-2xl bg-white p-6 shadow-lg">
            <p className="text-sm font-semibold text-brand-600">Today&apos;s Highlights</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>✅ 10,000+ Chapter Tests</li>
              <li>✅ Live Doubt Sessions</li>
              <li>✅ Detailed Performance Analytics</li>
            </ul>
          </div>
        </div>
      </section>

      <CategoryGrid categories={defaultCategories} />
      <TestSeriesSection />
      <LiveClasses />
    </main>
  );
}
