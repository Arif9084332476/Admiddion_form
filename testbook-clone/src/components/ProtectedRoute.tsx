'use client';

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ProtectedRoute({
  children,
  adminOnly = false
}: {
  children: React.ReactNode;
  adminOnly?: boolean;
}) {
  const { user, profile, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.push('/login');
      return;
    }
    if (adminOnly && profile?.role !== 'admin') {
      router.push('/');
    }
  }, [user, loading, adminOnly, profile, router]);

  if (loading || !user) {
    return <p className="p-8 text-center">Loading...</p>;
  }

  if (adminOnly && profile?.role !== 'admin') {
    return <p className="p-8 text-center">Checking permissions...</p>;
  }

  return <>{children}</>;
}
