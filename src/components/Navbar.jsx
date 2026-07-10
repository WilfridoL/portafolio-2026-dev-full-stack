import { useState, useEffect } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { personalInfo, navLinks } from '../data/portfolioData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled]     = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  const navStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    width: '100%',
    zIndex: 50,
    background: scrolled ? 'rgba(15,23,42,0.85)' : 'rgba(30,41,59,0.6)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    transition: 'background 0.3s ease, box-shadow 0.3s ease',
    boxShadow: scrolled ? '0 10px 30px rgba(0,0,0,0.3)' : 'none',
  };

  return (
    <nav style={navStyle} id="navbar">  
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 1.5rem' }}>
        {/* ── Top bar ── */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 72 }}>
          {/* Logo */}
          {/* <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'linear-gradient(135deg, var(--pastel-violet), var(--pastel-blue))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, fontSize: 18, color: 'var(--bg-dark)',
            }}>
              {personalInfo.initials}
            </div>
            <span style={{ fontWeight: 600, fontSize: 18, color: '#fff' }}>
              {personalInfo.name.split(' ')[0]}
              <span style={{ color: 'var(--pastel-violet)' }}>{personalInfo.name.split(' ')[1]}</span>
            </span>
          </a> */}

          {/* Desktop links */}
          <div className="desktop-nav" style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} style={{
                color: 'var(--text-soft)', textDecoration: 'none',
                fontSize: 14, fontWeight: 500, transition: 'color 0.3s',
              }}
                onMouseEnter={e => e.target.style.color = 'var(--pastel-violet)'}
                onMouseLeave={e => e.target.style.color = 'var(--text-soft)'}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          {/* <a href="#contacto" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '10px 20px', borderRadius: 999,
            background: 'var(--pastel-violet)', color: 'var(--bg-dark)',
            fontWeight: 600, fontSize: 14, textDecoration: 'none',
            transition: 'background 0.3s, box-shadow 0.3s',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--pastel-blue)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(196,181,253,0.4)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--pastel-violet)'; e.currentTarget.style.boxShadow = 'none'; }}
            className="cta-btn"
          >
            Contáctame  <ArrowRight size={16} />
          </a> */}

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="mobile-toggle"
            style={{
              background: 'none', border: 'none', color: '#fff',
              padding: 8, borderRadius: 8, cursor: 'pointer',
              display: 'none',
            }}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* ── Mobile menu ── */}
        {mobileOpen && (
          <div style={{
            display: 'flex', flexDirection: 'column', gap: 4,
            paddingBottom: 24, paddingTop: 8,
          }}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMobile} style={{
                color: 'var(--text-soft)', textDecoration: 'none',
                padding: '8px 0', fontSize: 15, fontWeight: 500,
                borderBottom: '1px solid rgba(255,255,255,0.04)',
                transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.target.style.color = 'var(--pastel-violet)'}
                onMouseLeave={e => e.target.style.color = 'var(--text-soft)'}
              >
                {link.label}
              </a>
            ))}
            {/* <a href="#contacto" onClick={closeMobile} style={{
              marginTop: 8, display: 'inline-flex', alignItems: 'center',
              justifyContent: 'center', gap: 8, padding: '10px 20px',
              borderRadius: 999, background: 'var(--pastel-violet)',
              color: 'var(--bg-dark)', fontWeight: 600, fontSize: 14,
              textDecoration: 'none',
            }}>
              Contáctame 
            </a> */}
          </div>
        )}
      </div>

      {/* ── Responsive styles via <style> tag ── */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .cta-btn     { display: none !important; }
          .mobile-toggle { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
