import { useEffect, useState, type FormEvent } from 'react';
import { Upload } from 'lucide-react';
import { AdminPageHeader } from '@/components/admin/AdminLayout';
import { Notice } from '@/components/admin/Notice';
import { Button } from '@/components/common/Button';
import { Spinner } from '@/components/common/Feedback';
import { FormField } from '@/components/forms/FormField';
import { fetchSettings } from '@/services/settings';
import { adminErrorMessage, saveSettings, uploadLogo } from '@/services/admin';
import { isValidEmail, isValidPhone } from '@/lib/validation';
import type { SiteSettings, SocialLinks } from '@/types';

const SOCIALS: Array<keyof SocialLinks> = ['instagram', 'facebook', 'twitter', 'youtube', 'tiktok', 'linkedin'];
const TEXT_FIELDS: Array<{ k: keyof SiteSettings; label: string; area?: boolean; hint?: string }> = [
  { k: 'brand_name', label: 'Nama brand' },
  { k: 'hero_headline', label: 'Headline homepage' },
  { k: 'hero_subheadline', label: 'Subheadline homepage', area: true },
  { k: 'brand_description', label: 'Deskripsi brand (footer & about)', area: true },
  { k: 'whatsapp_number', label: 'Nomor WhatsApp', hint: 'Contoh 0812xxxxxxx. Kosongkan untuk menyembunyikan tombol WhatsApp.' },
  { k: 'contact_phone', label: 'Nomor telepon', hint: 'Kosongkan untuk menyembunyikan.' },
  { k: 'contact_email', label: 'Email kontak', hint: 'Kosongkan untuk menyembunyikan.' },
  { k: 'office_address', label: 'Alamat kantor', area: true, hint: 'Isi hanya bila alamat resmi sudah ada.' },
  { k: 'footer_note', label: 'Catatan footer', hint: 'Teks setelah © tahun & nama brand.' },
];

export default function AdminSettings() {
  const [s, setS] = useState<SiteSettings | null>(null);
  const [busy, setBusy] = useState(false);
  const [logoBusy, setLogoBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    fetchSettings().then(setS).catch((e) => setMsg({ kind: 'err', text: adminErrorMessage(e) }));
  }, []);

  if (!s) return msg ? <Notice kind="err">{msg.text}</Notice> : <Spinner />;

  const set = (k: keyof SiteSettings, v: unknown) => setS((prev) => (prev ? { ...prev, [k]: v } : prev));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!s) return;
    if (!s.brand_name.trim()) return setMsg({ kind: 'err', text: 'Nama brand wajib diisi.' });
    if (s.contact_email && !isValidEmail(s.contact_email)) return setMsg({ kind: 'err', text: 'Format email kontak tidak valid.' });
    if (s.whatsapp_number && !isValidPhone(s.whatsapp_number)) return setMsg({ kind: 'err', text: 'Nomor WhatsApp tidak valid (gunakan nomor Indonesia, contoh 0812…).' });
    const social: SocialLinks = {};
    for (const k of SOCIALS) {
      const v = (s.social_links?.[k] ?? '').trim();
      if (!v) continue;
      if (!/^https:\/\/[^\s]+$/.test(v)) return setMsg({ kind: 'err', text: `Link ${k} harus diawali https://` });
      social[k] = v;
    }
    setBusy(true);
    setMsg(null);
    try {
      const trimmed = Object.fromEntries(
        Object.entries(s).map(([k, v]) => [k, typeof v === 'string' ? v.trim() : v]),
      ) as unknown as SiteSettings;
      await saveSettings({ ...trimmed, social_links: social });
      setMsg({ kind: 'ok', text: 'Pengaturan tersimpan. Muat ulang website untuk melihat perubahan.' });
    } catch (e2) {
      setMsg({ kind: 'err', text: adminErrorMessage(e2) });
    } finally {
      setBusy(false);
    }
  }

  async function onLogo(file?: File) {
    if (!file) return;
    setLogoBusy(true);
    try {
      const url = await uploadLogo(file);
      await saveSettings({ logo_url: url });
      set('logo_url', url);
      setMsg({ kind: 'ok', text: 'Logo diperbarui.' });
    } catch (e) {
      setMsg({ kind: 'err', text: adminErrorMessage(e) });
    } finally {
      setLogoBusy(false);
    }
  }

  async function removeLogo() {
    try {
      await saveSettings({ logo_url: null });
      set('logo_url', null);
    } catch (e) {
      setMsg({ kind: 'err', text: adminErrorMessage(e) });
    }
  }

  return (
    <>
      <AdminPageHeader title="Pengaturan website" description="Konten yang tampil di website, tanpa perlu mengubah kode." />
      {msg && <div className="mb-4"><Notice kind={msg.kind}>{msg.text}</Notice></div>}
      <form noValidate onSubmit={onSubmit} className="grid gap-6 xl:grid-cols-[1fr_320px]">
        <div className="space-y-4 rounded-xl bg-white p-5 shadow-card md:p-6">
          {TEXT_FIELDS.map(({ k, label, area, hint }) => (
            <FormField key={k} id={`set-${k}`} label={label} hint={hint}>
              {area ? (
                <textarea id={`set-${k}`} rows={3} className="input" value={(s[k] as string) ?? ''} onChange={(e) => set(k, e.target.value)} />
              ) : (
                <input id={`set-${k}`} className="input" value={(s[k] as string) ?? ''} onChange={(e) => set(k, e.target.value)} />
              )}
            </FormField>
          ))}
          <fieldset className="grid gap-4 sm:grid-cols-2">
            <legend className="label mb-2">Social media (kosongkan bila tidak ada)</legend>
            {SOCIALS.map((k) => (
              <FormField key={k} id={`soc-${k}`} label={k}>
                <input id={`soc-${k}`} type="url" className="input" placeholder="https://" value={s.social_links?.[k] ?? ''}
                  onChange={(e) => set('social_links', { ...s.social_links, [k]: e.target.value })} />
              </FormField>
            ))}
          </fieldset>
        </div>
        <div className="space-y-6">
          <div className="rounded-xl bg-white p-5 shadow-card">
            <h2 className="font-semibold">Logo</h2>
            <p className="mt-1 text-xs text-muted">Tanpa logo, nama brand ditampilkan sebagai teks.</p>
            {s.logo_url && <img src={s.logo_url} alt="Logo saat ini" className="mt-4 h-12 w-auto" />}
            <label className="mt-4 flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-line px-4 text-sm hover:border-brand hover:text-brand">
              <Upload className="h-4 w-4" aria-hidden="true" />{logoBusy ? 'Mengunggah…' : 'Unggah logo'}
              <input type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" disabled={logoBusy}
                onChange={(e) => { onLogo(e.target.files?.[0]); e.target.value = ''; }} />
            </label>
            {s.logo_url && <Button variant="ghost" size="sm" className="mt-2 w-full" onClick={removeLogo}>Hapus logo</Button>}
          </div>
          <Button type="submit" size="lg" className="w-full" disabled={busy}>{busy ? 'Menyimpan…' : 'Simpan pengaturan'}</Button>
        </div>
      </form>
    </>
  );
}
