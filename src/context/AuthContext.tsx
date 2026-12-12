import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { fetchAdminProfile, getSession, onAuthChange } from '@/services/auth';

interface AuthState {
  session: Session | null;
  isAdmin: boolean;
  adminName: string | null;
  loading: boolean;
}

const AuthContext = createContext<AuthState>({ session: null, isAdmin: false, adminName: null, loading: true });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [sessionReady, setSessionReady] = useState(false);
  const [admin, setAdmin] = useState<{ isAdmin: boolean; name: string | null; checkedFor: string | null }>({
    isAdmin: false, name: null, checkedFor: null,
  });

  useEffect(() => {
    getSession().then((s) => {
      setSession(s);
      setSessionReady(true);
    });
    return onAuthChange((s) => setSession(s));
  }, []);

  const userId = session?.user?.id ?? null;

  // Cek admin_profiles di efek terpisah (bukan di dalam callback onAuthStateChange).
  useEffect(() => {
    if (!userId) {
      setAdmin({ isAdmin: false, name: null, checkedFor: null });
      return;
    }
    let alive = true;
    fetchAdminProfile(userId)
      .then((p) => alive && setAdmin({ isAdmin: Boolean(p), name: p?.full_name ?? null, checkedFor: userId }))
      .catch(() => alive && setAdmin({ isAdmin: false, name: null, checkedFor: userId }));
    return () => {
      alive = false;
    };
  }, [userId]);

  const loading = !sessionReady || (userId !== null && admin.checkedFor !== userId);

  return (
    <AuthContext.Provider value={{ session, isAdmin: admin.isAdmin, adminName: admin.name, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
