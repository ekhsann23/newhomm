import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { FormField } from './FormField';
import { Button } from '@/components/common/Button';
import { submitInquiry } from '@/services/inquiries';
import { listPropertyOptions } from '@/services/properties';
import { BackendNotConfiguredError } from '@/lib/supabase';
import { validateInquiry, type InquiryErrors } from '@/lib/validation';
import { t } from '@/i18n';
import { cn } from '@/utils/cn';

interface Props {
  /** Properti yang sudah terpilih (dari halaman detail). */
  defaultPropertyId?: string;
  /** Sembunyikan dropdown properti bila sudah dikunci ke satu properti. */
  lockProperty?: boolean;
  defaultMessage?: string;
  idPrefix?: string;
  className?: string;
}

const EMPTY = { full_name: '', email: '', phone: '', message: '' };

export function InquiryForm({ defaultPropertyId = '', lockProperty, defaultMessage = '', idPrefix = 'inq', className }: Props) {
  const [values, setValues] = useState({ ...EMPTY, message: defaultMessage });
  const [propertyId, setPropertyId] = useState(defaultPropertyId);
  const [options, setOptions] = useState<Array<{ id: string; title: string }>>([]);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [state, setState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [website, setWebsite] = useState(''); // honeypot anti-spam

  useEffect(() => {
    if (lockProperty) return;
    listPropertyOptions().then(setOptions).catch(() => setOptions([]));
  }, [lockProperty]);

  useEffect(() => setPropertyId(defaultPropertyId), [defaultPropertyId]);

  const set = (k: keyof typeof EMPTY) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (website) return; // bot
    const errs = validateInquiry(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`${idPrefix}-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setState('sending');
    try {
      await submitInquiry({ ...values, property_id: propertyId || null });
      setState('success');
      setValues({ ...EMPTY, message: '' });
    } catch (err) {
      console.error('[inquiry]', err);
      setErrorMsg(err instanceof BackendNotConfiguredError ? t.form.backendMissing : t.form.failed);
      setState('error');
    }
  }

  if (state === 'success') {
    return (
      <div className={cn('flex flex-col items-start gap-4 rounded-xl bg-emerald-50 p-6', className)} role="status">
        <CheckCircle2 className="h-8 w-8 text-emerald-600" aria-hidden="true" />
        <p className="text-sm leading-relaxed text-emerald-900">{t.form.success}</p>
        <Button variant="outline" size="sm" onClick={() => setState('idle')}>Kirim pesan lain</Button>
      </div>
    );
  }

  const fid = (k: string) => `${idPrefix}-${k}`;
  const aria = (k: keyof InquiryErrors) =>
    errors[k] ? { 'aria-invalid': true as const, 'aria-describedby': `${fid(k)}-error` } : {};

  return (
    <form noValidate onSubmit={onSubmit} className={cn('space-y-4', className)}>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField id={fid('full_name')} label={t.form.fullName} error={errors.full_name}>
          <input id={fid('full_name')} autoComplete="name" value={values.full_name} onChange={set('full_name')}
            className={cn('input', errors.full_name && 'input-error')} maxLength={100} {...aria('full_name')} />
        </FormField>
        <FormField id={fid('phone')} label={t.form.phone} error={errors.phone}>
          <input id={fid('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="0812xxxxxxx"
            value={values.phone} onChange={set('phone')} className={cn('input', errors.phone && 'input-error')} maxLength={20} {...aria('phone')} />
        </FormField>
      </div>
      <FormField id={fid('email')} label={t.form.email} error={errors.email}>
        <input id={fid('email')} type="email" inputMode="email" autoComplete="email" value={values.email}
          onChange={set('email')} className={cn('input', errors.email && 'input-error')} maxLength={254} {...aria('email')} />
      </FormField>
      {!lockProperty && (
        <FormField id={fid('property')} label={t.form.interested}>
          <select id={fid('property')} value={propertyId} onChange={(e) => setPropertyId(e.target.value)} className="input cursor-pointer">
            <option value="">{t.form.interestedNone}</option>
            {options.map((o) => (
              <option key={o.id} value={o.id}>{o.title}</option>
            ))}
          </select>
        </FormField>
      )}
      <FormField id={fid('message')} label={t.form.message} error={errors.message}>
        <textarea id={fid('message')} rows={5} value={values.message} onChange={set('message')}
          className={cn('input resize-y', errors.message && 'input-error')} maxLength={2000} {...aria('message')} />
      </FormField>

      {/* Honeypot: disembunyikan dari manusia */}
      <div className="hidden" aria-hidden="true">
        <label>Website<input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
      </div>

      {state === 'error' && (
        <p className="rounded-md bg-brand-soft px-4 py-3 text-sm text-brand-dark" role="alert">{errorMsg}</p>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={state === 'sending'}>
        {state === 'sending' ? t.form.sending : t.form.send}
      </Button>
    </form>
  );
}
