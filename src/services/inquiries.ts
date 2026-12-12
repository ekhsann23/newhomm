import { BackendNotConfiguredError, supabase } from '@/lib/supabase';
import { normalizePhone } from '@/lib/validation';
import type { InquiryInput } from '@/types';

export async function submitInquiry(input: InquiryInput): Promise<void> {
  if (!supabase) throw new BackendNotConfiguredError();
  // Tanpa .select(): anon tidak punya izin SELECT pada inquiries (RLS).
  const { error } = await supabase.from('inquiries').insert({
    full_name: input.full_name.trim(),
    email: input.email.trim().toLowerCase(),
    phone: normalizePhone(input.phone),
    property_id: input.property_id || null,
    message: input.message.trim(),
  });
  if (error) throw error;
}
