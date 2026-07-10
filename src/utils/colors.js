// Mapeo de colores a variables CSS
// Uso: colorVar('violet') → 'var(--pastel-violet)'
export const colorVar = (color) => `var(--pastel-${color})`;

export const colorMap = {
  violet: 'var(--pastel-violet)',
  blue:   'var(--pastel-blue)',
  cyan:   'var(--pastel-cyan)',
  orange: 'var(--pastel-orange)',
  pink:   'var(--pastel-pink)',
};

// Retorna estilos inline de color + fondo tenue para badges/tags
export const badgeStyle = (color) => ({
  color: colorMap[color],
  backgroundColor: `${colorMap[color]}1a`,
});

// Retorna estilos de fondo tenue para iconos
export const iconBgStyle = (color, opacity = '20') => ({
  backgroundColor: `${colorMap[color]}${opacity}`,
});
