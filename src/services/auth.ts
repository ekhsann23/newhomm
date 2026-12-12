import type { Session } from '@supabase/supabase-js';
import { BackendNotConfiguredError, supabase } from '@/lib/supabase';

export async function signIn(email: string, password: string): Promise<void> {
  if (!supabase) throw new BackendNotConfiguredError();
  const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
  if (error) throw error;
}

export async function signOut(): Promise<void> {
  if (!supabase) return;
  await supabase.auth.signOut();
}

export async function getSession(): Promise<Session | null> {
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data.session;
}

export function onAuthChange(cb: (session: Session | null) => void): () => void {
  if (!supabase) return () => undefined;
  const { data } = supabase.auth.onAuthStateChange((_event, session) => cb(session));
  return () => data.subscription.unsubscribe();
}

/** Admin = user yang punya baris di admin_profiles (dibaca via RLS: hanya profil sendiri). */
export async function fetchAdminProfile(userId: string): Promise<{ full_name: string | null; role: string } | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('admin_profiles')
    .select('full_name, role')
    .eq('user_id', userId)
    .maybeSingle();
  if (error) throw error;
  return data;
}
