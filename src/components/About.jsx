import { UserCircle2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function About() {
  return (
    <section id="sobre-mi" style={{ padding:'96px 0', position:'relative' }}>
      <div style={{ position:'absolute', top:0, right:0, width:288, height:288, borderRadius:'50%', background:'rgba(249,168,212,0.06)', filter:'blur(64px)', pointerEvents:'none' }} />

      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 1.5rem' }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:64, alignItems:'center' }} className="about-grid">

          {/* ── Left: Illustration ── */}
          <div className="animate-on-scroll" style={{ display:'flex', justifyContent:'center' }}>
            <div className="about-illustration" style={{ position:'relative', width:320, height:320, maxWidth:'100%' }}>
              <div className="blob glow-blue" style={{ position:'absolute', inset:0, background:'linear-gradient(135deg, rgba(147,197,253,0.2), rgba(103,232,249,0.15), rgba(196,181,253,0.1))' }} />
              <div className="glass" style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)', width:176, height:176, borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <UserCircle2 size={80} color="var(--pastel-blue)" />
              </div>

              {/* Floating stat cards — decorativos, se ocultan en móvil */}
              <div className="about-floating-cards">
                {personalInfo.stats.map((stat, i) => (
                  <div key={i} className={i === 0 ? 'animate-float' : 'animate-float-delayed'} style={{
                    position:'absolute',
                    ...(i === 0 ? { top:-24, right:0 } : { bottom:-16, left:0 }),
                    background:'var(--bg-card)', borderRadius:16, padding:12,
                    boxShadow:'0 8px 24px rgba(0,0,0,0.4)', border:'1px solid rgba(255,255,255,0.1)',
                  }}>
                    <div style={{ fontSize:24, fontWeight:700, color: i === 0 ? 'var(--pastel-cyan)' : 'var(--pastel-pink)' }}>{stat.value}</div>
                    <div style={{ fontSize:12, color:'#94a3b8' }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right: Text ── */}
          <div className="animate-on-scroll" style={{ display:'flex', flexDirection:'column', gap:24 }}>
            <span className="glass-light" style={{ display:'inline-block', padding:'8px 16px', borderRadius:999, color:'var(--pastel-blue)', fontSize:14, fontWeight:500, alignSelf:'flex-start' }}>
              Sobre mí
            </span>
            <h2 style={{ fontSize:'clamp(2rem, 4vw, 3rem)', fontWeight:700, color:'#fff', lineHeight:1.2, margin:0 }}>
              Construyendo el futuro <span style={{ color:'var(--pastel-blue)' }}>digital</span>
            </h2>
            {personalInfo.aboutText.map((paragraph, i) => (
              <p key={i} style={{ color:'#94a3b8', lineHeight:1.7, margin:0 }}>{paragraph}</p>
            ))}

            {/* Stats row */}
            <div className="about-stats-row" style={{ display:'flex', gap:24, flexWrap:'wrap', paddingTop:8 }}>
              {personalInfo.stats.map((stat, i) => (
                <div key={i} className="glass-light" style={{ padding:'16px 24px', borderRadius:16, textAlign:'center', flex:1, minWidth:100 }}>
                  <div style={{ fontSize:28, fontWeight:800, color: i === 0 ? 'var(--pastel-cyan)' : 'var(--pastel-pink)' }}>{stat.value}</div>
                  <div style={{ fontSize:13, color:'#94a3b8', marginTop:4 }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width:768px) {
          .about-grid { grid-template-columns:1fr !important; gap:32px !important; }
          .about-illustration { width:280px !important; height:280px !important; }
        }
        @media (max-width:480px) {
          .about-illustration { width:220px !important; height:220px !important; }
          .about-floating-cards { display:none !important; }
          .about-stats-row { flex-direction:column !important; }
        }
      `}</style>
    </section>
  );
}
