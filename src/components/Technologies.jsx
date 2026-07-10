import {
  FaReact, FaNodeJs, FaPython, FaDocker,
  FaHtml5, FaCss3, FaPhp, FaDatabase   
} from 'react-icons/fa';
import { FaDartLang, FaFlutter  } from "react-icons/fa6";
import { SiJavascript, SiTypescript, SiMysql, SiMongodb, SiExpress  } from 'react-icons/si';
import { FileCode as FileCodeLucide, Palette as PaletteLucide, Terminal as TerminalLucide, Code as CodeLucide, GitBranch as GitBranchLucide, Cloud as CloudLucide } from 'lucide-react';
import { skills, additionalSkills } from '../data/portfolioData';
import { colorVar } from '../utils/colors';

// Mapa de todos los iconos disponibles
const iconMap = {
  // react-icons/fa
  FaReact, FaNodeJs, FaPython, FaDocker, FaHtml5, FaCss3,FaPhp, FaDatabase,
  // react-icons/si
  SiJavascript, SiTypescript, SiMysql, SiMongodb, SiExpress, 
  // react-icons/fa6
  FaDartLang,FaFlutter,
  // lucide (para los badges adicionales)
  FileCode: FileCodeLucide,
  Palette:  PaletteLucide,
  Terminal: TerminalLucide,
  Code:     CodeLucide,
  GitBranch:GitBranchLucide,
  Cloud:    CloudLucide,
};

export default function Technologies() {
  return (
    <section id="tecnologias" style={{ padding:'96px 0', position:'relative' }}>
      <div style={{ position:'absolute', top:0, left:0, width:256, height:256, borderRadius:'50%', background:'rgba(196,181,253,0.05)', filter:'blur(64px)', pointerEvents:'none' }} />

      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 1.5rem' }}>

        {/* Header */}
        <div className="animate-on-scroll" style={{ textAlign:'center', marginBottom:64 }}>
          <span className="glass-light" style={{ display:'inline-block', padding:'8px 16px', borderRadius:999, color:'var(--pastel-cyan)', fontSize:14, fontWeight:500, marginBottom:16 }}>
            Skills
          </span>
          <h2 style={{ fontSize:'clamp(2rem, 4vw, 3rem)', fontWeight:700, color:'#fff', margin:'0 0 12px' }}>
            Tecnologías que domino
          </h2>
          <p style={{ color:'#94a3b8', maxWidth:512, margin:'0 auto' }}>
            Stack moderno para construir soluciones completas, desde el frontend hasta la infraestructura.
          </p>
        </div>

        {/* ── Skill cards ── */}
        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(auto-fill, minmax(140px, 1fr))',
          gap:16,
          marginBottom:48,
        }}>
          {skills.map((skill) => {
            const color = skill.colorVar.replace('--pastel-', '');
            const Icon  = iconMap[skill.icon];
            return (
              <div
                key={skill.id}
                className="glass-light animate-on-scroll"
                style={{
                  borderRadius:16,
                  padding:'24px 16px',
                  display:'flex',
                  flexDirection:'column',
                  alignItems:'center',
                  gap:12,
                  cursor:'default',
                  transition:'transform 0.25s, background 0.25s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.background = `${colorVar(color)}12`;
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = '';
                  e.currentTarget.style.background = '';
                }}
              >
                {/* Ícono */}
                <div style={{
                  width:56, height:56, borderRadius:14,
                  background:`${colorVar(color)}18`,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  transition:'background 0.25s',
                }}>
                  {Icon
                    ? <Icon size={30} color={colorVar(color)} />
                    : <span style={{ color:colorVar(color), fontWeight:700, fontSize:18 }}>{skill.id.slice(0,2).toUpperCase()}</span>
                  }
                </div>

                {/* Nombre */}
                <span style={{ color:'#e2e8f0', fontWeight:600, fontSize:14, textAlign:'center' }}>
                  {skill.name}
                </span>
              </div>
            );
          })}
        </div>

        {/* ── Additional skill badges ── */}
        <div className="animate-on-scroll" style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:12 }}>
          {additionalSkills.map((skill) => {
            const Icon = iconMap[skill.icon];
            return (
              <span key={skill.label} className="glass-light" style={{
                padding:'8px 16px', borderRadius:999, fontSize:14,
                color:colorVar(skill.color), display:'flex', alignItems:'center', gap:8,
              }}>
                {Icon && <Icon size={16} />} {skill.label}
              </span>
            );
          })}
        </div>

      </div>
    </section>
  );
}
