import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, UserPlus, ChevronDown } from 'lucide-react';
import { addTransaction, getCustomers, addCustomer, formatTaka, type Customer } from '@/lib/store';

export function QuickTransaction({ onComplete }: { onComplete?: () => void }) {
  const [step, setStep] = useState<'type' | 'customer' | 'amount' | 'done'>('type');
  const [type, setType] = useState<'baki' | 'joma'>('baki');
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [showNewCustomer, setShowNewCustomer] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const customers = getCustomers();
  const filtered = customers.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.phone.includes(searchQuery)
  );

  function handleSelectType(t: 'baki' | 'joma') {
    setType(t);
    setStep('customer');
  }

  function handleSelectCustomer(c: Customer) {
    setCustomer(c);
    setStep('amount');
  }

  function handleAddNewCustomer() {
    if (!newName.trim() || !newPhone.trim()) return;
    const c = addCustomer({ name: newName.trim(), phone: newPhone.trim() });
    setCustomer(c);
    setShowNewCustomer(false);
    setStep('amount');
  }

  function handleSubmit() {
    if (!customer || !amount) return;
    addTransaction({
      customerId: customer.id,
      type,
      amount: parseFloat(amount),
      note: note || undefined,
    });
    setStep('done');
    setTimeout(() => {
      setStep('type');
      setAmount('');
      setNote('');
      setCustomer(null);
      onComplete?.();
    }, 1500);
  }

  return (
    <div className="px-4 pt-2 pb-4">
      <h2 className="text-lg font-bold text-foreground mb-1">নতুন লেনদেন</h2>
      <p className="text-xs text-muted-foreground mb-4">New Transaction</p>

      <AnimatePresence mode="wait">
        {step === 'type' && (
          <motion.div key="type" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
            <button
              onClick={() => handleSelectType('baki')}
              className="w-full touch-target flex items-center gap-4 bg-baki/10 border-2 border-baki/20 rounded-xl p-4 active:scale-[0.98] transition-transform"
            >
              <div className="w-12 h-12 rounded-full bg-baki flex items-center justify-center">
                <span className="text-baki-foreground text-lg font-bold">↑</span>
              </div>
              <div className="text-left">
                <p className="text-base font-bold text-foreground">বাকি দিলাম</p>
                <p className="text-xs text-muted-foreground">I gave credit (পাবো)</p>
              </div>
            </button>
            <button
              onClick={() => handleSelectType('joma')}
              className="w-full touch-target flex items-center gap-4 bg-joma/10 border-2 border-joma/20 rounded-xl p-4 active:scale-[0.98] transition-transform"
            >
              <div className="w-12 h-12 rounded-full bg-joma flex items-center justify-center">
                <span className="text-joma-foreground text-lg font-bold">↓</span>
              </div>
              <div className="text-left">
                <p className="text-base font-bold text-foreground">জমা পেলাম</p>
                <p className="text-xs text-muted-foreground">I received payment (পেলাম)</p>
              </div>
            </button>
          </motion.div>
        )}

        {step === 'customer' && (
          <motion.div key="customer" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="space-y-3">
            <input
              type="text"
              placeholder="🔍 কাস্টমার খুঁজুন... Search customer"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full touch-target bg-input rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring"
            />
            <div className="max-h-52 overflow-y-auto space-y-2">
              {filtered.map(c => (
                <button
                  key={c.id}
                  onClick={() => handleSelectCustomer(c)}
                  className="w-full touch-target flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3 active:scale-[0.98] transition-transform"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                    {c.name.charAt(0)}
                  </div>
                  <div className="text-left flex-1">
                    <p className="text-sm font-semibold text-card-foreground">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.phone}</p>
                  </div>
                  <ChevronDown className="w-4 h-4 text-muted-foreground rotate-[-90deg]" />
                </button>
              ))}
            </div>
            {!showNewCustomer ? (
              <button
                onClick={() => setShowNewCustomer(true)}
                className="w-full touch-target flex items-center justify-center gap-2 border-2 border-dashed border-border rounded-xl py-3 text-sm font-medium text-primary active:scale-[0.98]"
              >
                <UserPlus className="w-4 h-4" /> নতুন কাস্টমার যোগ করুন
              </button>
            ) : (
              <div className="bg-card border border-border rounded-xl p-4 space-y-3">
                <input
                  type="text"
                  placeholder="নাম / Name"
                  value={newName}
                  onChange={e => setNewName(e.target.value)}
                  className="w-full touch-target bg-input rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring"
                />
                <input
                  type="tel"
                  placeholder="ফোন / Phone"
                  value={newPhone}
                  onChange={e => setNewPhone(e.target.value)}
                  className="w-full touch-target bg-input rounded-lg px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring"
                />
                <button
                  onClick={handleAddNewCustomer}
                  className="w-full touch-target bg-primary text-primary-foreground rounded-lg py-2.5 text-sm font-semibold active:scale-[0.98]"
                >
                  যোগ করুন • Add
                </button>
              </div>
            )}
            <button onClick={() => setStep('type')} className="text-xs text-muted-foreground underline">← পিছনে যান</button>
          </motion.div>
        )}

        {step === 'amount' && (
          <motion.div key="amount" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="space-y-4">
            <div className="bg-card border border-border rounded-xl p-4 text-center">
              <p className="text-xs text-muted-foreground mb-1">
                {type === 'baki' ? 'বাকি দিচ্ছেন • Giving Credit to' : 'জমা নিচ্ছেন • Receiving from'}
              </p>
              <p className="text-base font-bold text-card-foreground">{customer?.name}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted-foreground mb-2">পরিমাণ লিখুন • Enter Amount</p>
              <div className="flex items-center justify-center gap-1">
                <span className="text-3xl font-bold text-foreground">৳</span>
                <input
                  type="number"
                  inputMode="numeric"
                  autoFocus
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                  placeholder="0"
                  className="text-4xl font-bold text-foreground bg-transparent outline-none text-center w-48"
                />
              </div>
            </div>
            <input
              type="text"
              placeholder="নোট (ঐচ্ছিক) • Note (optional)"
              value={note}
              onChange={e => setNote(e.target.value)}
              className="w-full bg-input rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring"
            />
            <button
              onClick={handleSubmit}
              disabled={!amount || parseFloat(amount) <= 0}
              className="w-full touch-target bg-primary text-primary-foreground rounded-xl py-4 text-base font-bold disabled:opacity-40 active:scale-[0.98] transition-transform"
            >
              {type === 'baki' ? '✓ বাকি দিন' : '✓ জমা করুন'} • {amount ? formatTaka(parseFloat(amount)) : '৳0'}
            </button>
            <button onClick={() => setStep('customer')} className="text-xs text-muted-foreground underline">← পিছনে যান</button>
          </motion.div>
        )}

        {step === 'done' && (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
              className="w-16 h-16 rounded-full bg-success flex items-center justify-center mb-4"
            >
              <Check className="w-8 h-8 text-success-foreground" />
            </motion.div>
            <p className="text-lg font-bold text-foreground">সফল! ✓</p>
            <p className="text-sm text-muted-foreground">Transaction saved</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
