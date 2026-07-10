import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer style={{ padding:'32px 0', borderTop:'1px solid rgba(255,255,255,0.05)' }}>
      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 1.5rem', textAlign:'center', color:'#64748b', fontSize:14 }}>
        <p style={{ margin:0 }}>
          © 2026 {personalInfo.name}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
