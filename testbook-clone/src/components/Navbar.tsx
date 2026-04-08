'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function Navbar() {
  const { user, profile, logout } = useAuth();

  return (
    <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-2xl font-black text-brand-600">TestClone</Link>
        <div className="flex gap-3 items-center">
          <Link href="/exam-category" className="text-sm font-medium">Exams</Link>
          {profile?.role === 'admin' && (
            <Link href="/admin" className="text-sm font-medium">Admin</Link>
          )}
          {user ? (
            <>
              <Link href="/mock-test/SSC" className="rounded-lg bg-brand-600 px-3 py-2 text-sm text-white">Start Test</Link>
              <button
                onClick={() => logout()}
                className="rounded-lg border px-3 py-2 text-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="rounded-lg border px-3 py-2 text-sm">Login</Link>
              <Link href="/signup" className="rounded-lg bg-brand-600 px-3 py-2 text-sm text-white">Signup</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
