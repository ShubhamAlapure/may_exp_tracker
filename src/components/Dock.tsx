'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiHome, FiList, FiPieChart, FiPlus } from 'react-icons/fi';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import { UserButton } from '@clerk/nextjs';

export default function Dock() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <FiHome size={22} /> },
    { name: 'Transactions', path: '/transactions', icon: <FiList size={22} /> },
    { name: 'Budgets', path: '/budgets', icon: <FiPieChart size={22} /> },
  ];

  return (
    <div style={{
      position: 'fixed',
      bottom: 'clamp(16px, 4vw, 32px)',
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      alignItems: 'center',
      gap: 'clamp(4px, 2vw, 12px)',
      padding: 'clamp(8px, 2vw, 12px) clamp(12px, 4vw, 24px)',
      background: 'rgba(17, 19, 25, 0.85)',
      backdropFilter: 'blur(40px)',
      WebkitBackdropFilter: 'blur(40px)',
      border: '1px solid rgba(255, 69, 0, 0.3)',
      borderRadius: '100px',
      boxShadow: '0 20px 50px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
      zIndex: 1000,
      width: 'max-content',
      maxWidth: 'calc(100vw - 32px)',
      animation: 'slideUpFadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards'
    }}>
      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 640px) {
          .dock-brand-text { display: none !important; }
          .dock-brand-container { border-right: none !important; margin-right: 0 !important; padding-right: 0 !important; }
          .dock-item { width: 40px !important; height: 40px !important; }
          .dock-item svg { width: 18px !important; height: 18px !important; }
        }
      `}} />
      {/* Brand Icon & Name */}
      <div className="dock-brand-container" style={{ display: 'flex', alignItems: 'center', gap: '12px', paddingRight: '12px', borderRight: '1px solid rgba(255,255,255,0.1)', marginRight: '4px' }}>
        <Logo size={28} />
        <span className="dock-brand-text" style={{ fontWeight: 800, fontSize: '18px', letterSpacing: '-0.02em', background: 'linear-gradient(to right, #fff, rgba(255,255,255,0.7))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          AuraFinance
        </span>
      </div>

      {navItems.map((item) => {
        const isActive = pathname === item.path;
        return (
          <Link key={item.path} href={item.path} style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '48px',
            height: '48px',
            borderRadius: '50%',
            color: isActive ? '#ffffff' : 'var(--on-surface-variant)',
            background: isActive ? 'rgba(255, 69, 0, 0.15)' : 'transparent',
            boxShadow: isActive ? '0 0 20px rgba(255, 69, 0, 0.3), inset 0 0 0 1px var(--primary)' : 'none',
            transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
          }} className="dock-item" title={item.name}>
            {item.icon}
          </Link>
        );
      })}
      
      <ThemeToggle />

      <div style={{ padding: '0 4px', display: 'flex', alignItems: 'center' }}>
        <UserButton afterSignOutUrl="/" />
      </div>
      
      <Link href="/add-expense" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '48px',
        height: '48px',
        borderRadius: '50%',
        background: 'var(--primary)',
        color: '#fff',
        boxShadow: '0 0 20px var(--primary-glow), inset 0 0 0 1px rgba(255,255,255,0.3)',
        transition: 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
      }} className="dock-item" title="Add Expense">
        <FiPlus size={24} />
      </Link>
    </div>
  );
}
