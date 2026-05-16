'use client';

import { useEffect, useState } from 'react';
import { FiSearch, FiFilter } from 'react-icons/fi';

export default function Transactions() {
  const [transactions, setTransactions] = useState<any[]>([]);

  useEffect(() => {
    fetch('/api/transactions')
      .then(res => res.json())
      .then(data => setTransactions(data));
  }, []);

  return (
    <div style={{ maxWidth: '1200px' }}>
      <header className="mobile-stack" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '40px', gap: '24px' }}>
        <div>
          <h1 className="text-display-md">Transactions</h1>
          <p className="text-body-md" style={{ color: 'var(--on-surface-variant)', marginTop: '8px' }}>
            A complete history of your finances.
          </p>
        </div>
        
        <div className="mobile-stack" style={{ display: 'flex', gap: '16px', width: 'auto' }}>
          <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', padding: '0 16px', borderRadius: 'var(--radius-full)', flexGrow: 1 }}>
            <FiSearch color="var(--on-surface-variant)" />
            <input 
              type="text" 
              placeholder="Search..." 
              style={{ background: 'transparent', border: 'none', color: 'var(--on-surface)', padding: '12px 16px', outline: 'none', width: '100%' }}
            />
          </div>
          <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px', borderRadius: 'var(--radius-full)', justifyContent: 'center' }}>
            <FiFilter /> Filter
          </button>
        </div>
      </header>

      <div className="glass-panel" style={{ padding: 'clamp(12px, 3vw, 24px)', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--glass-border)', textAlign: 'left' }}>
              <th className="text-label-caps" style={{ padding: '16px 8px', color: 'var(--on-surface-variant)' }}>Transaction</th>
              <th className="text-label-caps mobile-hide" style={{ padding: '16px 8px', color: 'var(--on-surface-variant)' }}>Category</th>
              <th className="text-label-caps" style={{ padding: '16px 8px', color: 'var(--on-surface-variant)' }}>Date</th>
              <th className="text-label-caps mobile-hide" style={{ padding: '16px 8px', color: 'var(--on-surface-variant)' }}>Status</th>
              <th className="text-label-caps" style={{ padding: '16px 8px', color: 'var(--on-surface-variant)', textAlign: 'right' }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(tx => (
              <tr key={tx.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                <td style={{ padding: '20px 8px' }}>
                  <p className="text-body-lg" style={{ fontWeight: 500 }}>{tx.title}</p>
                </td>
                <td className="mobile-hide" style={{ padding: '20px 8px' }}>
                  <span className="text-label-caps" style={{ 
                    background: 'rgba(255,255,255,0.05)', 
                    padding: '6px 12px', 
                    borderRadius: 'var(--radius-full)',
                    color: 'var(--primary)'
                  }}>
                    {tx.category}
                  </span>
                </td>
                <td style={{ padding: '20px 8px' }}>
                  <p className="text-body-md" style={{ color: 'var(--on-surface-variant)' }}>{tx.date}</p>
                </td>
                <td className="mobile-hide" style={{ padding: '20px 8px' }}>
                  <p className="text-body-md" style={{ color: tx.status === 'COMPLETED' ? 'var(--on-surface-variant)' : 'var(--primary)' }}>
                    {tx.status}
                  </p>
                </td>
                <td style={{ padding: '20px 8px', textAlign: 'right' }}>
                  <p className="text-body-lg" style={{ color: tx.type === 'INCOME' ? '#aac7ff' : 'var(--on-surface)' }}>
                    {tx.type === 'INCOME' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </p>
                </td>
              </tr>
            ))}
            {transactions.length === 0 && (
              <tr>
                <td colSpan={5} style={{ padding: '40px', textAlign: 'center', color: 'var(--on-surface-variant)' }}>
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
