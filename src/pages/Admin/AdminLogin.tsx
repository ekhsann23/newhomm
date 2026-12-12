import { useState, type FormEvent } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { Logo } from '@/components/common/Logo';
import { Button } from '@/components/common/Button';
import { FormField } from '@/components/forms/FormField';
import { Notice } from '@/components/admin/Notice';
import { useAuth } from '@/context/AuthContext';
import { signIn } from '@/services/auth';
import { isSupabaseConfigured } from '@/lib/supabase';
import { isValidEmail } from '@/lib/validation';

export default function AdminLogin() {
  const { session, isAdmin, loading } = useAuth();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from || '/admin';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  if (!loading && session && isAdmin) return <Navigate to={from} replace />;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!isValidEmail(email)) return setError('Masukkan email yang valid.');
    if (!password) return setError('Masukkan password.');
    setBusy(true);
    setError('');
    try {
      await signIn(email, password);
    } catch (err) {
      const msg = (err as { message?: string })?.message ?? '';
      setError(/invalid login/i.test(msg) ? 'Email atau password salah.' : 'Gagal masuk. Coba lagi beberapa saat.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface px-5 py-12">
      <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-soft">
        <Logo />
        <h1 className="mt-6 flex items-center gap-2 text-xl font-semibold"><Lock className="h-5 w-5 text-brand" aria-hidden="true" />Login Admin</h1>
        {!isSupabaseConfigured ? (
          <div className="mt-6"><Notice kind="err">Database belum dikonfigurasi, login admin tidak tersedia.</Notice></div>
        ) : (
          <form noValidate onSubmit={onSubmit} className="mt-6 space-y-4">
            <FormField id="admin-email" label="Email">
              <input id="admin-email" type="email" autoComplete="username" className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
            </FormField>
            <FormField id="admin-password" label="Password">
              <input id="admin-password" type="password" autoComplete="current-password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} />
            </FormField>
            {error && <Notice kind="err">{error}</Notice>}
            {session && !loading && !isAdmin && (
              <Notice kind="err">Akun {session.user.email} belum terdaftar sebagai admin.</Notice>
            )}
            <Button type="submit" size="lg" className="w-full" disabled={busy}>{busy ? 'Memproses…' : 'Masuk'}</Button>
          </form>
        )}
      </div>
    </div>
  );
}
