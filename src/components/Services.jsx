import { Layout, Server, Webhook, Database, Smartphone, Layers } from 'lucide-react';
import { services } from '../data/portfolioData';
import { colorVar } from '../utils/colors';

const iconMap = { Layout, Server, Webhook, Database, Smartphone, Layers };

export default function Services() {
  return (
    <section id="experiencia" style={{ padding:'96px 0', position:'relative' }}>
      <div style={{ position:'absolute', top:0, left:'25%', width:288, height:288, borderRadius:'50%', background:'rgba(147,197,253,0.05)', filter:'blur(64px)', pointerEvents:'none' }} />

      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 1.5rem' }}>
        {/* Header */}
        <div className="animate-on-scroll" style={{ textAlign:'center', marginBottom:64 }}>
          <span className="glass-light" style={{ display:'inline-block', padding:'8px 16px', borderRadius:999, color:'var(--pastel-pink)', fontSize:14, fontWeight:500, marginBottom:16 }}>
            Competencias Técnicas
          </span>
          <h2 style={{ fontSize:'clamp(2rem, 4vw, 3rem)', fontWeight:700, color:'#fff', margin:'0 0 12px' }}>
            Lo que hago
          </h2>
          <p style={{ color:'#94a3b8', maxWidth:512, margin:'0 auto' }}>
            Habilidades desarrolladas durante mi formación y proyectos, enfocadas en el desarrollo de software y aplicaciones web.
          </p>
        </div>

        {/* Cards grid */}
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(260px,1fr))', gap:24, maxWidth:1024, margin:'0 auto' }}>
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Layers;
            const accent = colorVar(service.accentColor);
            return (
              <div key={service.title} className="glass animate-on-scroll" style={{
                borderRadius:16, padding:28, textAlign:'center',
                transition:'transform 0.4s, box-shadow 0.4s',
                cursor:'default',
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = `0 20px 40px ${service.shadowColor}`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
              >
                <div style={{ width:56, height:56, borderRadius:12, background:`${accent}20`, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px', transition:'background 0.3s' }}>
                  <Icon size={28} color={accent} />
                </div>
                <h3 style={{ fontSize:18, fontWeight:700, color:'#fff', margin:'0 0 12px' }}>{service.title}</h3>
                <p style={{ color:'#94a3b8', fontSize:14, lineHeight:1.6, margin:0 }}>{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
