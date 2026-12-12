import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Spinner } from '@/components/common/Feedback';
import { Button } from '@/components/common/Button';
import { signOut } from '@/services/auth';

/**
 * Lapisan UX saja. Keamanan data sesungguhnya ada di RLS Supabase:
 * meski halaman ini dilewati, query non-admin tetap ditolak database.
 */
export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { session, isAdmin, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Spinner label="Memeriksa sesi…" />;
  if (!session) return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  if (!isAdmin) {
    return (
      <div className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 px-6 text-center">
        <ShieldAlert className="h-10 w-10 text-brand" aria-hidden="true" />
        <h1 className="text-xl font-semibold">Akun ini bukan admin</h1>
        <p className="text-sm text-muted">
          Anda masuk sebagai {session.user.email}, tetapi akun ini belum terdaftar di tabel admin_profiles.
        </p>
        <Button variant="outline" onClick={() => signOut()}>Keluar</Button>
      </div>
    );
  }
  return <>{children}</>;
}
