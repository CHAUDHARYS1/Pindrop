export default function Icon({ name, size = 22, stroke = 'currentColor', strokeWidth = 1.6, fill = 'none' }) {
  const p = { stroke, strokeWidth, fill, strokeLinecap: 'round', strokeLinejoin: 'round' }
  switch (name) {
    case 'bed': return (
      <svg width={size} height={size} viewBox="0 0 24 24"><path d="M3 17v-7h13a4 4 0 0 1 4 4v3M3 17h18M3 17v3M21 17v3M7 13h3" {...p}/></svg>)
    case 'fork': return (
      <svg width={size} height={size} viewBox="0 0 24 24"><path d="M7 3v8a2 2 0 0 0 2 2v8M5 3v6a2 2 0 0 0 2 2M9 3v6M17 3c-2 1-3 3-3 6s1 4 3 4v8" {...p}/></svg>)
    case 'gas': return (
      <svg width={size} height={size} viewBox="0 0 24 24"><path d="M5 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h15M9 9h5M16 11l3 2v5a2 2 0 0 0 2 2M19 7l-2-2" {...p}/></svg>)
    case 'camera': return (
      <svg width={size} height={size} viewBox="0 0 24 24"><path d="M3 8h3l2-3h8l2 3h3v11H3z" {...p}/><circle cx="12" cy="13" r="3.5" {...p}/></svg>)
    case 'ticket': return (
      <svg width={size} height={size} viewBox="0 0 24 24"><path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z M10 7v10" {...p} strokeDasharray="2 2"/></svg>)
    case 'tag': return (
      <svg width={size} height={size} viewBox="0 0 24 24"><path d="M3 12V4h8l10 10-8 8z" {...p}/><circle cx="8" cy="8" r="1.4" fill={stroke} stroke="none"/></svg>)
    case 'plus': return (
      <svg width={size} height={size} viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" {...p}/></svg>)
    case 'search': return (
      <svg width={size} height={size} viewBox="0 0 24 24"><circle cx="11" cy="11" r="6" {...p}/><path d="m20 20-4-4" {...p}/></svg>)
    case 'close': return (
      <svg width={size} height={size} viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" {...p}/></svg>)
    case 'chevron-right': return (
      <svg width={size} height={size} viewBox="0 0 24 24"><path d="M9 18l6-6-6-6" {...p}/></svg>)
    case 'chevron-down': return (
      <svg width={size} height={size} viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" {...p}/></svg>)
    case 'people': return (
      <svg width={size} height={size} viewBox="0 0 24 24"><circle cx="9" cy="8" r="3" {...p}/><circle cx="17" cy="9" r="2.5" {...p}/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 20c0-2.5 1.6-4.5 4-5" {...p}/></svg>)
    case 'route': return (
      <svg width={size} height={size} viewBox="0 0 24 24"><circle cx="6" cy="6" r="2" {...p}/><circle cx="18" cy="18" r="2" {...p}/><path d="M8 6h7a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h7" {...p}/></svg>)
    case 'pin': return (
      <svg width={size} height={size} viewBox="0 0 24 24"><path d="M12 22s7-7 7-12a7 7 0 1 0-14 0c0 5 7 12 7 12z" {...p}/><circle cx="12" cy="10" r="2.5" {...p}/></svg>)
    case 'calendar': return (
      <svg width={size} height={size} viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2" {...p}/><path d="M3 10h18M8 3v4M16 3v4" {...p}/></svg>)
    case 'car': return (
      <svg width={size} height={size} viewBox="0 0 24 24"><path d="M4 16v-3l2-5a2 2 0 0 1 2-1h8a2 2 0 0 1 2 1l2 5v3M4 16h16M4 16v3M20 16v3M3 13h18" {...p}/><circle cx="8" cy="16" r="1.4" fill={stroke} stroke="none"/><circle cx="16" cy="16" r="1.4" fill={stroke} stroke="none"/></svg>)
    case 'sparkle': return (
      <svg width={size} height={size} viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" {...p}/></svg>)
    default: return null
  }
}
