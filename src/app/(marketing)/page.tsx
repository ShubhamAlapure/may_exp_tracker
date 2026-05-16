'use client';

import Link from 'next/link';
import { FiCheckCircle, FiArrowRight, FiActivity, FiCpu, FiShield } from 'react-icons/fi';
import Logo from '@/components/Logo';
import ThemeToggle from '@/components/ThemeToggle';
import { SignedIn, SignedOut, useClerk } from '@clerk/nextjs';

export default function LandingPage() {
  const { openSignIn, openSignUp } = useClerk();

  return (
    <div style={{ paddingBottom: '120px', overflowX: 'hidden' }}>
      {/* Navigation */}
      {/* Navigation */}
      <nav style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        padding: 'clamp(16px, 4vw, 24px) var(--container-padding)', 
        borderBottom: '1px solid rgba(255,255,255,0.05)', 
        backdropFilter: 'blur(10px)', 
        position: 'sticky', 
        top: 0, 
        zIndex: 100 
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Logo size={32} />
          <span className="text-headline-sm" style={{ fontWeight: 800, letterSpacing: '-0.02em' }}>AuraFinance</span>
        </div>
        <div style={{ display: 'flex', gap: 'clamp(12px, 3vw, 40px)', alignItems: 'center' }}>
          <div className="mobile-hide">
            <ThemeToggle />
          </div>
          <Link href="#features" className="text-body-md hover-glow mobile-hide" style={{ color: 'var(--on-surface-variant)', transition: 'color 0.2s' }}>Features</Link>
          
          <SignedOut>
            <div style={{ display: 'flex', gap: 'clamp(8px, 2vw, 20px)', alignItems: 'center' }}>
              <button 
                onClick={() => openSignIn()}
                className="text-body-md hover-glow mobile-hide" 
                style={{ background: 'transparent', border: 'none', color: 'var(--on-surface-variant)', cursor: 'pointer' }}
              >
                Sign In
              </button>
              <button 
                onClick={() => openSignUp()}
                className="btn-primary" 
                style={{ padding: '8px 24px' }}
              >
                Get Started
              </button>
            </div>
          </SignedOut>

          <SignedIn>
            <Link href="/dashboard" className="btn-primary animate-pulse-glow" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px' }}>
              <span className="mobile-hide">Enter Dashboard</span> <FiArrowRight />
            </Link>
          </SignedIn>
        </div>
      </nav>

      {/* Hero Section */}
      {/* Hero Section */}
      <section style={{ textAlign: 'center', padding: 'var(--section-padding) 24px', maxWidth: '1000px', margin: '0 auto', position: 'relative' }}>
        <div className="animate-float" style={{ position: 'absolute', top: '10%', left: '5%', width: '300px', height: '300px', background: 'radial-gradient(circle, var(--primary-glow) 0%, transparent 70%)', filter: 'blur(40px)', zIndex: -1, opacity: 0.5 }}></div>
        <div className="animate-float" style={{ position: 'absolute', bottom: '10%', right: '5%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%)', filter: 'blur(60px)', zIndex: -1, animationDelay: '2s' }}></div>
        
        <div style={{ display: 'inline-block', padding: '8px 16px', background: 'rgba(255,69,0,0.1)', border: '1px solid rgba(255,69,0,0.3)', borderRadius: '100px', color: 'var(--primary)', fontWeight: 600, marginBottom: '32px', fontSize: '14px', letterSpacing: '0.05em' }}>
          EXPERIENCE NEXT-GEN FINANCE
        </div>
        
        <h1 className="text-display-lg" style={{ marginBottom: '32px' }}>
          Your finances. <br/>
          <span style={{ 
            background: 'linear-gradient(135deg, #ffffff 0%, var(--primary) 100%)', 
            WebkitBackgroundClip: 'text', 
            WebkitTextFillColor: 'transparent',
            textShadow: '0 0 40px var(--primary-glow)' 
          }}>
            Revitalized.
          </span>
        </h1>
        
        <p className="text-body-lg" style={{ color: 'var(--on-surface-variant)', marginBottom: '56px', maxWidth: '700px', margin: '0 auto 56px auto' }}>
          The AI-native interface for high-performance financial tracking. A cinematic workspace designed to transform the way you budget, track, and save.
        </p>
        
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/dashboard" className="btn-primary hover-lift" style={{ padding: 'clamp(12px, 2vw, 18px) clamp(24px, 4vw, 48px)', fontSize: 'clamp(15px, 2vw, 18px)', display: 'flex', alignItems: 'center', gap: '12px' }}>
            Start Tracking <FiArrowRight />
          </Link>
          <a href="#features" className="btn-secondary hover-lift" style={{ padding: 'clamp(12px, 2vw, 18px) clamp(24px, 4vw, 48px)', fontSize: 'clamp(15px, 2vw, 18px)' }}>
            Explore Features
          </a>
        </div>
      </section>

      {/* Modern Bento Box Features Section */}
      {/* Modern Bento Box Features Section */}
      <section id="features" style={{ maxWidth: '1200px', margin: '0 auto var(--section-padding) auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', marginBottom: 'clamp(40px, 8vw, 80px)' }}>
          <h2 className="text-display-md" style={{ marginBottom: '16px' }}>Engineered for clarity.</h2>
          <p className="text-body-lg" style={{ color: 'var(--on-surface-variant)' }}>Everything you need, wrapped in striking glassmorphism.</p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(12, 1fr)', 
          gap: '24px' 
        }}>
          
          {/* Main Large Feature */}
          <div className="glass-panel hover-lift" style={{ gridColumn: 'span var(--col-span-8, 8)', padding: 'clamp(24px, 5vw, 48px)', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
            <style dangerouslySetInnerHTML={{ __html: `
              @media (max-width: 900px) {
                [style*="gridColumn: span var(--col-span-8, 8)"] { grid-column: span 12 !important; }
                [style*="gridColumn: span var(--col-span-4, 4)"] { grid-column: span 12 !important; }
              }
            `}} />
            <div style={{ position: 'absolute', top: 0, right: 0, width: '300px', height: '300px', background: 'radial-gradient(circle at top right, var(--primary-glow), transparent)', opacity: 0.5 }}></div>
            <FiCpu size={32} color="var(--primary)" style={{ marginBottom: '24px' }} />
            <h3 className="text-display-md" style={{ marginBottom: '16px' }}>Smart Categorization. <br/><span style={{color: 'rgba(255,255,255,0.3)'}}>Zero effort.</span></h3>
            <p className="text-body-lg" style={{ color: 'var(--on-surface-variant)', maxWidth: '500px', marginBottom: '40px' }}>Aura automatically sorts your expenses into intelligent buckets, surfacing anomalies while silencing the noise.</p>
            
            {/* Embedded Mockup */}
            <div className="glass-panel animate-float" style={{ marginTop: 'auto', background: 'rgba(0,0,0,0.4)', padding: '24px', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', fontWeight: 'bold', color: 'var(--on-surface-variant)', letterSpacing: '0.1em' }}>LATEST TRANSACTION</span>
                <span className="mobile-hide" style={{ fontSize: '12px', color: 'var(--primary)' }}>AI AUTO-CATEGORIZED</span>
              </div>
              <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'linear-gradient(135deg, #333, #111)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0 }}>
                  <FiCpu size={24} color="var(--primary)" />
                </div>
                <div style={{ overflow: 'hidden' }}>
                  <div style={{fontWeight: 'bold', fontSize: '18px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>Universal Store</div>
                  <div style={{color: 'var(--primary)', fontSize: '13px', fontWeight: 600}}>TECHNOLOGY</div>
                </div>
                <div style={{marginLeft: 'auto', fontWeight: 800, fontSize: 'clamp(16px, 3vw, 20px)', flexShrink: 0}}>- ₹1,299.00</div>
              </div>
            </div>
          </div>

          {/* Secondary Feature 1 */}
          <div className="glass-panel hover-lift" style={{ gridColumn: 'span var(--col-span-4, 4)', padding: 'clamp(24px, 5vw, 48px)', display: 'flex', flexDirection: 'column' }}>
            <FiActivity size={32} color="var(--primary)" style={{ marginBottom: '24px' }} />
            <h3 className="text-headline-sm" style={{ marginBottom: '16px' }}>Predictive Budgets</h3>
            <p className="text-body-md" style={{ color: 'var(--on-surface-variant)' }}>Never miss a financial beat. Aura tracks your recurring subscriptions and nudges you before you overspend.</p>
            
            <div style={{ marginTop: 'auto', paddingTop: '40px' }}>
              <div style={{ height: '120px', width: '100%', background: 'linear-gradient(to top, rgba(255,69,0,0.2), transparent)', borderRadius: '12px', borderBottom: '2px solid var(--primary)', position: 'relative' }}>
                <div className="animate-pulse-glow" style={{ position: 'absolute', bottom: '-2px', left: '40%', width: '20%', height: '2px', background: '#fff', boxShadow: '0 0 20px #fff' }}></div>
              </div>
            </div>
          </div>

          {/* Secondary Feature 2 */}
          <div className="glass-panel hover-lift" style={{ gridColumn: 'span var(--col-span-4, 4)', padding: 'clamp(24px, 5vw, 48px)' }}>
            <FiShield size={32} color="var(--primary)" style={{ marginBottom: '24px' }} />
            <h3 className="text-headline-sm" style={{ marginBottom: '16px' }}>Bank-grade Security</h3>
            <p className="text-body-md" style={{ color: 'var(--on-surface-variant)' }}>Your data never leaves your device unencrypted. We utilize AES-256 local encryption.</p>
          </div>

          {/* Testimonial Feature */}
          <div className="glass-panel hover-lift" style={{ gridColumn: 'span var(--col-span-8, 8)', padding: 'clamp(24px, 5vw, 48px)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundImage: 'radial-gradient(circle at right, rgba(255,69,0,0.1), transparent)', flexWrap: 'wrap', gap: '32px' }}>
            <div style={{ maxWidth: '500px' }}>
              <div style={{ fontSize: 'clamp(18px, 3vw, 24px)', fontStyle: 'italic', marginBottom: '24px', lineHeight: 1.4, color: '#fff' }}>
                "Aura is the first finance app that actually understands my cash flow. It feels like having a personal accountant."
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#333', border: '2px solid var(--primary)' }}></div>
                <div>
                  <div style={{ fontWeight: 700, color: 'var(--primary)' }}>Sarah J.</div>
                  <div style={{ fontSize: '13px', color: 'var(--on-surface-variant)' }}>Product Manager</div>
                </div>
              </div>
            </div>
            
            <div className="animate-float mobile-hide" style={{ width: '150px', height: '150px', borderRadius: '50%', border: '1px solid rgba(255,69,0,0.4)', position: 'relative', boxShadow: 'inset 0 0 50px rgba(255,69,0,0.1)' }}>
              <div className="animate-pulse-glow" style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '80px', height: '80px', borderRadius: '50%', border: '1px solid var(--primary)', background: 'rgba(255,69,0,0.1)' }}></div>
            </div>
          </div>

        </div>
      </section>

      {/* Pricing Section (Upgraded Glassmorphism) */}
      <section id="pricing" style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 24px', position: 'relative' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '600px', height: '600px', background: 'radial-gradient(circle, var(--primary-glow), transparent 70%)', opacity: 0.3, zIndex: -1, filter: 'blur(50px)' }}></div>
        
        <h2 className="text-display-md" style={{ textAlign: 'center', marginBottom: 'clamp(40px, 8vw, 80px)' }}>Choose your pace.</h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '24px' 
        }}>
          <div className="glass-panel hover-lift" style={{ padding: 'clamp(24px, 5vw, 56px)' }}>
            <h3 className="text-headline-sm" style={{ marginBottom: '12px', color: 'var(--on-surface-variant)' }}>Standard</h3>
            <p className="text-display-lg" style={{ marginBottom: '32px' }}>₹0<span style={{ fontSize: '18px', color: 'var(--on-surface-variant)', fontWeight: 400 }}>/mo</span></p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '48px' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><FiCheckCircle color="var(--primary)" size={20} /> 1 Bank Account</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><FiCheckCircle color="var(--primary)" size={20} /> Standard Reports</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'rgba(255,255,255,0.3)' }}><FiCheckCircle color="rgba(255,255,255,0.2)" size={20} /> No AI Insights</li>
            </ul>
            <button onClick={() => openSignUp()} className="btn-secondary" style={{ width: '100%', padding: '16px' }}>Get Started</button>
          </div>

          <div className="glass-panel hover-lift animate-pulse-glow" style={{ padding: 'clamp(24px, 5vw, 56px)', border: '1px solid var(--primary)', background: 'rgba(255, 69, 0, 0.05)', position: 'relative', overflow: 'hidden' }}>
            <div className="mobile-hide" style={{ position: 'absolute', top: 0, right: 0, background: 'var(--primary)', color: '#fff', fontSize: '12px', fontWeight: 'bold', padding: '8px 32px', transform: 'rotate(45deg) translate(30px, -10px)' }}>POPULAR</div>
            <h3 className="text-headline-sm" style={{ marginBottom: '12px', color: 'var(--primary)' }}>Aura Pro</h3>
            <p className="text-display-lg" style={{ marginBottom: '32px' }}>₹1,000<span style={{ fontSize: '18px', color: 'var(--on-surface-variant)', fontWeight: 400 }}>/mo</span></p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '48px' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><FiCheckCircle color="var(--primary)" size={20} /> Unlimited Accounts</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><FiCheckCircle color="var(--primary)" size={20} /> Advanced AI Insights</li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><FiCheckCircle color="var(--primary)" size={20} /> Custom Themes</li>
            </ul>
            <button onClick={() => openSignUp()} className="btn-primary" style={{ width: '100%', padding: '16px' }}>Start Free Trial</button>
          </div>
        </div>
      </section>
      
      <footer style={{ marginTop: '160px', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '40px', color: 'var(--on-surface-variant)' }}>
        <p className="text-body-md">© 2024 Aura Finance. All rights reserved.</p>
      </footer>
    </div>
  );
}
