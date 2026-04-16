import { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Shield, Eye, EyeOff, ChevronRight, BarChart3 } from 'lucide-react';
import { getCustomers, getTransactions, calculateTrustScore, formatTaka, decryptCustomerField, type Customer } from '@/lib/store';
import { TrustScoreDetail } from '@/components/TrustScoreDetail';

export function CustomerLedger() {
  const customers = getCustomers();
  const [selected, setSelected] = useState<Customer | null>(null);
  const [showTrustScore, setShowTrustScore] = useState<Customer | null>(null);
  const [showNid, setShowNid] = useState(false);
  const [showBkash, setShowBkash] = useState(false);

  if (showTrustScore) {
    return <TrustScoreDetail customer={showTrustScore} onBack={() => setShowTrustScore(null)} />;
  }

  if (selected) {
    return (
      <CustomerDetail 
        customer={selected} 
        onBack={() => { setSelected(null); setShowNid(false); setShowBkash(false); }}
        showNid={showNid}
        showBkash={showBkash}
        onToggleNid={() => setShowNid(!showNid)}
        onToggleBkash={() => setShowBkash(!showBkash)}
        onShowTrustScore={() => { setShowTrustScore(selected); setSelected(null); }}
      />
    );
  }

  return (
    <div className="px-4 pt-2 pb-4">
      <h2 className="text-lg font-bold text-foreground mb-1">কাস্টমার খাতা</h2>
      <p className="text-xs text-muted-foreground mb-4">Customer Ledger</p>
      
      {customers.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-4xl mb-3">📒</p>
          <p className="text-sm text-muted-foreground">কোনো কাস্টমার নেই</p>
          <p className="text-xs text-muted-foreground">No customers yet. Add one via transactions!</p>
        </div>
      ) : (
        <div className="space-y-2">
          {customers.map((c, i) => {
            const txns = getTransactions(c.id);
            const totalBaki = txns.filter(t => t.type === 'baki').reduce((s, t) => s + t.amount, 0);
            const totalJoma = txns.filter(t => t.type === 'joma').reduce((s, t) => s + t.amount, 0);
            const balance = totalBaki - totalJoma;
            const score = calculateTrustScore(c.id);

            return (
              <motion.button
                key={c.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                onClick={() => setSelected(c)}
                className="w-full touch-target flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3 active:scale-[0.98] transition-transform"
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                  balance > 0 ? 'bg-baki/10 text-baki' : balance < 0 ? 'bg-joma/10 text-joma' : 'bg-primary/10 text-primary'
                }`}>
                  {c.name.charAt(0)}
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-semibold text-card-foreground">{c.name}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">বিশ্বাস: {score}</span>
                    <TrustDots score={score} />
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-bold ${balance > 0 ? 'text-baki' : balance < 0 ? 'text-joma' : 'text-foreground'}`}>
                    {balance > 0 ? `পাবো ${formatTaka(balance)}` : balance < 0 ? `দেব ${formatTaka(-balance)}` : '✓ সমান'}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </motion.button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function TrustDots({ score }: { score: number }) {
  const filled = Math.round(score / 20);
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className={`w-1.5 h-1.5 rounded-full ${i < filled ? 'bg-primary' : 'bg-border'}`} />
      ))}
    </div>
  );
}

function CustomerDetail({ customer, onBack, showNid, showBkash, onToggleNid, onToggleBkash, onShowTrustScore }: {
  customer: Customer; onBack: () => void;
  showNid: boolean; showBkash: boolean; onToggleNid: () => void; onToggleBkash: () => void;
  onShowTrustScore: () => void;
}) {
  const txns = getTransactions(customer.id).sort((a, b) => b.createdAt - a.createdAt);
  const score = calculateTrustScore(customer.id);
  const totalBaki = txns.filter(t => t.type === 'baki').reduce((s, t) => s + t.amount, 0);
  const totalJoma = txns.filter(t => t.type === 'joma').reduce((s, t) => s + t.amount, 0);
  const balance = totalBaki - totalJoma;

  function handleSendSMS() {
    const msg = `আসসালামু আলাইকুম ${customer.name}, আপনার ${formatTaka(balance)} বাকি আছে। সুবিধামতো পরিশোধ করুন। ধন্যবাদ।`;
    window.open(`sms:${customer.phone}?body=${encodeURIComponent(msg)}`);
  }

  return (
    <div className="px-4 pt-2 pb-4">
      <button onClick={onBack} className="text-xs text-muted-foreground underline mb-3">← খাতায় ফিরুন</button>
      
      <div className="bg-card border border-border rounded-xl p-4 mb-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary text-lg font-bold">
            {customer.name.charAt(0)}
          </div>
          <div className="flex-1">
            <p className="text-base font-bold text-card-foreground">{customer.name}</p>
            <p className="text-xs text-muted-foreground">{customer.phone}</p>
          </div>
          <button onClick={onShowTrustScore} className="text-right group">
            <p className="text-xs text-muted-foreground">বিশ্বাস স্কোর</p>
            <p className="text-lg font-bold text-primary group-active:scale-95 transition-transform">{score}</p>
            <p className="text-[9px] text-primary/70">বিস্তারিত →</p>
          </button>
        </div>

        {/* Secure fields */}
        <div className="space-y-2 border-t border-border pt-3">
          {customer.nidEncrypted && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">NID:</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-card-foreground">
                  {showNid ? decryptCustomerField(customer.nidEncrypted) : '••••••••••'}
                </span>
                <button onClick={onToggleNid} className="p-1">
                  {showNid ? <EyeOff className="w-3.5 h-3.5 text-muted-foreground" /> : <Eye className="w-3.5 h-3.5 text-muted-foreground" />}
                </button>
              </div>
            </div>
          )}
          {customer.bkashEncrypted && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">bKash:</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-card-foreground">
                  {showBkash ? decryptCustomerField(customer.bkashEncrypted) : '••••••••••'}
                </span>
                <button onClick={onToggleBkash} className="p-1">
                  {showBkash ? <EyeOff className="w-3.5 h-3.5 text-muted-foreground" /> : <Eye className="w-3.5 h-3.5 text-muted-foreground" />}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Balance */}
        <div className="flex gap-3 mt-3 border-t border-border pt-3">
          <div className="flex-1 text-center">
            <p className="text-xs text-muted-foreground">বাকি দিয়েছি</p>
            <p className="text-sm font-bold text-baki">{formatTaka(totalBaki)}</p>
          </div>
          <div className="flex-1 text-center">
            <p className="text-xs text-muted-foreground">জমা পেয়েছি</p>
            <p className="text-sm font-bold text-joma">{formatTaka(totalJoma)}</p>
          </div>
          <div className="flex-1 text-center">
            <p className="text-xs text-muted-foreground">ব্যালেন্স</p>
            <p className={`text-sm font-bold ${balance > 0 ? 'text-baki' : 'text-joma'}`}>
              {balance > 0 ? `পাবো ${formatTaka(balance)}` : balance < 0 ? `দেব ${formatTaka(-balance)}` : '✓ সমান'}
            </p>
          </div>
        </div>
      </div>

      {/* SMS Button */}
      {balance > 0 && (
        <button
          onClick={handleSendSMS}
          className="w-full touch-target flex items-center justify-center gap-2 bg-accent text-accent-foreground rounded-xl py-3 mb-4 font-semibold text-sm active:scale-[0.98]"
        >
          <MessageSquare className="w-4 h-4" /> রিমাইন্ডার পাঠান • Send Reminder
        </button>
      )}

      {/* Transaction list */}
      <p className="text-sm font-semibold text-foreground mb-2">লেনদেনের ইতিহাস</p>
      <div className="space-y-2">
        {txns.length === 0 ? (
          <p className="text-xs text-muted-foreground text-center py-6">কোনো লেনদেন নেই</p>
        ) : txns.slice(0, 20).map(t => (
          <div key={t.id} className="flex items-center gap-3 bg-card border border-border rounded-lg px-3 py-2.5">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
              t.type === 'baki' ? 'bg-baki/10 text-baki' : 'bg-joma/10 text-joma'
            }`}>
              {t.type === 'baki' ? '↑' : '↓'}
            </div>
            <div className="flex-1">
              <p className="text-xs font-medium text-card-foreground">
                {t.type === 'baki' ? 'বাকি দিলাম' : 'জমা পেলাম'}
              </p>
              {t.note && <p className="text-[10px] text-muted-foreground">{t.note}</p>}
              <p className="text-[10px] text-muted-foreground">{new Date(t.createdAt).toLocaleDateString('bn-BD')}</p>
            </div>
            <p className={`text-sm font-bold ${t.type === 'baki' ? 'text-baki' : 'text-joma'}`}>
              {t.type === 'baki' ? '+' : '-'}{formatTaka(t.amount)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
