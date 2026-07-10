import { useState, useEffect } from 'react';
import { X, ExternalLink, Github, CheckCircle, FolderOpen, Maximize2, Minimize2 } from 'lucide-react';
import { badgeStyle, colorVar } from '../utils/colors';
import { CCarousel, CCarouselItem, CImage } from '@coreui/react';


const gradients = [
  'linear-gradient(135deg, rgba(196,181,253,0.3), rgba(147,197,253,0.2), rgba(103,232,249,0.1))',
  'linear-gradient(135deg, rgba(147,197,253,0.3), rgba(103,232,249,0.2), rgba(196,181,253,0.1))',
  'linear-gradient(135deg, rgba(103,232,249,0.3), rgba(196,181,253,0.2), rgba(147,197,253,0.1))',
  'linear-gradient(135deg, rgba(253,186,116,0.3), rgba(249,168,212,0.2), rgba(196,181,253,0.1))',
  'linear-gradient(135deg, rgba(249,168,212,0.3), rgba(196,181,253,0.2), rgba(103,232,249,0.1))',
  'linear-gradient(135deg, rgba(196,181,253,0.3), rgba(253,186,116,0.2), rgba(249,168,212,0.1))',
];

const TABS = [
  { id: 'descripcion', label: 'Descripción' },
  { id: 'miParticipacion', label: 'Mi participación' },
  { id: 'tecnologias', label: 'Tecnologías' },
  { id: 'arquitectura', label: 'Arquitectura' },
  { id: 'funcionalidades', label: 'Funcionalidades' },
];

