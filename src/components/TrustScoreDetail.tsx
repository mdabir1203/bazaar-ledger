import { motion } from 'framer-motion';
import { ArrowLeft, TrendingUp, Zap, Calendar, Info } from 'lucide-react';
import { calculateTrustScoreBreakdown, formatTaka, type Customer, type TrustScoreBreakdown } from '@/lib/store';
import { Progress } from '@/components/ui/progress';

export function TrustScoreDetail({ customer, onBack }: { customer: Customer; onBack: () => void }) {
  const b = calculateTrustScoreBreakdown(customer.id);

  return (
    <div className="px-4 pt-2 pb-4 space-y-4">
      <button onClick={onBack} className="text-xs text-muted-foreground underline flex items-center gap-1">
        <ArrowLeft className="w-3 h-3" /> ফিরে যান
      </button>

      {/* Header */}
      <div className="text-center">
        <p className="text-xs text-muted-foreground mb-1">বিশ্বাস স্কোর • Trust Score</p>
        <p className="text-sm text-muted-foreground">{customer.name}</p>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="relative w-28 h-28 mx-auto my-4"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
            <circle cx="50" cy="50" r="42" fill="none" stroke="var(--border)" strokeWidth="8" />
            <circle
              cx="50" cy="50" r="42" fill="none"
              stroke={b.total >= 70 ? 'var(--success)' : b.total >= 40 ? 'var(--warning)' : 'var(--destructive)'}
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${b.total * 2.64} 264`}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-foreground">{b.total}</span>
            <span className="text-[10px] text-muted-foreground">/100</span>
          </div>
        </motion.div>
        <p className={`text-sm font-semibold ${b.total >= 70 ? 'text-success' : b.total >= 40 ? 'text-warning-foreground' : 'text-destructive'}`}>
          {b.total >= 70 ? '🟢 বিশ্বস্ত • Trusted' : b.total >= 40 ? '🟡 মোটামুটি • Average' : '🔴 ঝুঁকিপূর্ণ • Risky'}
        </p>
      </div>

      {/* Factors */}
      <div className="space-y-3">
        <FactorCard
          icon={<TrendingUp className="w-4 h-4" />}
          label="পরিশোধ হার • Repayment Ratio"
          score={b.repaymentScore}
          maxScore={40}
          detail={`${b.repaymentRatio}% পরিশোধ — ${formatTaka(b.totalJoma)} / ${formatTaka(b.totalBaki)}`}
          tip="বাকির কতটুকু ফেরত এসেছে তা দেখায়। বেশি ফেরত = বেশি স্কোর।"
          delay={0}
        />
        <FactorCard
          icon={<Zap className="w-4 h-4" />}
          label="পরিশোধের গতি • Repayment Speed"
          score={b.speedScore}
          maxScore={30}
          detail={b.avgDaysToRepay > 0 ? `গড়ে ${b.avgDaysToRepay} দিনে পরিশোধ` : 'তথ্য নেই'}
          tip="বাকি দেওয়ার পর কত দ্রুত টাকা ফেরত আসে। দ্রুত = বেশি স্কোর।"
          delay={0.05}
        />
        <FactorCard
          icon={<Calendar className="w-4 h-4" />}
          label="ধারাবাহিকতা • Consistency"
          score={b.consistencyScore}
          maxScore={30}
          detail={`গত ৩০ দিনে ${b.recentTxnCount}টি লেনদেন`}
          tip="গত ৩০ দিনে নিয়মিত লেনদেন হলে স্কোর বাড়ে।"
          delay={0.1}
        />
      </div>

      {/* Tips */}
      <div className="bg-card border border-border rounded-xl p-4">
        <div className="flex items-start gap-2">
          <Info className="w-4 h-4 text-primary mt-0.5 shrink-0" />
          <div>
            <p className="text-xs font-semibold text-foreground mb-1">স্কোর বাড়ানোর উপায়</p>
            <ul className="text-[11px] text-muted-foreground space-y-1 list-disc list-inside">
              {b.repaymentRatio < 80 && <li>বাকি পরিশোধ বাড়ান — এখন {b.repaymentRatio}%</li>}
              {b.avgDaysToRepay > 7 && <li>দ্রুত টাকা ফেরত নিন — এখন গড়ে {b.avgDaysToRepay} দিন</li>}
              {b.recentTxnCount < 5 && <li>নিয়মিত লেনদেন রেকর্ড করুন</li>}
              {b.total >= 80 && <li>👏 চমৎকার! স্কোর ভালো আছে।</li>}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function FactorCard({ icon, label, score, maxScore, detail, tip, delay }: {
  icon: React.ReactNode; label: string; score: number; maxScore: number; detail: string; tip: string; delay: number;
}) {
  const pct = maxScore > 0 ? (score / maxScore) * 100 : 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-card border border-border rounded-xl p-4"
    >
      <div className="flex items-center gap-2 mb-2">
        <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center text-primary">{icon}</div>
        <div className="flex-1">
          <p className="text-xs font-semibold text-card-foreground">{label}</p>
        </div>
        <span className="text-sm font-bold text-primary">{score}/{maxScore}</span>
      </div>
      <Progress value={pct} className="h-2 mb-2" />
      <p className="text-[11px] text-card-foreground">{detail}</p>
      <p className="text-[10px] text-muted-foreground mt-1">{tip}</p>
    </motion.div>
  );
}
