import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { isValidEmail } from '@/lib/validation';
import { subscribeNewsletter, AlreadySubscribedError } from '@/services/newsletter';
import { BackendNotConfiguredError } from '@/lib/supabase';
import { cn } from '@/utils/cn';

export function NewsletterForm({ className }: { className?: string }) {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setMsg({ type: 'err', text: 'Masukkan alamat email yang valid.' });
      return;
    }
    setBusy(true);
    setMsg(null);
    try {
      await subscribeNewsletter(email);
      setEmail('');
      setMsg({ type: 'ok', text: 'Terima kasih, Anda sudah berlangganan.' });
    } catch (err) {
      if (err instanceof AlreadySubscribedError) setMsg({ type: 'ok', text: 'Email ini sudah terdaftar.' });
      else if (err instanceof BackendNotConfiguredError) setMsg({ type: 'err', text: 'Newsletter belum aktif: database belum dikonfigurasi.' });
      else setMsg({ type: 'err', text: 'Gagal berlangganan. Coba lagi nanti.' });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form noValidate onSubmit={onSubmit} className={className}>
      <div className="flex items-center rounded-md border border-line bg-white focus-within:border-brand">
        <label htmlFor="newsletter-email" className="sr-only">Alamat email</label>
        <input
          id="newsletter-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-11 min-w-0 flex-1 bg-transparent px-3 text-sm focus:outline-none"
          aria-invalid={msg?.type === 'err' || undefined}
        />
        <button type="submit" disabled={busy} aria-label="Berlangganan"
          className="inline-flex h-11 w-11 items-center justify-center text-ink/70 transition hover:text-brand disabled:opacity-50">
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      {msg && (
        <p className={cn('mt-2 text-xs', msg.type === 'ok' ? 'text-emerald-700' : 'text-brand')} role="status">{msg.text}</p>
      )}
    </form>
  );
}
