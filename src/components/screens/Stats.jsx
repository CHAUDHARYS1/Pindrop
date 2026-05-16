import { AT } from '../../tokens.js'
import { TRIPS } from '../../data.js'
import { Screen } from '../common/Screen.jsx'

function BigStat({ label, value, sub }) {
  return (
    <div style={{ background: '#fff', border: `1px solid ${AT.rule}`, borderRadius: 14, padding: '14px 16px' }}>
      <div style={{ fontFamily: AT.mono, fontSize: 9.5, letterSpacing: 1.2, color: AT.muted, textTransform: 'uppercase' }}>{label}</div>
      <div style={{ fontFamily: AT.serif, fontSize: 26, color: AT.ink, fontStyle: 'italic', lineHeight: 1.05, marginTop: 2 }}>{value}</div>
      <div style={{ fontFamily: AT.sans, fontSize: 11, color: AT.muted, marginTop: 4 }}>{sub}</div>
    </div>
  )
}

export function Stats({ onBack }) {
  const total = TRIPS.reduce((s, t) => s + t.costs.total, 0)
  const miles = TRIPS.reduce((s, t) => s + t.miles, 0)
  const days  = TRIPS.reduce((s, t) => s + t.days, 0)

  const cats = {}
  TRIPS.forEach(t => t.costs.breakdown.forEach(c => { cats[c.label] = (cats[c.label] || 0) + c.amount }))
  const catList = Object.entries(cats).sort((a, b) => b[1] - a[1])
  const max = catList[0][1]

  const counts = {}
  TRIPS.forEach(t => t.people.forEach(p => { counts[p] = (counts[p] || 0) + 1 }))
  const people = Object.entries(counts).sort((a, b) => b[1] - a[1])

  return (
    <Screen eyebrow="Insights" title="Patterns" onBack={onBack}>
      <div style={{ padding: '14px 18px 120px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 18 }}>
          <BigStat label="Spent"     value={`$${total.toLocaleString()}`}     sub={`$${(total / days).toFixed(0)}/day avg`} />
          <BigStat label="Miles"     value={miles.toLocaleString()}           sub={`${(miles / TRIPS.length).toFixed(0)} per trip`} />
          <BigStat label="Days away" value={days}                             sub={`${TRIPS.length} trips`} />
          <BigStat label="$ / mile"  value={`$${(total / miles).toFixed(2)}`} sub="all-in cost" />
        </div>

        <div style={{ fontFamily: AT.mono, fontSize: 10, letterSpacing: 1.4, color: AT.muted, textTransform: 'uppercase', marginBottom: 10 }}>
          Where it goes
        </div>
        <div style={{ background: '#fff', border: `1px solid ${AT.rule}`, borderRadius: 14, padding: '14px 16px', marginBottom: 18 }}>
          {catList.map(([label, val], i) => (
            <div key={label} style={{ marginBottom: i === catList.length - 1 ? 0 : 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
                <div style={{ fontFamily: AT.sans, fontSize: 13, color: AT.ink, fontWeight: 500 }}>{label}</div>
                <div style={{ fontFamily: AT.serif, fontSize: 16, color: AT.ink, fontStyle: 'italic' }}>${val.toLocaleString()}</div>
              </div>
              <div style={{ height: 5, background: AT.surface2, borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ width: `${(val / max) * 100}%`, height: '100%', background: `oklch(${0.7 - i * 0.04} 0.10 ${30 + i * 32})` }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ fontFamily: AT.mono, fontSize: 10, letterSpacing: 1.4, color: AT.muted, textTransform: 'uppercase', marginBottom: 10 }}>
          Most-visited people
        </div>
        <div style={{ background: '#fff', border: `1px solid ${AT.rule}`, borderRadius: 14, padding: '4px 0', marginBottom: 18 }}>
          {people.map(([n, c], i) => (
            <div key={n} style={{
              padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              borderTop: i === 0 ? 'none' : `1px solid ${AT.rule}`,
            }}>
              <div style={{ fontFamily: AT.serif, fontSize: 17, color: AT.ink, fontStyle: 'italic' }}>{n}</div>
              <div style={{ fontFamily: AT.mono, fontSize: 11, color: AT.muted, letterSpacing: 0.5 }}>
                {c} {c === 1 ? 'trip' : 'trips'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Screen>
  )
}
