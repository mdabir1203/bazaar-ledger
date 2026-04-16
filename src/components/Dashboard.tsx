import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Activity, Flame, Award } from 'lucide-react';
import { getTodayStats, getPendingAmount, formatTaka, getStreak, getBadges, getCustomers } from '@/lib/store';

export function Dashboard() {
  const stats = getTodayStats();
  const pending = getPendingAmount();
  const streak = getStreak();
  const badges = getBadges();
  const customerCount = getCustomers().length;

  return (
    <div className="px-4 pt-2 pb-4 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">লেনদেন</h1>
          <p className="text-xs text-muted-foreground">আজকের হিসাব • Today's Summary</p>
        </div>
        <div className="flex items-center gap-1.5 bg-primary/10 rounded-full px-3 py-1.5">
          <span className="text-xs font-medium text-primary">বিশ্বস্ত ব্যবসায়ী</span>
          <span className="text-primary">✓</span>
        </div>
      </div>

      {/* Streak Banner */}
      {streak.count > 0 && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 bg-accent/20 rounded-xl px-4 py-3"
        >
          <Flame className="w-5 h-5 text-accent-foreground" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-accent-foreground">
              {streak.count} দিন ধারাবাহিক! 🔥
            </p>
            <p className="text-xs text-muted-foreground">{streak.count} day streak — keep going!</p>
          </div>
        </motion.div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard
          label="আজ পাবো"
          sublabel="Today's Credit"
          value={formatTaka(stats.totalBaki)}
          icon={<TrendingUp className="w-4 h-4" />}
          colorClass="bg-baki/10 text-baki"
          delay={0}
        />
        <StatCard
          label="আজ পেয়েছি"
          sublabel="Today's Collection"
          value={formatTaka(stats.totalJoma)}
          icon={<TrendingDown className="w-4 h-4" />}
          colorClass="bg-joma/10 text-joma"
          delay={0.05}
        />
        <StatCard
          label="মোট বাকি"
          sublabel="Total Pending"
          value={formatTaka(pending)}
          icon={<Activity className="w-4 h-4" />}
          colorClass="bg-warning/10 text-warning-foreground"
          delay={0.1}
        />
        <StatCard
          label="মোট কাস্টমার"
          sublabel="Total Customers"
          value={String(customerCount)}
          icon={<Award className="w-4 h-4" />}
          colorClass="bg-primary/10 text-primary"
          delay={0.15}
        />
      </div>

      {/* Badges */}
      {badges.length > 0 && (
        <div>
          <p className="text-sm font-semibold text-foreground mb-2">🏅 ব্যাজ • Badges</p>
          <div className="flex flex-wrap gap-2">
            {badges.map(b => (
              <span key={b} className="bg-accent/20 text-accent-foreground text-xs font-medium px-3 py-1.5 rounded-full">
                {b}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Wisdom */}
      <div className="bg-card rounded-xl p-4 border border-border">
        <p className="text-sm text-foreground font-medium leading-relaxed">
          💡 "সম্পর্ক বজায় রেখে লেনদেন করুন, ব্যবসায় বরকত আসবে"
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Maintain relationships in transactions for business blessings.
        </p>
      </div>
    </div>
  );
}

function StatCard({ label, sublabel, value, icon, colorClass, delay }: {
  label: string; sublabel: string; value: string; icon: React.ReactNode; colorClass: string; delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.2 }}
      className="bg-card rounded-xl p-4 border border-border"
    >
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${colorClass} mb-2`}>
        {icon}
      </div>
      <p className="text-lg font-bold text-card-foreground">{value}</p>
      <p className="text-xs font-medium text-card-foreground">{label}</p>
      <p className="text-[10px] text-muted-foreground">{sublabel}</p>
    </motion.div>
  );
}
