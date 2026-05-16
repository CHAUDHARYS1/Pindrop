import { AT } from '../../tokens.js'
import Icon from '../Icon.jsx'

export function Screen({ title, eyebrow, onBack, onAction, actionLabel, children, footer }) {
  return (
    <div style={{
      width: 402, height: 874, position: 'relative', background: AT.surface,
      fontFamily: AT.sans, display: 'flex', flexDirection: 'column', overflow: 'hidden',
    }}>
      <div style={{
        position: 'relative', padding: '56px 16px 14px', display: 'flex', alignItems: 'center',
        gap: 12, background: AT.surface, borderBottom: `1px solid ${AT.rule}`,
      }}>
        {onBack && (
          <button onClick={onBack} style={{
            width: 36, height: 36, borderRadius: 18, border: `1px solid ${AT.rule}`,
            background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', flexShrink: 0,
          }}>
            <Icon name="close" size={14} stroke={AT.ink2} />
          </button>
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          {eyebrow && (
            <div style={{
              fontFamily: AT.mono, fontSize: 9.5, letterSpacing: 1.4,
              color: AT.muted, textTransform: 'uppercase',
            }}>{eyebrow}</div>
          )}
          <div style={{
            fontFamily: AT.serif, fontSize: 26, color: AT.ink,
            fontStyle: 'italic', lineHeight: 1.05, marginTop: 1,
          }}>{title}</div>
        </div>
        {actionLabel && (
          <button onClick={onAction} style={{
            padding: '8px 14px', borderRadius: 10, border: 'none',
            background: AT.accent, color: '#fff', fontFamily: AT.sans,
            fontSize: 13, fontWeight: 600, cursor: 'pointer',
            boxShadow: '0 1px 0 rgba(60,40,20,0.06), 0 6px 14px rgba(201,100,66,0.25)',
          }}>{actionLabel}</button>
        )}
      </div>
      <div style={{ flex: 1, overflowY: 'auto' }}>{children}</div>
      {footer}
    </div>
  )
}
