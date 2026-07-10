import { useState } from 'react';
import { projects } from '../data/portfolioData';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const openModal  = (id) => setSelectedProject(projects.find((p) => p.id === id));
  const closeModal = ()   => setSelectedProject(null);

  return (
    <section id="proyectos" style={{ padding:'96px 0', position:'relative' }}>
      <div style={{ position:'absolute', bottom:0, right:0, width:320, height:320, borderRadius:'50%', background:'rgba(103,232,249,0.05)', filter:'blur(64px)', pointerEvents:'none' }} />

      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 1.5rem' }}>
        {/* Header */}
        <div className="animate-on-scroll" style={{ textAlign:'center', marginBottom:64 }}>
          <span className="glass-light" style={{ display:'inline-block', padding:'8px 16px', borderRadius:999, color:'var(--pastel-orange)', fontSize:14, fontWeight:500, marginBottom:16 }}>
            Portafolio
          </span>
          <h2 style={{ fontSize:'clamp(2rem, 4vw, 3rem)', fontWeight:700, color:'#fff', margin:'0 0 12px' }}>
            Proyectos Destacados
          </h2>
          <p style={{ color:'#94a3b8', maxWidth:640, margin:'0 auto' }}>
            Una selección de proyectos que muestran mi capacidad para construir soluciones completas.
          </p>
        </div>

        {/* Grid */}
        <div className="projects-grid" style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(min(300px,100%),1fr))', gap:24 }}>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onOpenModal={openModal} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width:640px) {
          .projects-grid { gap:16px !important; }
        }
      `}</style>

      {/* Modal */}
      <ProjectModal project={selectedProject} onClose={closeModal} />
    </section>
  );
}
