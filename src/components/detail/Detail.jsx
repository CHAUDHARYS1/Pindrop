import { AT } from '../../tokens.js'
import Icon from '../Icon.jsx'
import { chipBtn } from '../common/Fields.jsx'

export function Detail({ trip, onClose, page, setPage, onLogFuel, onAddStop, onAddPerson }) {
  if (!trip) return null
  const tabs = ['Stay', 'Costs', 'Fuel', 'Photos', 'Crew']
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 20, background: AT.surface,
      animation: 'atSlideUp .4s cubic-bezier(.2,.8,.2,1)',
      display: 'flex', flexDirection: 'column', overflow: 'hidden',
    }}>
      {/* Hero */}
      <div style={{
        position: 'relative', height: 280, overflow: 'hidden',
        background: `linear-gradient(180deg, ${trip.color}40 0%, ${trip.color}10 100%), ${AT.mapBg}`,
      }}>
        <svg viewBox="0 0 402 280" width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
          {Array.from({ length: 10 }).map((_, i) => (
            <ellipse key={i} cx="201" cy="140" rx={40 + i * 22} ry={28 + i * 16}
              fill="none" stroke="rgba(255,250,235,0.10)" strokeWidth="0.7" />
          ))}
          <circle cx="201" cy="140" r="6" fill={trip.color} stroke="#fff" strokeWidth="2" />
        </svg>
        <button onClick={onClose} style={{
          position: 'absolute', top: 56, left: 14, width: 36, height: 36, borderRadius: 18,
          border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(20,25,25,0.5)',
          backdropFilter: 'blur(12px)', display: 'flex', alignItems: 'center',
          justifyContent: 'center', cursor: 'pointer',
        }}>
          <Icon name="close" size={16} stroke="#fff" />
        </button>
        <div style={{
          position: 'absolute', top: 60, right: 14,
          fontFamily: AT.mono, fontSize: 9.5, letterSpacing: 1.4,
          color: '#fff', textTransform: 'uppercase',
          background: 'rgba(20,25,25,0.5)', padding: '6px 10px', borderRadius: 8,
          border: '1px solid rgba(255,255,255,0.18)', backdropFilter: 'blur(12px)',
        }}>
          ◦ {trip.pin.x.toFixed(2)}, {trip.pin.y.toFixed(2)}
        </div>
        <div style={{ position: 'absolute', left: 18, right: 18, bottom: 16, color: '#fff' }}>
          <div style={{ fontFamily: AT.mono, fontSize: 10, letterSpacing: 1.4, opacity: 0.85, textTransform: 'uppercase' }}>
            {trip.state}
          </div>
          <div style={{ fontFamily: AT.serif, fontSize: 44, lineHeight: 1, marginTop: 4, fontStyle: 'italic' }}>
            {trip.title}
          </div>
          <div style={{ display: 'flex', gap: 14, marginTop: 10, fontFamily: AT.sans, fontSize: 12, opacity: 0.92 }}>
            <span>{trip.dates}</span>
            <span>·</span>
            <span>{trip.days} days</span>
            <span>·</span>
            <span>{trip.miles} mi</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: `1px solid ${AT.rule}`, background: AT.surface }}>
        {tabs.map(t => {
          const active = page === t
          return (
            <button key={t} onClick={() => setPage(t)} style={{
              flex: 1, padding: '13px 0', border: 'none', background: 'transparent',
              fontFamily: AT.sans, fontSize: 12.5, fontWeight: active ? 600 : 500,
              color: active ? AT.ink : AT.muted, cursor: 'pointer',
              borderBottom: active ? `2px solid ${trip.color}` : '2px solid transparent',
              marginBottom: -1, letterSpacing: 0.2,
            }}>{t}</button>
          )
        })}
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {page === 'Stay'   && <StayTab   trip={trip} onAddStop={onAddStop} />}
        {page === 'Costs'  && <CostsTab  trip={trip} />}
        {page === 'Fuel'   && <FuelTab   trip={trip} onLogFuel={onLogFuel} />}
        {page === 'Photos' && <PhotosTab trip={trip} />}
        {page === 'Crew'   && <CrewTab   trip={trip} onAddPerson={onAddPerson} />}
      </div>
    </div>
  )
}

function Stat({ label, value, accent }) {
  return (
    <div style={{
      background: '#fff', border: `1px solid ${AT.rule}`, borderRadius: 12, padding: '12px 14px',
      borderLeft: accent ? `3px solid ${accent}` : `1px solid ${AT.rule}`,
    }}>
      <div style={{ fontFamily: AT.mono, fontSize: 9, letterSpacing: 1.2, color: AT.muted, textTransform: 'uppercase' }}>{label}</div>
      <div style={{ fontFamily: AT.serif, fontSize: 24, color: AT.ink, marginTop: 2, fontStyle: 'italic' }}>{value}</div>
    </div>
  )
}

