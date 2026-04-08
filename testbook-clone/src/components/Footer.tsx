export default function Footer() {
  return (
    <footer className="mt-14 bg-slate-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 md:grid-cols-3">
        <div>
          <h4 className="text-xl font-bold">TestClone</h4>
          <p className="mt-2 text-sm text-slate-300">Your all-in-one preparation platform for competitive exams.</p>
        </div>
        <div>
          <h5 className="font-semibold">Top Categories</h5>
          <ul className="mt-2 space-y-1 text-sm text-slate-300">
            <li>SSC</li><li>Banking</li><li>Railway</li>
          </ul>
        </div>
        <div>
          <h5 className="font-semibold">Support</h5>
          <p className="mt-2 text-sm text-slate-300">support@testclone.dev</p>
        </div>
      </div>
    </footer>
  );
}
