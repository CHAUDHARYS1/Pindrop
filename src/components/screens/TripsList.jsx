import { AT } from '../../tokens.js'
import { TRIPS } from '../../data.js'
import { Screen } from '../common/Screen.jsx'
import Icon from '../Icon.jsx'

export function TripsList({ onPick, onNew }) {
  const total = TRIPS.reduce((s, t) => s + t.costs.total, 0)
  const miles = TRIPS.reduce((s, t) => s + t.miles, 0)

  return (
    <Screen eyebrow="All trips" title="Logbook" onAction={onNew} actionLabel="+ New">
      <div style={{ padding: '14px 18px 120px' }}>
        <div style={{
          padding: 16, borderRadius: 14, background: '#1c1917', color: '#faf6ef',
          marginBottom: 18, display: 'flex', justifyContent: 'space-between',
        }}>
          <div>
            <div style={{ fontFamily: AT.mono, fontSize: 9.5, letterSpacing: 1.4, color: 'rgba(250,246,239,0.55)', textTransform: 'uppercase' }}>Lifetime</div>
            <div style={{ fontFamily: AT.serif, fontSize: 30, fontStyle: 'italic', marginTop: 2 }}>${total.toLocaleString()}</div>
            <div style={{ fontFamily: AT.mono, fontSize: 11, color: 'rgba(250,246,239,0.6)', marginTop: 2 }}>
              {TRIPS.length} trips · {miles.toLocaleString()} mi
            </div>
          </div>
          <Icon name="route" size={42} stroke="rgba(250,246,239,0.45)" />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {TRIPS.map(t => (
            <button key={t.id} onClick={() => onPick(t.id)} style={{
              display: 'flex', gap: 12, alignItems: 'stretch',
              padding: 0, border: `1px solid ${AT.rule}`, borderRadius: 14,
              background: '#fff', cursor: 'pointer', textAlign: 'left', overflow: 'hidden',
            }}>
              <div style={{ width: 8, background: t.color, flexShrink: 0 }} />
              <div style={{ flex: 1, padding: '12px 14px 14px 4px' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                  <div style={{ fontFamily: AT.mono, fontSize: 9.5, color: AT.muted, letterSpacing: 1.2, textTransform: 'uppercase' }}>{t.state}</div>
                  <div style={{ fontFamily: AT.mono, fontSize: 10, color: AT.muted }}>{t.dates.split(',')[0]}</div>
                </div>
                <div style={{ fontFamily: AT.serif, fontSize: 22, color: AT.ink, fontStyle: 'italic', lineHeight: 1.1, marginTop: 2 }}>{t.title}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 8 }}>
                  <div style={{ fontFamily: AT.serif, fontSize: 18, color: AT.ink, fontStyle: 'italic' }}>${t.costs.total.toLocaleString()}</div>
                  <div style={{ fontFamily: AT.mono, fontSize: 10.5, color: AT.muted }}>{t.miles}mi · {t.days}d · {t.people.length}p</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </Screen>
  )
}
