import { useState, useRef } from 'react';
import { Mail, MapPin, Github, Linkedin, Twitter, Dribbble, Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import emailjs from '@emailjs/browser';

// Credenciales de EmailJS — se cargan desde variables de entorno (.env)
// Si no están configuradas, usa placeholders para desarrollo
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  || 'TU_PUBLIC_KEY';
const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID  || 'TU_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'TU_TEMPLATE_ID';

export default function Contact() {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({ name:'', email:'', subject:'', message:'' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [statusMsg, setStatusMsg] = useState('');

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setStatusMsg('');

    try {
      const result = await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );

      if (result.status === 200) {
        setStatus('success');
        setStatusMsg('¡Mensaje enviado con éxito! Te responderé pronto.');
        setFormData({ name:'', email:'', subject:'', message:'' });
      } else {
        throw new Error('Error al enviar');
      }
    } catch (err) {
      setStatus('error');
      setStatusMsg('Hubo un error al enviar el mensaje. Puedes escribirme directamente a mi correo.');
      console.error('EmailJS error:', err);
    }

    setTimeout(() => { setStatus('idle'); setStatusMsg(''); }, 6000);
  };

  const inputStyle = {
    width:'100%', padding:'12px 16px', borderRadius:12,
    background:'rgba(30,41,59,0.5)', border:'1px solid rgba(255,255,255,0.05)',
    color:'#fff', fontSize:15, fontFamily:'inherit',
    transition:'all 0.3s', outline:'none', boxSizing:'border-box',
  };

  const socialLinks = [
    { href: personalInfo.social.github,   icon: Github,   color: 'violet' },
    { href: personalInfo.social.linkedin, icon: Linkedin, color: 'blue'   },
    // { href: personalInfo.social.twitter,  icon: Twitter,  color: 'cyan'   },
    // { href: personalInfo.social.dribbble, icon: Dribbble, color: 'pink'   },
  ];

  return (
    <section id="contacto" style={{ padding:'96px 0', position:'relative' }}>
      {/* Blobs decorativos */}
      <div style={{ position:'absolute', bottom:0, right:0, width:384, height:384, borderRadius:'50%', background:'rgba(196,181,253,0.05)', filter:'blur(64px)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', top:0, left:0, width:256, height:256, borderRadius:'50%', background:'rgba(103,232,249,0.05)', filter:'blur(64px)', pointerEvents:'none' }} />

      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 1.5rem' }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:64, alignItems:'flex-start' }} className="contact-grid">

          {/* ── Left: Info ── */}
          <div className="animate-on-scroll" style={{ display:'flex', flexDirection:'column', gap:32 }}>
            <span className="glass-light" style={{ display:'inline-block', padding:'8px 16px', borderRadius:999, color:'var(--pastel-violet)', fontSize:14, fontWeight:500, alignSelf:'flex-start' }}>
              Contacto
            </span>

            <h2 style={{ fontSize:'clamp(2rem, 4vw, 3rem)', fontWeight:700, color:'#fff', lineHeight:1.2, margin:0 }}>
              Trabajemos juntos
            </h2>

            <p style={{ color:'#94a3b8', fontSize:18, lineHeight:1.7, margin:0 }}>
                Estoy próximo a iniciar mi etapa productiva y busco oportunidades para aplicar y fortalecer mis conocimientos en desarrollo de software. No dudes en contactarme si deseas conocer más sobre mis proyectos o experiencia.
            </p>

            {/* Contact info */}
            <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
              {/* <ContactInfoItem href={`mailto:${personalInfo.email}`} icon={Mail} color="violet" label={personalInfo.email} /> */}
              <ContactInfoItem icon={MapPin} color="blue" label={personalInfo.location} />
            </div>

            {/* Social icons */}
            <div style={{ display:'flex', gap:12, paddingTop:8, flexWrap:'wrap' }}>
              {socialLinks.map(({ href, icon: Icon, color }) => (
                <a key={color} href={href} target="_blank" className="glass-light" style={{
                  width:44, height:44, borderRadius:12,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  color:'#94a3b8', textDecoration:'none', transition:'all 0.2s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.color = `var(--pastel-${color})`; e.currentTarget.style.background = `var(--pastel-${color})20`; }}
                  onMouseLeave={e => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.background = ''; }}
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* ── Right: Form ── */}
          <div className="animate-on-scroll">
            <form ref={formRef} onSubmit={handleSubmit} className="glass contact-form" style={{ borderRadius:24, padding:32, display:'flex', flexDirection:'column', gap:20 }}>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20 }} className="form-row">
                <FormField label="Nombre" name="name" type="text" placeholder="Tu nombre" value={formData.name} onChange={handleChange} inputStyle={inputStyle} required />
                <FormField label="Email" name="email" type="email" placeholder="tu@email.com" value={formData.email} onChange={handleChange} inputStyle={inputStyle} required />
              </div>

              <FormField label="Asunto" name="subject" type="text" placeholder="¿De qué se trata?" value={formData.subject} onChange={handleChange} inputStyle={inputStyle} required />

              <div>
                <label style={{ display:'block', fontSize:14, fontWeight:500, color:'#94a3b8', marginBottom:8 }}>Mensaje</label>
                <textarea
                  name="message" rows={5} placeholder="Cuéntame sobre tu proyecto..."
                  value={formData.message} onChange={handleChange}
                  className="input-glow"
                  style={{ ...inputStyle, resize:'none' }}
                  required
                />
              </div>

              {/* Status messages */}
              {status === 'success' && (
                <div style={{
                  display:'flex', alignItems:'center', gap:8,
                  padding:'12px 16px', borderRadius:12,
                  background:'rgba(134,239,172,0.1)',
                  border:'1px solid rgba(134,239,172,0.2)',
                  color:'var(--pastel-green)', fontSize:14, fontWeight:500,
                }}>
                  <CheckCircle size={18} style={{ flexShrink:0 }} />
                  {statusMsg}
                </div>
              )}

              {status === 'error' && (
                <div style={{
                  display:'flex', alignItems:'center', gap:8,
                  padding:'12px 16px', borderRadius:12,
                  background:'rgba(252,165,165,0.1)',
                  border:'1px solid rgba(252,165,165,0.2)',
                  color:'#fca5a5', fontSize:14, fontWeight:500,
                }}>
                  <AlertCircle size={18} style={{ flexShrink:0 }} />
                  {statusMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                style={{
                  width:'100%', padding:'14px 0', borderRadius:12,
                  background: status === 'sending'
                    ? 'rgba(196,181,253,0.3)'
                    : 'linear-gradient(135deg, var(--pastel-violet), var(--pastel-blue))',
                  color:'var(--bg-dark)', fontWeight:600, fontSize:16,
                  border:'none', cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  gap:8, transition:'box-shadow 0.3s, opacity 0.3s',
                  opacity: status === 'sending' ? 0.7 : 1,
                }}
                onMouseEnter={e => { if (status !== 'sending') e.currentTarget.style.boxShadow = '0 8px 24px rgba(196,181,253,0.35)'; }}
                onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
              >
                {status === 'sending' ? (
                  <>Enviando... <Loader2 size={20} className="spinner" /></>
                ) : (
                  <>Enviar mensaje <Send size={20} /></>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .form-row     { grid-template-columns: 1fr !important; }
          .contact-form { padding: 24px !important; }
        }
        @media (max-width: 480px) {
          section[id="contacto"] { padding: 64px 0 48px !important; }
          .contact-form { padding: 20px !important; gap: 16px !important; }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        .spinner { animation: spin 1s linear infinite; }
      `}</style>
    </section>
  );
}

/* ── Subcomponentes ── */

function ContactInfoItem({ href, icon: Icon, color, label }) {
  return (
    <a href={href} className="glass-light" style={{
      display:'flex', alignItems:'center', gap:12, padding:'14px 16px', borderRadius:12,
      color:'#cbd5e1', textDecoration:'none', transition:'color 0.2s, background 0.2s',
      overflowWrap:'break-word', wordBreak:'break-word',
    }}
      onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
      onMouseLeave={e => { e.currentTarget.style.color = '#cbd5e1'; e.currentTarget.style.background = ''; }}
    >
      <div style={{
        width:40, height:40, borderRadius:10,
        display:'flex', alignItems:'center', justifyContent:'center',
        flexShrink:0,
        background: `var(--pastel-${color})20`,
      }}>
        <Icon size={20} color={`var(--pastel-${color})`} />
      </div>
      <span style={{ minWidth:0 }}>{label}</span>
    </a>
  );
}

function FormField({ label, name, type, placeholder, value, onChange, inputStyle, required }) {
  return (
    <div>
      <label style={{ display:'block', fontSize:14, fontWeight:500, color:'#94a3b8', marginBottom:8 }}>{label}</label>
      <input
        type={type} name={name} placeholder={placeholder}
        value={value} onChange={onChange}
        className="input-glow"
        style={inputStyle}
        required={required}
      />
    </div>
  );
}
