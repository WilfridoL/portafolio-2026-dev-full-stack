import { ExternalLink, Github, ShoppingCart, Activity, Bot, Bitcoin, CheckSquare, Building2 } from 'lucide-react';
import { colorVar, badgeStyle } from '../utils/colors';

const iconMap = { ShoppingCart, Activity, Bot, Bitcoin, CheckSquare, Building2 };

const glowShadowMap = {
  violet: 'rgba(196,181,253,0.1)',
  blue:   'rgba(147,197,253,0.1)',
  cyan:   'rgba(103,232,249,0.1)',
  orange: 'rgba(253,186,116,0.1)',
  pink:   'rgba(249,168,212,0.1)',
};

export default function ProjectCard({ project, onOpenModal }) {
  const Icon = iconMap[project.icon] || ShoppingCart;
  const accentColor = colorVar(project.accentColor);
  const isMobileApp = project.category === 'Aplicación Móvil';

  return (
    <>
    <div
      className="glass animate-on-scroll project-card"
      onClick={() => onOpenModal(project.id)}
      style={{
        borderRadius:16, overflow:'hidden', cursor:'pointer',
        transition:'transform 0.3s, box-shadow 0.3s',
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = `0 20px 40px ${glowShadowMap[project.accentColor]}`; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
    >
      {/* Card image area */}
      <div style={{
        height:192, background:`linear-gradient(135deg, ${project.gradient})`,
        display:'flex', alignItems:'center', justifyContent:'center',
        position:'relative', overflow:'hidden',
      }}>
       { project.img_init && (<img src={project.img_init} style={{ width:'100%', height:'100%', position:'absolute', inset:0 }}/>)}
        {!isMobileApp && <Icon size={64} color={`${accentColor}99`} className="project-card-icon" style={{ transition:'transform 0.5s' }} />}
        {!isMobileApp && <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(15,23,42,0.8), transparent)' }} />}
        <span style={{
          position:'absolute', bottom:12, left:16,
          fontSize:12, fontWeight:500, color:accentColor,
          background:'rgba(15,23,42,0.6)', padding:'4px 8px', borderRadius:999,
        }}>
          {project.category}
        </span>
      </div>

      {/* Card body */}
      <div style={{ padding:24 }}>
        <h3 style={{ fontSize:20, fontWeight:700, color:'#fff', margin:'0 0 8px', overflowWrap:'break-word' }}>{project.title}</h3>
        <p style={{ color:'#94a3b8', fontSize:14, margin:'0 0 16px', lineHeight:1.6, overflowWrap:'break-word' }}>{project.shortDesc}</p>

        {/* Tags */}
        <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginBottom:16 }}>
          {project.tags.map((tag) => (
            <span key={tag.label} style={{ fontSize:12, padding:'4px 8px', borderRadius:999, ...badgeStyle(tag.color) }}>
              {tag.label}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display:'flex', gap:12 }} onClick={e => e.stopPropagation()}>
          <button
            onClick={() => onOpenModal(project.id)}
            style={{
              flex:1, padding:'8px 0', borderRadius:8,
              background:`${accentColor}1a`, color:accentColor,
              fontWeight:500, fontSize:14, border:'none', cursor:'pointer',
              transition:'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = `${accentColor}33`}
            onMouseLeave={e => e.currentTarget.style.background = `${accentColor}1a`}
          >
            Ver detalles
          </button>

          {project.demo_link && (
            <a href={project.demo_link} target="_blank" rel="noopener noreferrer" className="glass-light" style={{ width:40, height:40, borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', color:'#94a3b8', transition:'color 0.2s', textDecoration:'none' }}
              title="Ver demo"
              onMouseEnter={e => e.currentTarget.style.color = '#fff'}
              onMouseLeave={e => e.currentTarget.style.color = '#94a3b8'}
            >
              <ExternalLink size={16} />
            </a>
          )}

          {project.repo_links?.map((repo, i) => (
            <a key={i} href={repo.url} target="_blank" rel="noopener noreferrer" className="glass-light" style={{ width:40, height:40, borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', color:'#94a3b8', transition:'color 0.2s, background 0.2s', textDecoration:'none' }}
              title={repo.label || 'Ver código fuente'}
              onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; }}
              onMouseLeave={e => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.background = ''; }}
            >
              <Github size={16} />
            </a>
          ))}
        </div>
      </div>
    </div>

      <style>{`
        @media (max-width:640px) {
          .project-card .glass-light { width:44px !important; height:44px !important; }
          .project-card .glass-light svg { width:20px !important; height:20px !important; }
        }
      `}</style>
    </>
  );
}
