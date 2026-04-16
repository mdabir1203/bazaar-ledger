import { createFileRoute } from '@tanstack/react-router';
import { useState, useCallback } from 'react';
import { Home, PlusCircle, BookOpen, UserPlus, Download } from 'lucide-react';
import { Dashboard } from '@/components/Dashboard';
import { QuickTransaction } from '@/components/QuickTransaction';
import { CustomerLedger } from '@/components/CustomerLedger';
import { CustomerManager } from '@/components/CustomerManager';
import { DataExport } from '@/components/DataExport';

export const Route = createFileRoute('/')({
  component: LendenApp,
  head: () => ({
    meta: [
      { title: 'লেনদেন — Lenden | Smart Hisab Khata' },
      { name: 'description', content: 'বাংলাদেশের ব্যবসায়ীদের জন্য স্মার্ট হিসাব খাতা। Track baki, joma, and build trust scores.' },
      { name: 'theme-color', content: '#059669' },
    ],
  }),
});

type Tab = 'dashboard' | 'transaction' | 'ledger' | 'add-customer' | 'export';

function LendenApp() {
  const [tab, setTab] = useState<Tab>('dashboard');
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = useCallback(() => setRefreshKey(k => k + 1), []);

  return (
    <div className="min-h-screen bg-background flex flex-col max-w-md mx-auto">
      {/* Content */}
      <div className="flex-1 overflow-y-auto pb-20" key={refreshKey}>
        {tab === 'dashboard' && <Dashboard />}
        {tab === 'transaction' && <QuickTransaction onComplete={() => { refresh(); setTab('dashboard'); }} />}
        {tab === 'ledger' && <CustomerLedger />}
        {tab === 'add-customer' && <CustomerManager onClose={() => { refresh(); setTab('ledger'); }} />}
        {tab === 'export' && <DataExport onClose={() => { refresh(); setTab('dashboard'); }} />}
      </div>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border safe-bottom">
        <div className="max-w-md mx-auto flex">
          <NavItem icon={<Home className="w-5 h-5" />} label="হোম" active={tab === 'dashboard'} onClick={() => { refresh(); setTab('dashboard'); }} />
          <NavItem icon={<PlusCircle className="w-5 h-5" />} label="লেনদেন" active={tab === 'transaction'} onClick={() => setTab('transaction')} />
          <NavItem icon={<BookOpen className="w-5 h-5" />} label="খাতা" active={tab === 'ledger'} onClick={() => { refresh(); setTab('ledger'); }} />
          <NavItem icon={<UserPlus className="w-5 h-5" />} label="কাস্টমার" active={tab === 'add-customer'} onClick={() => setTab('add-customer')} />
          <NavItem icon={<Download className="w-5 h-5" />} label="ব্যাকআপ" active={tab === 'export'} onClick={() => setTab('export')} />
        </div>
      </nav>
    </div>
  );
}
function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode; label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 touch-target flex flex-col items-center justify-center py-2 transition-colors ${
        active ? 'text-primary' : 'text-muted-foreground'
      }`}
    >
      {icon}
      <span className="text-[10px] font-medium mt-0.5">{label}</span>
    </button>
  );
}
