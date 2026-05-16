import { AT } from '../../tokens.js'
import { TRIPS } from '../../data.js'
import { Screen } from '../common/Screen.jsx'

export function People({ onAdd }) {
  const map = {}
  TRIPS.forEach(t => t.people.forEach(p => {
    if (!map[p]) map[p] = { name: p, trips: [], spent: 0 }
    map[p].trips.push(t.title)
    map[p].spent += Math.round(t.costs.total / t.people.length)
  }))
  const list = Object.values(map).sort((a, b) => b.trips.length - a.trips.length)

  return (
    <Screen eyebrow="Companions" title="Crew" onAction={onAdd} actionLabel="+ Add">
      <div style={{ padding: '14px 18px 120px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {list.map((p, i) => {
            const initials = p.name.split(' ').map(w => w[0]).slice(0, 2).join('')
            return (
              <div key={p.name} style={{
                display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px',
                background: '#fff', border: `1px solid ${AT.rule}`, borderRadius: 14,
              }}>
                <div style={{
                  width: 50, height: 50, borderRadius: 25,
                  background: `oklch(0.92 0.04 ${30 + i * 60})`, color: `oklch(0.40 0.10 ${30 + i * 60})`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: AT.serif, fontSize: 20, fontStyle: 'italic',
                  border: `1.5px solid oklch(0.50 0.10 ${30 + i * 60})`,
                }}>{initials}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: AT.serif, fontSize: 19, color: AT.ink, fontStyle: 'italic' }}>{p.name}</div>
                  <div style={{ fontFamily: AT.sans, fontSize: 12, color: AT.muted, marginTop: 2 }}>
                    {p.trips.length} trip{p.trips.length === 1 ? '' : 's'} · {p.trips.slice(0, 2).join(', ')}{p.trips.length > 2 ? '…' : ''}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontFamily: AT.serif, fontSize: 16, color: AT.ink, fontStyle: 'italic' }}>${p.spent.toLocaleString()}</div>
                  <div style={{ fontFamily: AT.mono, fontSize: 9.5, color: AT.muted, letterSpacing: 0.5, marginTop: 2 }}>SHARED</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </Screen>
  )
}