function StayTab({ trip, onAddStop }) {
  return (
    <div style={{ padding: '20px 18px 80px' }}>
      <p style={{ fontFamily: AT.serif, fontSize: 19, color: AT.ink, lineHeight: 1.4, fontStyle: 'italic', margin: '0 0 22px' }}>
        &ldquo;{trip.blurb}&rdquo;
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 22 }}>
        <Stat label="Total"    value={`$${trip.costs.total.toLocaleString()}`} accent={trip.color} />
        <Stat label="Days"     value={trip.days} />
        <Stat label="Distance" value={`${trip.miles}mi`} />
        <Stat label="$ / day"  value={`$${Math.round(trip.costs.total / trip.days)}`} />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <div style={{ fontFamily: AT.mono, fontSize: 10, letterSpacing: 1.4, color: AT.muted, textTransform: 'uppercase' }}>
          Itinerary · {trip.stops.length} stops
        </div>
        {onAddStop && (
          <button onClick={onAddStop} style={{
            padding: '5px 10px', borderRadius: 999, border: `1px solid ${AT.rule}`, background: '#fff',
            fontFamily: AT.sans, fontSize: 11.5, fontWeight: 500, color: AT.ink2, cursor: 'pointer',
          }}>+ Stop</button>
        )}
      </div>
      <div style={{ position: 'relative', paddingLeft: 22 }}>
        <div style={{ position: 'absolute', left: 6, top: 6, bottom: 6, width: 2, background: AT.rule }} />
        {trip.stops.map((s, i) => (
          <div key={i} style={{ marginBottom: 16, position: 'relative' }}>
            <div style={{
              position: 'absolute', left: -22, top: 4, width: 14, height: 14, borderRadius: 7,
              background: '#fff', border: `2px solid ${trip.color}`,
            }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <div style={{ fontFamily: AT.serif, fontSize: 17, color: AT.ink, fontStyle: 'italic' }}>{s.name}</div>
              <div style={{ fontFamily: AT.mono, fontSize: 9.5, color: AT.muted, letterSpacing: 0.5 }}>{s.day}</div>
            </div>
            <div style={{ fontFamily: AT.mono, fontSize: 10, color: trip.color, marginTop: 2, letterSpacing: 1, textTransform: 'uppercase' }}>{s.type}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function CostsTab({ trip }) {
  const total = trip.costs.total
  return (
    <div style={{ padding: '20px 18px 80px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 18 }}>
        <div>
          <div style={{ fontFamily: AT.mono, fontSize: 10, letterSpacing: 1.4, color: AT.muted, textTransform: 'uppercase' }}>Total</div>
          <div style={{ fontFamily: AT.serif, fontSize: 44, color: AT.ink, lineHeight: 1, fontStyle: 'italic' }}>
            ${total.toLocaleString()}
          </div>
        </div>
        <div style={{ fontFamily: AT.mono, fontSize: 11, color: AT.ink2, textAlign: 'right' }}>
          <div>${Math.round(total / trip.days)}/day</div>
          <div style={{ color: AT.muted, marginTop: 2 }}>${Math.round(total / trip.people.length)}/pp</div>
        </div>
      </div>

      {/* Stacked bar */}
      <div style={{ display: 'flex', height: 10, borderRadius: 5, overflow: 'hidden', marginBottom: 8, border: `1px solid ${AT.rule}` }}>
        {trip.costs.breakdown.map((c, i) => (
          <div key={c.key} style={{
            width: `${(c.amount / total) * 100}%`,
            background: `oklch(${0.72 - i * 0.04} 0.10 ${30 + i * 30})`,
          }} />
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: AT.mono, fontSize: 9, color: AT.muted, marginBottom: 18 }}>
        <span>0</span><span>${total.toLocaleString()}</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {trip.costs.breakdown.map((c, i) => (
          <div key={c.key} style={{
            background: '#fff', border: `1px solid ${AT.rule}`, borderRadius: 14, padding: '12px 12px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 10,
                background: `oklch(0.96 0.02 ${30 + i * 30})`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon name={c.icon} size={16} stroke={`oklch(0.45 0.12 ${30 + i * 30})`} />
              </div>
              <div style={{ fontFamily: AT.mono, fontSize: 10, color: AT.muted, letterSpacing: 0.5 }}>
                {Math.round(c.amount / total * 100)}%
              </div>
            </div>
            <div style={{ fontFamily: AT.sans, fontSize: 12, color: AT.muted, fontWeight: 500 }}>{c.label}</div>
            <div style={{ fontFamily: AT.serif, fontSize: 22, color: AT.ink, fontStyle: 'italic', marginTop: 1 }}>${c.amount}</div>
            <div style={{ fontFamily: AT.sans, fontSize: 10.5, color: AT.muted, marginTop: 4, lineHeight: 1.3 }}>{c.sub}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function FuelTab({ trip, onLogFuel }) {
  const fuel = trip.fuel || []
  const totalSpent = fuel.reduce((s, c) => s + c.amount, 0)
  const charges = fuel.filter(f => f.kind === 'supercharger')
  const gas = fuel.filter(f => f.kind === 'gas')
  return (
    <div style={{ padding: '20px 18px 80px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 18 }}>
        <div>
          <div style={{ fontFamily: AT.mono, fontSize: 10, letterSpacing: 1.4, color: AT.muted, textTransform: 'uppercase' }}>Energy spent</div>
          <div style={{ fontFamily: AT.serif, fontSize: 36, color: AT.ink, fontStyle: 'italic', lineHeight: 1 }}>${totalSpent.toFixed(0)}</div>
        </div>
        <button onClick={onLogFuel} style={{
          padding: '8px 14px', borderRadius: 10, border: `1px solid ${trip.color}`,
          background: `${trip.color}10`, color: trip.color, fontFamily: AT.sans,
          fontSize: 12.5, fontWeight: 600, cursor: 'pointer',
        }}>Open log →</button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {[...charges, ...gas].map(c => (
          <div key={c.id} style={{
            display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
            background: '#fff', border: `1px solid ${AT.rule}`, borderRadius: 12,
          }}>
            <div style={{
              width: 34, height: 34, borderRadius: 10, flexShrink: 0,
              background: c.kind === 'supercharger' ? '#1c1917' : AT.green,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {c.kind === 'supercharger' ? (
                <svg width="13" height="16" viewBox="0 0 16 20"><path d="M9 1L1 11h6l-1 8 8-10H8l1-8z" fill="#fff" /></svg>
              ) : <Icon name="gas" size={16} stroke="#fff" />}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: AT.serif, fontSize: 16, color: AT.ink, fontStyle: 'italic', lineHeight: 1.1 }}>{c.name}</div>
              <div style={{ fontFamily: AT.mono, fontSize: 10, color: AT.muted, marginTop: 3, letterSpacing: 0.4 }}>
                {c.when} · {c.kind === 'supercharger' ? `${c.kWh}kWh` : `${c.gal}gal · $${c.ppg}/gal`}
              </div>
            </div>
            <div style={{ fontFamily: AT.serif, fontSize: 17, color: AT.ink, fontStyle: 'italic' }}>${c.amount.toFixed(2)}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function PhotosTab({ trip }) {
  return (
    <div style={{ padding: '14px 14px 80px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 3 }}>
        {trip.photos.map(p => (
          <div key={p.id} style={{
            aspectRatio: '1/1', borderRadius: 2, position: 'relative', overflow: 'hidden',
            background: `linear-gradient(135deg, oklch(0.74 0.10 ${p.hue}), oklch(0.55 0.12 ${p.hue + 40}))`,
          }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: 'repeating-linear-gradient(45deg, rgba(0,0,0,0.05) 0 2px, transparent 2px 8px)',
            }} />
          </div>
        ))}
      </div>
    </div>
  )
}

function CrewTab({ trip, onAddPerson }) {
  const initials = (n) => n.split(' ').map(w => w[0]).slice(0, 2).join('')
  return (
    <div style={{ padding: '20px 18px 80px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ fontFamily: AT.mono, fontSize: 10, letterSpacing: 1.4, color: AT.muted, textTransform: 'uppercase' }}>
          Roster · {trip.people.length}
        </div>
        {onAddPerson && (
          <button onClick={onAddPerson} style={{
            padding: '5px 10px', borderRadius: 999, border: `1px solid ${AT.rule}`, background: '#fff',
            fontFamily: AT.sans, fontSize: 11.5, fontWeight: 500, color: AT.ink2, cursor: 'pointer',
          }}>+ Person</button>
        )}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {trip.people.map((p, i) => (
          <div key={p} style={{
            display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
            background: '#fff', border: `1px solid ${AT.rule}`, borderRadius: 14,
          }}>
            <div style={{
              width: 42, height: 42, borderRadius: 21,
              background: `${trip.color}20`, color: trip.color,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: AT.serif, fontSize: 17, fontStyle: 'italic',
              border: `1.5px solid ${trip.color}`,
            }}>{initials(p)}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: AT.serif, fontSize: 18, color: AT.ink, fontStyle: 'italic' }}>{p}</div>
              <div style={{ fontFamily: AT.mono, fontSize: 10, color: AT.muted, letterSpacing: 0.6, textTransform: 'uppercase', marginTop: 2 }}>
                {i === 0 ? 'Co-pilot' : 'Companion'}
              </div>
            </div>
            <div style={{ fontFamily: AT.mono, fontSize: 10, color: AT.muted, letterSpacing: 1 }}>
              ${Math.round(trip.costs.total / trip.people.length)}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
