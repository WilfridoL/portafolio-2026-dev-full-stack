import { Eye, Download, ChevronDown, Code2, Database, Server, Globe, Zap } from 'lucide-react';
import { personalInfo, heroTechBadges } from '../data/portfolioData';
import { colorVar } from '../utils/colors';

export default function Hero() {
  return (
    <section
      id="inicio"
      style={{
        position: 'relative', minHeight: '100vh',
        display: 'flex', alignItems: 'center',
        paddingTop: 80, overflow: 'hidden',
      }}
    >
      {/* Background glow orbs */}
      <div style={{ position:'absolute', top:'25%', left:'-128px', width:384, height:384, borderRadius:'50%', background:'rgba(196,181,253,0.10)', filter:'blur(64px)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:'25%', right:'-128px', width:320, height:320, borderRadius:'50%', background:'rgba(147,197,253,0.10)', filter:'blur(64px)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', top:'33%', right:'25%', width:256, height:256, borderRadius:'50%', background:'rgba(103,232,249,0.08)', filter:'blur(64px)', pointerEvents:'none' }} />

      {/* Floating particles */}
      <div style={{ position:'absolute', inset:0, pointerEvents:'none', overflow:'hidden' }}>
        {[
          { top:'5%',  left:'10%', size:8,  color:'rgba(196,181,253,0.4)', delay:'0s'   },
          { top:'11%', right:'15%', size:12, color:'rgba(147,197,253,0.4)', delay:'2s'  },
          { bottom:'9%', left:'20%', size:6, color:'rgba(103,232,249,0.5)', delay:'0s'  },
          { top:'50%', right:'25%', size:10, color:'rgba(249,168,212,0.4)', delay:'2s'  },
          { bottom:'25%', left:'40%', size:8, color:'rgba(253,186,116,0.4)', delay:'0s' },
        ].map((p, i) => (
          <div key={i} className={p.delay === '2s' ? 'animate-float-delayed' : 'animate-float'}
            style={{ position:'absolute', top:p.top, bottom:p.bottom, left:p.left, right:p.right, width:p.size, height:p.size, borderRadius:'50%', background:p.color }} />
        ))}
      </div>

      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 1.5rem', width:'100%' }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:64, alignItems:'center' }} className="hero-grid">

          {/* ── Left: Text ── */}
          <div style={{ display:'flex', flexDirection:'column', gap:32 }} className="animate-on-scroll">
            <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
              <span className="glass-light animate-on-scroll" style={{
                display:'inline-block', padding:'8px 16px', borderRadius:999,
                color:'var(--pastel-cyan)', fontSize:14, fontWeight:500, letterSpacing:'0.05em',
                alignSelf:'flex-start',
              }}>
                {personalInfo.subtitle}
              </span>
              <h1 className="animate-on-scroll" style={{
                fontSize:'clamp(2.5rem, 6vw, 4.5rem)', fontWeight:900,
                lineHeight:1.1, color:'#fff', margin:0,
              }}>
                Hola, soy<br />
                <span style={{ background:'linear-gradient(90deg, var(--pastel-violet), var(--pastel-blue), var(--pastel-cyan))', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
                  {personalInfo.name}
                </span>
              </h1>
              <p className="animate-on-scroll" style={{ fontSize:'1.125rem', color:'#94a3b8', maxWidth:480, lineHeight:1.7, margin:0 }}>
                {personalInfo.description}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="animate-on-scroll hero-cta" style={{ display:'flex', gap:16, flexWrap:'wrap' }}>
              <a href="#proyectos" style={{
                display:'inline-flex', alignItems:'center', gap:8,
                padding:'14px 28px', borderRadius:999,
                background:'linear-gradient(135deg, var(--pastel-violet), var(--pastel-blue))',
                color:'var(--bg-dark)', fontWeight:700, fontSize:15, textDecoration:'none',
                transition:'box-shadow 0.3s',
              }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = '0 8px 24px rgba(196,181,253,0.35)'}
                onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
              >
                Ver proyectos <Eye size={20} />
              </a>
              <a href={personalInfo.cvUrl} download className="glass" style={{
                display:'inline-flex', alignItems:'center', gap:8,
                padding:'14px 28px', borderRadius:999,
                color:'#fff', fontWeight:700, fontSize:15, textDecoration:'none',
                transition:'background 0.3s',
              }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(30,41,59,0.6)'}
              >
                Descargar CV <Download size={20} />
              </a>
            </div>

            {/* Tech badges */}
            <div className="animate-on-scroll" style={{ display:'flex', flexWrap:'wrap', gap:12 }}>
              {heroTechBadges.map((badge) => (
                <span key={badge.label} className="glass-light" style={{
                  padding:'6px 12px', borderRadius:999,
                  color:colorVar(badge.color), fontSize:12, fontWeight:500,
                  display:'flex', alignItems:'center', gap:6,
                }}>
                  <span style={{ width:8, height:8, borderRadius:'50%', background:colorVar(badge.color), flexShrink:0 }} />
                  {badge.label}
                </span>
              ))}
            </div>
          </div>

          {/* ── Right: Illustration ── */}
          <div className="animate-on-scroll" style={{ display:'flex', justifyContent:'flex-end' }}>
            <div style={{ position:'relative', width:384, height:384 }}>
              <div className="blob glow-violet" style={{ position:'absolute', inset:0, background:'linear-gradient(135deg, rgba(196,181,253,0.2), rgba(147,197,253,0.15), rgba(103,232,249,0.1))' }} />
              <div className="glass" style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)', width:192, height:192, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Code2 size={80} color="var(--pastel-violet)" />
              </div>
              <FloatingIcon style={{ top:-16, right:-16, width:80, height:80 }} delay="animate-float"><Database size={32} color="var(--pastel-blue)" /></FloatingIcon>
              <FloatingIcon style={{ bottom:-8, left:-16, width:96, height:96 }} delay="animate-float-delayed"><Server size={36} color="var(--pastel-cyan)" /></FloatingIcon>
              <FloatingIcon style={{ top:'25%', left:-32, width:64, height:64 }} delay="animate-float"><Globe size={28} color="var(--pastel-pink)" /></FloatingIcon>
              <FloatingIcon style={{ bottom:'25%', right:-24, width:64, height:64 }} delay="animate-float-delayed"><Zap size={28} color="var(--pastel-orange)" /></FloatingIcon>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      {/* <div style={{ position:'absolute', bottom:32, left:'50%', transform:'translateX(-50%)', animation:'bounce 1s infinite' }}>
        <a href="#sobre-mi" style={{ color:'#64748b', transition:'color 0.3s', textDecoration:'none' }}>
          <ChevronDown size={32} />
        </a>
      </div> */}

      <style>{`
        @keyframes bounce { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(-8px)} }
        @media (max-width:768px) {
          .hero-grid { grid-template-columns:1fr !important; gap:32px !important; text-align:center; }
          .hero-grid > div:last-child { display:none !important; }
          .hero-cta { flex-direction:column !important; }
          .hero-cta a { width:100% !important; justify-content:center !important; }
        }
      `}</style>
    </section>
  );
}

function FloatingIcon({ children, style, delay }) {
  return (
    <div className={`glass-light ${delay}`} style={{
      position:'absolute', borderRadius:16,
      display:'flex', alignItems:'center', justifyContent:'center',
      boxShadow:'0 8px 24px rgba(0,0,0,0.3)', ...style,
    }}>
      {children}
    </div>
  );
}
