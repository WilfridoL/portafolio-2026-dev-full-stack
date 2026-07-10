
# Portfolio — Wilfrido Adarraga

Portafolio web personal construido con **React + Vite**, diseñado para mostrar proyectos, habilidades y experiencia como desarrollador de software.

## Tecnologías principales

- **React 18** + **Vite**
- **Lucide React** — iconos
- **CoreUI** — carrusel de imágenes
- **EmailJS** — formulario de contacto

## Comandos

```bash
npm install       # Instalar dependencias
npm run dev       # Iniciar servidor de desarrollo
npm run build     # Compilar para producción
npm run preview   # Vista previa de la build
```

## Personalización

Edita el archivo `src/data/portfolioData.js` para cambiar:

- Información personal (nombre, descripción, redes, etc.)
- Proyectos (imágenes, descripciones, enlaces)
- Habilidades técnicas

### Añadir CV

Coloca el archivo PDF en `public/assets/cv.pdf` y estará disponible automáticamente en el botón "Descargar CV".

## Estructura del proyecto

```
src/
├── components/     # Componentes (Navbar, Hero, Projects, etc.)
├── data/           # Datos editables del portafolio
├── hooks/          # Hooks personalizados
├── utils/          # Utilidades (colores, badges)
├── index.css       # Estilos globales
└── App.jsx         # Componente raíz
```
