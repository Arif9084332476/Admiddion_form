const cards = [
  { name: 'SSC CGL Full Mock', learners: '2.3L+' },
  { name: 'IBPS PO Mega Pack', learners: '1.8L+' },
  { name: 'RRB NTPC Smart Test', learners: '95K+' }
];

export default function TestSeriesSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <h2 className="text-2xl font-bold">Popular Test Series</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {cards.map((card) => (
          <article key={card.name} className="rounded-xl border p-5 shadow-sm">
            <h3 className="font-semibold">{card.name}</h3>
            <p className="mt-2 text-sm text-slate-600">{card.learners} learners enrolled</p>
          </article>
        ))}
      </div>
    </section>
  );
}
