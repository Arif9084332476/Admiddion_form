'use client';

import Link from 'next/link';

const examMap: Record<string, string[]> = {
  SSC: ['SSC CGL', 'SSC CHSL', 'SSC GD'],
  Banking: ['IBPS PO', 'SBI Clerk', 'RBI Assistant'],
  Railway: ['RRB NTPC', 'RRB Group D'],
  Teaching: ['CTET', 'UPTET'],
  Defence: ['NDA', 'CDS'],
  Engineering: ['GATE', 'ESE']
};

export default function CategoryExamsPage({ params }: { params: { category: string } }) {
  const decoded = decodeURIComponent(params.category);
  const exams = examMap[decoded] ?? [`${decoded} General Test`];

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-3xl font-bold">{decoded} Exams</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {exams.map((exam) => (
          <article key={exam} className="rounded-xl border bg-white p-5">
            <h3 className="text-lg font-semibold">{exam}</h3>
            <p className="mt-2 text-sm text-slate-600">Latest pattern test series with solutions.</p>
            <Link href={`/mock-test/${decoded}`} className="mt-4 inline-block rounded-md bg-brand-600 px-4 py-2 text-sm text-white">
              Attempt Mock Test
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
