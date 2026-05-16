'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';

interface DashboardSummary {
  totalBalance: number;
  totalIncome: number;
  totalExpense: number;
  allocations: Record<string, number>;
}

export default function Dashboard() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [transactions, setTransactions] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/dashboard')
      .then(res => res.json())
      .then(data => setSummary(data));
      
    fetch('/api/transactions')
      .then(res => res.json())
      .then(data => setTransactions(data.slice(0, 5))); // Latest 5
  }, []);

  if (!summary) return <div>Loading...</div>;

  return (
    <div style={{ maxWidth: '1200px', paddingBottom: '60px' }}>
      <header className="animate-slide-up" style={{ marginBottom: '40px' }}>
        <p className="text-label-caps" style={{ color: 'var(--primary)' }}>Overview</p>
        <h1 className="text-display-md" style={{ marginTop: '8px' }}>
          ₹{summary.totalBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
        </h1>
        <p className="text-body-md" style={{ color: 'var(--on-surface-variant)' }}>Total Balance</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '40px' }}>
        <div className="glass-panel hover-lift animate-slide-up delay-100" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <FiTrendingUp color="var(--primary)" size={24} />
            <h2 className="text-headline-sm">Income</h2>
          </div>
          <p className="text-display-md" style={{ color: 'var(--primary)' }}>
            +₹{summary.totalIncome.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </p>
        </div>
        
        <div className="glass-panel hover-lift animate-slide-up delay-200" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <FiTrendingDown color="var(--error)" size={24} />
            <h2 className="text-headline-sm">Expenses</h2>
          </div>
          <p className="text-display-md" style={{ color: 'var(--on-surface)' }}>
            -₹{summary.totalExpense.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div className="glass-panel animate-slide-up delay-300" style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h3 className="text-headline-sm">Recent Transactions</h3>
            <Link href="/transactions" className="text-label-caps" style={{ color: 'var(--primary)' }}>View All</Link>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {transactions.map(tx => (
              <div key={tx.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '16px', borderBottom: '1px solid var(--glass-border)' }}>
                <div>
                  <p className="text-body-lg" style={{ fontWeight: 600 }}>{tx.title}</p>
                  <p className="text-label-caps" style={{ color: 'var(--on-surface-variant)', marginTop: '4px' }}>
                    {tx.date} • {tx.category}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p className="text-body-lg" style={{ color: tx.type === 'INCOME' ? 'var(--primary)' : 'var(--on-surface)' }}>
                    {tx.type === 'INCOME' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </p>
                  <p className="text-label-caps" style={{ color: tx.status === 'COMPLETED' ? 'var(--on-surface-variant)' : 'var(--primary)', marginTop: '4px' }}>
                    {tx.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel animate-slide-up delay-400" style={{ padding: '24px' }}>
          <h3 className="text-headline-sm" style={{ marginBottom: '24px' }}>Spending Allocation</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {Object.entries(summary.allocations).map(([category, amount]) => {
              const percentage = summary.totalExpense > 0 ? (amount / summary.totalExpense) * 100 : 0;
              return (
                <div key={category}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span className="text-body-md">{category}</span>
                    <span className="text-body-md" style={{ color: 'var(--on-surface-variant)' }}>{percentage.toFixed(0)}%</span>
                  </div>
                  <div style={{ height: '6px', background: 'var(--glass-bg)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${percentage}%`, background: 'var(--primary)' }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