export default function ProjectModal({ project, onClose }) {
  const [activeTab, setActiveTab] = useState('descripcion');
  const [activeSlide, setActiveSlide] = useState(0);
  const [fullscreenImg, setFullscreenImg] = useState(null);

  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
      setActiveTab('descripcion');
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [project]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!project) return null;

  const { detail } = project;
  const techColors = ['violet', 'blue', 'cyan', 'orange', 'pink'];

  return (
    <div
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position: 'fixed', inset: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 16, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
        animation: 'fadeIn 0.3s ease',
      }}
    >
      <div className="glass" style={{
        borderRadius: 24, width: '100%', maxWidth: 896,
        maxHeight: '90vh', overflowY: 'auto',
        border: '1px solid rgba(255,255,255,0.1)',
        boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
        animation: 'slideUpModal 0.35s cubic-bezier(0.25,0.46,0.45,0.94)',
      }}>
        {/* ── Header ── */}
        <div className="glass" style={{
          position: 'sticky', top: 0, zIndex: 10, borderRadius: '24px 24px 0 0',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <h3 style={{ fontSize: 20, fontWeight: 700, color: '#fff', margin: 0 }}>{project.title}</h3>
          <button onClick={onClose} className="glass-light" style={{
            width: 40, height: 40, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#94a3b8', border: 'none', cursor: 'pointer', transition: 'all 0.2s',
          }}
            onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.background = ''; }}
          >
            <X size={20} />
          </button>
        </div>

        {/* ── Body ── */}
        <div style={{ padding: '24px 32px' }}>
          {/* Image */}
          {project.img_all ? (
            project.category === 'Aplicación Móvil' ? (
              /* ── Carrusel vertical estilo teléfono ── */
              <div style={{
                display: 'flex', justifyContent: 'center',
                marginBottom: 32, position: 'relative',
              }}>
                <div style={{
                  width: 180, height: 380,
                  borderRadius: 24,
                  border: '3px solid rgba(255,255,255,0.15)',
                  overflow: 'hidden',
                  background: gradients[(project.id - 1) % gradients.length],
                  position: 'relative',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                }}>
                  <CCarousel
                    controls
                    indicators
                    interval={false}
                    activeIndex={activeSlide}
                    onSlideChange={(idx) => setActiveSlide(idx)}
                    style={{ height: '100%' }}
                  >
                    {project.img_all.map((img, idx) => (
                      <CCarouselItem key={idx} style={{ height: '100%' }}>
                        <CImage
                          src={img}
                          alt={`slide-${idx}`}
                          style={{
                            width: '100%', height: '100%',
                            objectFit: 'cover', objectPosition: 'top',
                            display: 'block',
                          }}
                        />
                        {/* Botón expandir por cada slide */}
                        <button
                          onClick={(e) => { e.stopPropagation(); setFullscreenImg(img); }}
                          style={{
                            position: 'absolute', bottom: 8, right: 8,
                            width: 32, height: 32, borderRadius: '50%',
                            background: 'rgba(0,0,0,0.5)',
                            border: 'none', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            color: '#fff', zIndex: 5,
                            transition: 'background 0.2s',
                          }}
                          onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.8)'}
                          onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0.5)'}
                          title="Ver imagen completa"
                        >
                          <Maximize2 size={14} />
                        </button>
                      </CCarouselItem>
                    ))}
                  </CCarousel>
                </div>
              </div>
            ) : (
              /* ── Carrusel horizontal normal ── */
              <div style={{
                borderRadius: 16, height: 224,
                overflow: 'hidden', marginBottom: 32,
                background: gradients[(project.id - 1) % gradients.length],
                position: 'relative',
              }}>
                <CCarousel
                  controls
                  indicators
                  interval={false}
                  activeIndex={activeSlide}
                  onSlideChange={(idx) => setActiveSlide(idx)}
                  style={{ height: '100%' }}
                >
                  {project.img_all.map((img, idx) => (
                    <CCarouselItem key={idx} style={{ height: 224, position: 'relative' }}>
                      <CImage
                        src={img}
                        alt={`slide-${idx}`}
                        style={{
                          width: '100%', height: '100%',
                          objectFit: 'cover', objectPosition: 'top',
                          display: 'block',
                        }}
                      />
                      {/* Botón expandir por cada slide */}
                      <button
                        onClick={(e) => { e.stopPropagation(); setFullscreenImg(img); }}
                        style={{
                          position: 'absolute', bottom: 12, right: 12,
                          width: 36, height: 36, borderRadius: '50%',
                          background: 'rgba(0,0,0,0.5)',
                          border: 'none', cursor: 'pointer',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          color: '#fff', zIndex: 5,
                          transition: 'background 0.2s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.8)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0.5)'}
                        title="Ver imagen completa"
                      >
                        <Maximize2 size={16} />
                      </button>
                    </CCarouselItem>
                  ))}
                </CCarousel>
              </div>
            )
          ) : project.img_init ? (
            /* ── Imagen única ── */
            <div style={{
              borderRadius: 16, height: 224,
              overflow: 'hidden', marginBottom: 32,
              background: gradients[(project.id - 1) % gradients.length],
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative',
            }}>
              <img src={project.img_init} alt={project.title} style={{
                width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top',
              }} />
              <button
                onClick={(e) => { e.stopPropagation(); setFullscreenImg(project.img_init); }}
                style={{
                  position: 'absolute', bottom: 12, right: 12,
                  width: 36, height: 36, borderRadius: '50%',
                  background: 'rgba(0,0,0,0.5)',
                  border: 'none', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', zIndex: 5,
                  transition: 'background 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.8)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0.5)'}
                title="Ver imagen completa"
              >
                <Maximize2 size={16} />
              </button>
            </div>
          ) : (
            <div style={{
              borderRadius: 16, height: 224,
              marginBottom: 32,
              background: gradients[(project.id - 1) % gradients.length],
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <FolderOpen size={80} color="rgba(196,181,253,0.5)" />
            </div>
          )}

          {/* Tabs nav */}
          <div style={{
            display: 'flex', gap: 24,
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            marginBottom: 24,
            overflowX: 'auto',
            flexWrap: 'nowrap',
            whiteSpace: 'nowrap',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch',
          }}
            className="tabs-nav-scroll"
          >
            {TABS.map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
                background: 'none', border: 'none', cursor: 'pointer',
                paddingBottom: 12, fontSize: 14, fontWeight: 500,
                color: activeTab === tab.id ? 'var(--pastel-violet)' : '#94a3b8',
                borderBottom: activeTab === tab.id ? '2px solid var(--pastel-violet)' : '2px solid transparent',
                transition: 'color 0.2s',
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab panels */}
          {activeTab === 'descripcion' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <p style={{ color: '#94a3b8', lineHeight: 1.7, margin: 0 }}>{detail.description}</p>
              {detail.problem && (<div>
                <h4 style={{ color: '#fff', fontWeight: 600, margin: '0 0 8px' }}>Problema que resuelve</h4>
                <p style={{ color: '#94a3b8', margin: 0 }}>{detail.problem}</p>
              </div>)}
            </div>
          )}

          {activeTab === 'miParticipacion' && (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {detail.myContribution.map((e) => (
                <li key={e} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, color: '#94a3b8' }}>
                  <CheckCircle size={20} color="var(--pastel-cyan)" style={{ flexShrink: 0, marginTop: 2 }} />
                  {e}
                </li>
              ))}
            </ul>
          )}

          {activeTab === 'tecnologias' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {detail.techBadges.map((tech, i) => (
                  <span key={tech} style={{ padding: '6px 12px', borderRadius: 999, fontSize: 14, fontWeight: 500, ...badgeStyle(techColors[i % techColors.length]) }}>
                    {tech}
                  </span>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 8 }}>
                {[
                  { label: 'Frontend', value: detail.frontend },
                  { label: 'Backend', value: detail.backend },
                  { label: 'Base de Datos', value: detail.database },
                  { label: 'Despliegue', value: detail.deploy },
                ].map((item) => (
                  <div key={item.label} className="glass-light" style={{ padding: 16, borderRadius: 12 }}>
                    <span style={{ fontSize: 12, color: '#64748b', display: 'block', marginBottom: 4 }}>{item.label}</span>
                    <p style={{ color: '#fff', fontWeight: 500, margin: 0 }}>{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'arquitectura' && detail.architecture && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <p style={{ color: '#94a3b8', lineHeight: 1.7, margin: 0 }}>{detail.architecture}</p>
              <div className="glass-light" style={{ padding: 16, borderRadius: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 14, flexWrap: 'wrap' }}>
                  {[
                    { color: 'var(--pastel-violet)', label: 'Cliente' },
                    { arrow: true },
                    { color: 'var(--pastel-blue)', label: 'API Gateway' },
                    { arrow: true },
                    { color: 'var(--pastel-cyan)', label: 'Servicios' },
                    { arrow: true },
                    { color: 'var(--pastel-orange)', label: 'Base de Datos' },
                  ].map((item, i) =>
                    item.arrow
                      ? <span key={i} style={{ color: '#475569' }}>→</span>
                      : (
                        <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span style={{ width: 12, height: 12, borderRadius: '50%', background: item.color, display: 'inline-block' }} />
                          {item.label}
                        </span>
                      )
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'funcionalidades' && (
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {detail.features.map((feature) => (
                <li key={feature} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, color: '#94a3b8' }}>
                  <CheckCircle size={20} color="var(--pastel-cyan)" style={{ flexShrink: 0, marginTop: 2 }} />
                  {feature}
                </li>
              ))}
            </ul>
          )}

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: 16, marginTop: 32, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            {project.demo_link && (
              <a href={project.demo_link} target="_blank" rel="noopener noreferrer" style={{ flex: 1, textAlign: 'center', padding: '12px 0', borderRadius: 12, background: 'var(--pastel-violet)', color: 'var(--bg-dark)', fontWeight: 600, textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, transition: 'background 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--pastel-blue)'}
                onMouseLeave={e => e.currentTarget.style.background = 'var(--pastel-violet)'}
              >
                <ExternalLink size={20} /> Demo en vivo
              </a>
            )}
            {project.repo_links?.map((repo, i) => (
              <a key={i} href={repo.url} target="_blank" rel="noopener noreferrer" className="glass" style={{
                flex: 1, textAlign: 'center', padding: '12px 0', borderRadius: 12,
                color: '#fff', fontWeight: 600, textDecoration: 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                transition: 'background 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                onMouseLeave={e => e.currentTarget.style.background = ''}
              >
                <Github size={20} /> {repo.label || 'Código fuente'}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── Lightbox ── */}
      {fullscreenImg && (
        <div
          onClick={() => setFullscreenImg(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 200,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'rgba(0,0,0,0.9)',
            animation: 'fadeIn 0.25s ease',
            cursor: 'zoom-out',
          }}
        >
          <button
            onClick={() => setFullscreenImg(null)}
            style={{
              position: 'absolute', top: 20, right: 20,
              width: 44, height: 44, borderRadius: '50%',
              background: 'rgba(255,255,255,0.1)',
              border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', zIndex: 210,
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
            title="Cerrar"
          >
            <X size={24} />
          </button>
          <img
            src={fullscreenImg}
            alt="Imagen completa"
            style={{
              maxWidth: '95vw', maxHeight: '95vh',
              objectFit: 'contain',
              borderRadius: 8,
              boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
              cursor: 'default',
            }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      <style>{`
        @keyframes slideUpModal {
          from { opacity:0; transform:scale(0.9) translateY(30px); }
          to   { opacity:1; transform:scale(1) translateY(0); }
        }
        .tabs-nav-scroll::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
