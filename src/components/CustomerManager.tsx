import { useState } from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Shield, X } from 'lucide-react';
import { addCustomer, updateCustomer, getCustomers } from '@/lib/store';

export function CustomerManager({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [nid, setNid] = useState('');
  const [bkash, setBkash] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState(false);

  function validate(): boolean {
    const errs: Record<string, string> = {};
    if (!name.trim() || name.trim().length > 100) errs.name = 'নাম দিন (১-১০০ অক্ষর)';
    if (!phone.trim() || !/^01[3-9]\d{8}$/.test(phone.trim())) errs.phone = 'সঠিক ফোন নম্বর দিন (01XXXXXXXXX)';
    if (nid && !/^\d{10,17}$/.test(nid.trim())) errs.nid = 'NID ১০-১৭ সংখ্যার হতে হবে';
    if (bkash && !/^01[3-9]\d{8}$/.test(bkash.trim())) errs.bkash = 'সঠিক bKash নম্বর দিন';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit() {
    if (!validate()) return;
    addCustomer({
      name: name.trim(),
      phone: phone.trim(),
      nid: nid.trim() || undefined,
      bkash: bkash.trim() || undefined,
    });
    setSuccess(true);
    setTimeout(onClose, 1200);
  }

  if (success) {
    return (
      <div className="px-4 py-12 text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-4xl mb-3">✓</motion.div>
        <p className="text-base font-bold text-foreground">কাস্টমার যোগ হয়েছে!</p>
      </div>
    );
  }

  return (
    <div className="px-4 pt-2 pb-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-foreground">নতুন কাস্টমার</h2>
          <p className="text-xs text-muted-foreground">Add New Customer</p>
        </div>
        <button onClick={onClose} className="p-2"><X className="w-5 h-5 text-muted-foreground" /></button>
      </div>

      <div className="space-y-4">
        <Field label="নাম • Name" error={errors.name}>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="কাস্টমারের নাম"
            maxLength={100}
            className="w-full touch-target bg-input rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring"
          />
        </Field>
        <Field label="ফোন • Phone" error={errors.phone}>
          <input
            type="tel"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            placeholder="01XXXXXXXXX"
            maxLength={11}
            inputMode="numeric"
            className="w-full touch-target bg-input rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring"
          />
        </Field>

        <div className="border-t border-border pt-4">
          <div className="flex items-center gap-2 mb-3">
            <Shield className="w-4 h-4 text-primary" />
            <p className="text-xs font-semibold text-foreground">নিরাপদ তথ্য • Secure Info (ঐচ্ছিক)</p>
          </div>
          <p className="text-[10px] text-muted-foreground mb-3">🔒 এনক্রিপ্টেড — শুধু আপনি দেখতে পারবেন</p>
          
          <div className="space-y-3">
            <Field label="NID নম্বর" error={errors.nid}>
              <input
                type="text"
                value={nid}
                onChange={e => setNid(e.target.value)}
                placeholder="জাতীয় পরিচয়পত্র নম্বর"
                maxLength={17}
                inputMode="numeric"
                className="w-full touch-target bg-input rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring"
              />
            </Field>
            <Field label="bKash নম্বর" error={errors.bkash}>
              <input
                type="tel"
                value={bkash}
                onChange={e => setBkash(e.target.value)}
                placeholder="01XXXXXXXXX"
                maxLength={11}
                inputMode="numeric"
                className="w-full touch-target bg-input rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring"
              />
            </Field>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="w-full touch-target bg-primary text-primary-foreground rounded-xl py-4 text-base font-bold active:scale-[0.98] transition-transform"
        >
          <UserPlus className="w-4 h-4 inline mr-2" /> কাস্টমার যোগ করুন
        </button>
      </div>
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="text-xs font-medium text-foreground mb-1.5 block">{label}</label>
      {children}
      {error && <p className="text-[10px] text-destructive mt-1">{error}</p>}
    </div>
  );
}
