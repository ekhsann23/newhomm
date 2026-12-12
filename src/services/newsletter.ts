import { BackendNotConfiguredError, supabase } from '@/lib/supabase';

export class AlreadySubscribedError extends Error {}

export async function subscribeNewsletter(email: string): Promise<void> {
  if (!supabase) throw new BackendNotConfiguredError();
  const { error } = await supabase.from('newsletter_subscribers').insert({ email: email.trim().toLowerCase() });
  if (error) {
    if (error.code === '23505') throw new AlreadySubscribedError('Email sudah terdaftar');
    throw error;
  }
}
