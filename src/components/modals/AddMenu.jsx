import { AT } from '../../tokens.js'
import Icon from '../Icon.jsx'

const items = [
  { id: 'trip',   label: 'New trip',       icon: 'route',   hue: 30  },
  { id: 'stop',   label: 'Add stop',       icon: 'pin',     hue: 60  },
  { id: 'charge', label: 'Log charging',   icon: 'sparkle', hue: 200 },
  { id: 'gas',    label: 'Log fill-up',    icon: 'gas',     hue: 130 },
  { id: 'photo',  label: 'Add photo',      icon: 'camera',  hue: 320 },
  { id: 'person', label: 'Add companion',  icon: 'people',  hue: 270 },
]

export function AddMenu({ onPick, onClose }) {
  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, zIndex: 40,
      background: 'rgba(28,25,23,0.55)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'flex-end',
      animation: 'atxFade .22s ease',
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        background: AT.surface, width: '100%',
        borderTopLeftRadius: 22, borderTopRightRadius: 22,
        padding: '14px 18px 36px',
        animation: 'atxRise .28s cubic-bezier(.2,.8,.2,1)',
      }}>
        <div style={{ width: 40, height: 4, borderRadius: 2, background: AT.rule, margin: '0 auto 12px' }} />
        <div style={{
          fontFamily: AT.serif, fontSize: 24, color: AT.ink,
          fontStyle: 'italic', textAlign: 'center', marginBottom: 16,
        }}>
          What are you logging?
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {items.map(it => (
            <button key={it.id} onClick={() => onPick(it.id)} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '14px 14px',
              background: '#fff', border: `1px solid ${AT.rule}`, borderRadius: 14,
              cursor: 'pointer', textAlign: 'left',
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 12, flexShrink: 0,
                background: `oklch(0.94 0.04 ${it.hue})`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon name={it.icon} size={20} stroke={`oklch(0.45 0.12 ${it.hue})`} />
              </div>
              <div style={{ fontFamily: AT.serif, fontSize: 17, color: AT.ink, fontStyle: 'italic' }}>{it.label}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
