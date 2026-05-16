'use client';

import { useEffect, useState } from 'react';

export default function Budgets() {
  const [summary, setSummary] = useState<any>(null);

  useEffect(() => {
    fetch('/api/dashboard')
      .then(res => res.json())
      .then(data => setSummary(data));
  }, []);

  if (!summary) return <div>Loading...</div>;

  return (
    <div style={{ maxWidth: '1200px' }}>
      <header style={{ marginBottom: '40px' }}>
        <h1 className="text-display-md">Budgets</h1>
        <p className="text-body-md" style={{ color: 'var(--on-surface-variant)', marginTop: '8px' }}>
          Track your spending across different categories.
        </p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(clamp(250px, 100%, 350px), 1fr))', gap: '24px' }}>
        {Object.entries(summary.allocations).map(([category, amount]) => {
          const numAmount = amount as number;
          const budgetLimit = summary.budgetLimits?.[category] || 0;
          const percentage = budgetLimit > 0 ? Math.min((numAmount / budgetLimit) * 100, 100) : 0;
          const isOverBudget = budgetLimit > 0 && numAmount > budgetLimit;
          const isNotSet = budgetLimit === 0;

          return (
            <div key={category} className="glass-panel" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 className="text-headline-sm">{category}</h3>
              </div>
              
              <div style={{ marginBottom: '24px' }}>
                <p className="text-display-md" style={{ color: isOverBudget ? 'var(--error)' : 'var(--on-surface)' }}>
                  ₹{numAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </p>
                <p className="text-body-md" style={{ color: 'var(--on-surface-variant)' }}>
                  {isNotSet ? 'Limit not set' : `of ₹${budgetLimit.toLocaleString('en-IN', { minimumFractionDigits: 2 })} budget`}
                </p>
              </div>

              <div style={{ height: '8px', background: 'var(--glass-bg)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ 
                  height: '100%', 
                  width: `${percentage}%`, 
                  background: isOverBudget ? 'var(--error)' : 'var(--primary)',
                  boxShadow: `0 0 10px ${isOverBudget ? 'rgba(255, 180, 171, 0.5)' : 'var(--primary-glow)'}`
                }}></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
