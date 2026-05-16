import { AT } from '../../tokens.js'
import Icon from '../Icon.jsx'

export function Field({ label, hint, children, required }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{
        display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 6,
      }}>
        <div style={{
          fontFamily: AT.mono, fontSize: 9.5, letterSpacing: 1.4,
          color: AT.muted, textTransform: 'uppercase',
        }}>
          {label}
          {required && <span style={{ color: AT.accent, marginLeft: 4 }}>•</span>}
        </div>
        {hint && <div style={{ fontFamily: AT.sans, fontSize: 11, color: AT.muted }}>{hint}</div>}
      </div>
      {children}
    </div>
  )
}

export function Input({ value, onChange, placeholder, prefix, suffix, type = 'text' }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      background: '#fff', border: `1px solid ${AT.rule}`, borderRadius: 12, padding: '12px 14px',
    }}>
      {prefix && <span style={{ fontFamily: AT.mono, fontSize: 13, color: AT.muted }}>{prefix}</span>}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          flex: 1, border: 'none', outline: 'none', background: 'transparent',
          fontFamily: AT.sans, fontSize: 15, color: AT.ink, minWidth: 0,
        }}
      />
      {suffix && <span style={{ fontFamily: AT.mono, fontSize: 12, color: AT.muted, letterSpacing: 0.5 }}>{suffix}</span>}
    </div>
  )
}

export function Textarea({ value, onChange, placeholder, rows = 3 }) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      style={{
        width: '100%', resize: 'none', background: '#fff', border: `1px solid ${AT.rule}`,
        borderRadius: 12, padding: '12px 14px', fontFamily: AT.sans, fontSize: 14,
        color: AT.ink, outline: 'none', lineHeight: 1.45,
      }}
    />
  )
}

export function Chips({ value, onChange, options }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      {options.map(o => {
        const active = value === o.value
        return (
          <button key={o.value} onClick={() => onChange(o.value)} style={{
            padding: '9px 14px', borderRadius: 999,
            border: `1px solid ${active ? AT.accent : AT.rule}`,
            background: active ? `${AT.accent}14` : '#fff',
            color: active ? AT.accent2 : AT.ink2,
            fontFamily: AT.sans, fontSize: 13, fontWeight: active ? 600 : 500,
            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
          }}>
            {o.icon && <Icon name={o.icon} size={14} stroke={active ? AT.accent2 : AT.ink2} />}
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

export function Segment({ value, onChange, options }) {
  return (
    <div style={{
      display: 'flex', background: AT.surface2, borderRadius: 12, padding: 4, gap: 4,
    }}>
      {options.map(o => {
        const active = value === o.value
        return (
          <button key={o.value} onClick={() => onChange(o.value)} style={{
            flex: 1, padding: '9px 0', border: 'none',
            background: active ? '#fff' : 'transparent',
            color: active ? AT.ink : AT.muted, fontFamily: AT.sans, fontSize: 13,
            fontWeight: active ? 600 : 500, borderRadius: 9, cursor: 'pointer',
            boxShadow: active ? '0 1px 2px rgba(60,40,20,0.08)' : 'none',
          }}>{o.label}</button>
        )
      })}
    </div>
  )
}

export function Toggle({ value, onChange }) {
  return (
    <button onClick={() => onChange(!value)} style={{
      width: 46, height: 28, borderRadius: 14, border: 'none', cursor: 'pointer', flexShrink: 0,
      background: value ? AT.accent : AT.rule, position: 'relative', transition: 'background .2s',
    }}>
      <div style={{
        position: 'absolute', top: 2, left: value ? 20 : 2, width: 24, height: 24,
        borderRadius: 12, background: '#fff',
        boxShadow: '0 1px 2px rgba(0,0,0,0.2)', transition: 'left .2s',
      }} />
    </button>
  )
}

export const chipBtn = {
  padding: '6px 11px', borderRadius: 999, border: `1px solid ${AT.rule}`,
  background: '#fff', fontFamily: AT.sans, fontSize: 12, fontWeight: 500,
  color: AT.ink2, cursor: 'pointer',
}
