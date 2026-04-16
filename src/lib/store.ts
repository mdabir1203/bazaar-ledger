// Lenden local data store — offline-first, localStorage-based
// All sensitive data (NID, bKash) is stored encrypted

import { encrypt, decrypt } from './crypto';

export interface Customer {
  id: string;
  name: string;
  phone: string;
  nidEncrypted?: string; // AES-encrypted NID
  bkashEncrypted?: string; // AES-encrypted bKash number
  createdAt: number;
}

export interface Transaction {
  id: string;
  customerId: string;
  type: 'baki' | 'joma'; // credit given / payment received
  amount: number;
  note?: string;
  createdAt: number;
}

export interface TrustScore {
  customerId: string;
  score: number; // 0-100
  lastUpdated: number;
}

export interface AppState {
  customers: Customer[];
  transactions: Transaction[];
  streak: { count: number; lastDate: string };
  badges: string[];
}

const STORE_KEY = 'lenden_data';

function getStore(): AppState {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { customers: [], transactions: [], streak: { count: 0, lastDate: '' }, badges: [] };
}

function saveStore(state: AppState) {
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
}

export function getCustomers(): Customer[] {
  return getStore().customers;
}

export function addCustomer(c: Omit<Customer, 'id' | 'createdAt'> & { nid?: string; bkash?: string }): Customer {
  const state = getStore();
  const customer: Customer = {
    id: crypto.randomUUID(),
    name: c.name,
    phone: c.phone,
    nidEncrypted: c.nid ? encrypt(c.nid) : undefined,
    bkashEncrypted: c.bkash ? encrypt(c.bkash) : undefined,
    createdAt: Date.now(),
  };
  state.customers.push(customer);
  saveStore(state);
  return customer;
}

export function updateCustomer(id: string, updates: { name?: string; phone?: string; nid?: string; bkash?: string }) {
  const state = getStore();
  const idx = state.customers.findIndex(c => c.id === id);
  if (idx === -1) return;
  if (updates.name) state.customers[idx].name = updates.name;
  if (updates.phone) state.customers[idx].phone = updates.phone;
  if (updates.nid !== undefined) state.customers[idx].nidEncrypted = updates.nid ? encrypt(updates.nid) : undefined;
  if (updates.bkash !== undefined) state.customers[idx].bkashEncrypted = updates.bkash ? encrypt(updates.bkash) : undefined;
  saveStore(state);
}

export function decryptCustomerField(encrypted: string): string {
  return decrypt(encrypted);
}

export function getTransactions(customerId?: string): Transaction[] {
  const txns = getStore().transactions;
  if (customerId) return txns.filter(t => t.customerId === customerId);
  return txns;
}

export function addTransaction(t: Omit<Transaction, 'id' | 'createdAt'>): Transaction {
  const state = getStore();
  const txn: Transaction = { ...t, id: crypto.randomUUID(), createdAt: Date.now() };
  state.transactions.push(txn);
  // Update streak
  const today = new Date().toISOString().slice(0, 10);
  if (state.streak.lastDate !== today) {
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    state.streak.count = state.streak.lastDate === yesterday ? state.streak.count + 1 : 1;
    state.streak.lastDate = today;
  }
  // Check badges
  if (state.streak.count >= 7 && !state.badges.includes('নিয়মিত দোকানদার')) {
    state.badges.push('নিয়মিত দোকানদার');
  }
  if (state.streak.count >= 30 && !state.badges.includes('সেরা ব্যবসায়ী')) {
    state.badges.push('সেরা ব্যবসায়ী');
  }
  if (state.transactions.length >= 100 && !state.badges.includes('শতক হিরো')) {
    state.badges.push('শতক হিরো');
  }
  saveStore(state);
  return txn;
}

export function getStreak() {
  return getStore().streak;
}

export function getBadges() {
  return getStore().badges;
}

export interface TrustScoreBreakdown {
  total: number;
  repaymentScore: number;
  repaymentRatio: number;
  speedScore: number;
  avgDaysToRepay: number;
  consistencyScore: number;
  recentTxnCount: number;
  totalBaki: number;
  totalJoma: number;
}

export function calculateTrustScoreBreakdown(customerId: string): TrustScoreBreakdown {
  const txns = getTransactions(customerId);
  if (txns.length === 0) return { total: 50, repaymentScore: 20, repaymentRatio: 0, speedScore: 20, avgDaysToRepay: 0, consistencyScore: 10, recentTxnCount: 0, totalBaki: 0, totalJoma: 0 };

  const bakis = txns.filter(t => t.type === 'baki');
  const jomas = txns.filter(t => t.type === 'joma');
  
  const totalBaki = bakis.reduce((s, t) => s + t.amount, 0);
  const totalJoma = jomas.reduce((s, t) => s + t.amount, 0);

  const repaymentRatio = totalBaki > 0 ? Math.min(totalJoma / totalBaki, 1) : 1;
  const repaymentScore = repaymentRatio * 40;

  let speedScore = 20;
  let avgDaysToRepay = 0;
  if (bakis.length > 0 && jomas.length > 0) {
    avgDaysToRepay = jomas.reduce((sum, j) => {
      const nearestBaki = bakis.filter(b => b.createdAt < j.createdAt).pop();
      if (!nearestBaki) return sum;
      return sum + (j.createdAt - nearestBaki.createdAt) / 86400000;
    }, 0) / jomas.length;
    speedScore = Math.max(0, 30 - avgDaysToRepay);
  }

  const thirtyDaysAgo = Date.now() - 30 * 86400000;
  const recentTxnCount = txns.filter(t => t.createdAt > thirtyDaysAgo).length;
  const consistencyScore = Math.min(recentTxnCount / 10, 1) * 30;

  return {
    total: Math.round(Math.min(repaymentScore + speedScore + consistencyScore, 100)),
    repaymentScore: Math.round(repaymentScore),
    repaymentRatio: Math.round(repaymentRatio * 100),
    speedScore: Math.round(speedScore),
    avgDaysToRepay: Math.round(avgDaysToRepay * 10) / 10,
    consistencyScore: Math.round(consistencyScore),
    recentTxnCount,
    totalBaki,
    totalJoma,
  };
}

export function calculateTrustScore(customerId: string): number {
  return calculateTrustScoreBreakdown(customerId).total;
}

export function getTodayStats() {
  const today = new Date().toISOString().slice(0, 10);
  const txns = getStore().transactions.filter(t => 
    new Date(t.createdAt).toISOString().slice(0, 10) === today
  );
  const totalBaki = txns.filter(t => t.type === 'baki').reduce((s, t) => s + t.amount, 0);
  const totalJoma = txns.filter(t => t.type === 'joma').reduce((s, t) => s + t.amount, 0);
  return { totalBaki, totalJoma, count: txns.length };
}

export function getPendingAmount(): number {
  const state = getStore();
  const totalBaki = state.transactions.filter(t => t.type === 'baki').reduce((s, t) => s + t.amount, 0);
  const totalJoma = state.transactions.filter(t => t.type === 'joma').reduce((s, t) => s + t.amount, 0);
  return Math.max(0, totalBaki - totalJoma);
}

export function formatTaka(amount: number): string {
  return `৳${amount.toLocaleString('en-BD')}`;
}
