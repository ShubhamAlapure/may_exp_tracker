'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AddExpense() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    category: 'DINING',
    type: 'EXPENSE',
    status: 'COMPLETED'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          amount: parseFloat(formData.amount)
        })
      });
      
      if (response.ok) {
        router.push('/transactions');
        router.refresh();
      } else {
        alert('Failed to add transaction');
      }
    } catch (error) {
      console.error(error);
      alert('An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <header style={{ marginBottom: '40px', textAlign: 'center' }}>
        <h1 className="text-display-md">Add Transaction</h1>
        <p className="text-body-md" style={{ color: 'var(--on-surface-variant)', marginTop: '8px' }}>
          Record a new expense or income.
        </p>
      </header>

      <form className="glass-panel" style={{ padding: '32px' }} onSubmit={handleSubmit}>
        <div style={{ marginBottom: '24px' }}>
          <label className="text-label-caps" style={{ color: 'var(--on-surface-variant)', display: 'block', marginBottom: '8px' }}>Type</label>
          <div style={{ display: 'flex', gap: '16px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input type="radio" name="type" value="EXPENSE" checked={formData.type === 'EXPENSE'} onChange={handleChange} />
              Expense
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input type="radio" name="type" value="INCOME" checked={formData.type === 'INCOME'} onChange={handleChange} />
              Income
            </label>
          </div>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label className="text-label-caps" style={{ color: 'var(--on-surface-variant)', display: 'block', marginBottom: '8px' }}>Title</label>
          <input 
            type="text" 
            name="title" 
            value={formData.title} 
            onChange={handleChange} 
            className="input-glass" 
            placeholder="e.g. Apple Store"
            required
          />
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label className="text-label-caps" style={{ color: 'var(--on-surface-variant)', display: 'block', marginBottom: '8px' }}>Amount</label>
          <input 
            type="number" 
            name="amount" 
            value={formData.amount} 
            onChange={handleChange} 
            className="input-glass" 
            placeholder="0.00"
            step="0.01"
            min="0"
            required
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
          <div>
            <label className="text-label-caps" style={{ color: 'var(--on-surface-variant)', display: 'block', marginBottom: '8px' }}>Date</label>
            <input 
              type="date" 
              name="date" 
              value={formData.date} 
              onChange={handleChange} 
              className="input-glass"
              required
            />
          </div>
          <div>
            <label className="text-label-caps" style={{ color: 'var(--on-surface-variant)', display: 'block', marginBottom: '8px' }}>Category</label>
            <select 
              name="category" 
              value={formData.category} 
              onChange={handleChange} 
              className="input-glass"
              style={{ WebkitAppearance: 'none' }}
              required
            >
              <option value="DINING" style={{ color: '#000' }}>Dining</option>
              <option value="TECHNOLOGY" style={{ color: '#000' }}>Technology</option>
              <option value="TRANSPORT" style={{ color: '#000' }}>Transport</option>
              <option value="GROCERIES" style={{ color: '#000' }}>Groceries</option>
              <option value="INCOME" style={{ color: '#000' }}>Income</option>
              <option value="OTHER" style={{ color: '#000' }}>Other</option>
            </select>
          </div>
        </div>

        <button type="submit" className="btn-primary" style={{ width: '100%', padding: '16px' }} disabled={loading}>
          {loading ? 'Processing...' : 'Save Transaction'}
        </button>
      </form>
    </div>
  );
}
