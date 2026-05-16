import { AT } from '../tokens.js'
import Icon from './Icon.jsx'

const tabs = [
  { id: 'map',    label: 'Map',    icon: 'pin'     },
  { id: 'trips',  label: 'Trips',  icon: 'route'   },
  { id: 'add',    label: 'Add',    icon: 'plus'    },
  { id: 'stats',  label: 'Stats',  icon: 'sparkle' },
  { id: 'people', label: 'People', icon: 'people'  },
]

export function TabBar({ active, onChange, onCenterTap }) {
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 30,
      paddingBottom: 22, paddingTop: 8, paddingLeft: 12, paddingRight: 12,
      background: 'linear-gradient(to top, rgba(28,25,23,0.98), rgba(28,25,23,0.95) 60%, rgba(28,25,23,0))',
      display: 'flex', alignItems: 'center', justifyContent: 'space-around',
    }}>
      {tabs.map(t => {
        const isCenter = t.id === 'add'
        const isActive = active === t.id
        const color = isActive ? AT.accent : 'rgba(250,246,239,0.55)'
        if (isCenter) {
          return (
            <button key={t.id} onClick={onCenterTap} style={{
              width: 54, height: 54, borderRadius: 27, border: 'none', cursor: 'pointer',
              background: AT.accent, color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 6px 18px rgba(201,100,66,0.45), inset 0 1px 0 rgba(255,255,255,0.3)',
              marginTop: -22,
            }}>
              <Icon name="plus" size={26} stroke="#fff" strokeWidth={2.4} />
            </button>
          )
        }
        return (
          <button key={t.id} onClick={() => onChange(t.id)} style={{
            border: 'none', background: 'transparent', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
            padding: '6px 10px', color,
          }}>
            <Icon name={t.icon} size={22} stroke={color} strokeWidth={1.8} />
            <span style={{ fontFamily: AT.sans, fontSize: 10.5, fontWeight: isActive ? 600 : 500, letterSpacing: 0.2 }}>
              {t.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
