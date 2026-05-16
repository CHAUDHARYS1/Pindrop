import { AT } from '../../tokens.js'
import { Screen } from '../common/Screen.jsx'
import { chipBtn } from '../common/Fields.jsx'
import Icon from '../Icon.jsx'

const fuelCard = {
  display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
  background: '#fff', border: `1px solid ${AT.rule}`, borderRadius: 14,
}
const fuelIcon = {
  width: 38, height: 38, borderRadius: 10, flexShrink: 0,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
}

export function FuelLog({ trip, onBack, onAddCharge, onAddGas }) {
  const fuel = trip.fuel || []
  const charges = fuel.filter(f => f.kind === 'supercharger')
  const gas = fuel.filter(f => f.kind === 'gas')
  const totalKWh = charges.reduce((s, c) => s + c.kWh, 0)
  const totalGal = gas.reduce((s, c) => s + c.gal, 0)
  const totalSpent = fuel.reduce((s, c) => s + c.amount, 0)

  return (
    <Screen eyebrow={`Trip · ${trip.title}`} title="Charging & fuel" onBack={onBack}>
      <div style={{ padding: '14px 18px 120px' }}>
        {/* Stat strip */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 1,
          background: AT.rule, border: `1px solid ${AT.rule}`, borderRadius: 14,
          overflow: 'hidden', marginBottom: 18,
        }}>
          {[
            { label: 'Spent', value: `$${totalSpent.toFixed(0)}` },
            { label: 'kWh',   value: totalKWh.toFixed(0) },
            { label: 'Gal',   value: totalGal.toFixed(1) },
          ].map(s => (
            <div key={s.label} style={{ padding: '12px 10px', background: '#fff', textAlign: 'center' }}>
              <div style={{ fontFamily: AT.mono, fontSize: 9, letterSpacing: 1.2, color: AT.muted, textTransform: 'uppercase' }}>{s.label}</div>
              <div style={{ fontFamily: AT.serif, fontSize: 22, color: AT.ink, fontStyle: 'italic', marginTop: 2 }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Charges */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <div style={{ fontFamily: AT.mono, fontSize: 10, letterSpacing: 1.4, color: AT.muted, textTransform: 'uppercase' }}>
            Superchargers · {charges.length}
          </div>
          <button onClick={onAddCharge} style={chipBtn}>+ Add charge</button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 22 }}>
          {charges.map(c => (
            <div key={c.id} style={fuelCard}>
              <div style={{ ...fuelIcon, background: '#1c1917' }}>
                <svg width="14" height="18" viewBox="0 0 16 20" fill="none">
                  <path d="M9 1L1 11h6l-1 8 8-10H8l1-8z" fill="#fff" />
                </svg>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: AT.serif, fontSize: 17, color: AT.ink, fontStyle: 'italic', lineHeight: 1.1 }}>{c.name}</div>
                <div style={{ fontFamily: AT.mono, fontSize: 10, color: AT.muted, letterSpacing: 0.4, marginTop: 3 }}>
                  {c.when} · {c.stalls} stalls
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: AT.serif, fontSize: 18, color: AT.ink, fontStyle: 'italic' }}>${c.amount.toFixed(2)}</div>
                <div style={{ fontFamily: AT.mono, fontSize: 10, color: AT.muted, marginTop: 2 }}>{c.kWh} kWh</div>
              </div>
            </div>
          ))}
        </div>

        {/* Gas */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <div style={{ fontFamily: AT.mono, fontSize: 10, letterSpacing: 1.4, color: AT.muted, textTransform: 'uppercase' }}>
            Gas · {gas.length}
          </div>
          <button onClick={onAddGas} style={chipBtn}>+ Add fill-up</button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {gas.map(c => (
            <div key={c.id} style={fuelCard}>
              <div style={{ ...fuelIcon, background: AT.green }}>
                <Icon name="gas" size={18} stroke="#fff" />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: AT.serif, fontSize: 17, color: AT.ink, fontStyle: 'italic', lineHeight: 1.1 }}>{c.name}</div>
                <div style={{ fontFamily: AT.mono, fontSize: 10, color: AT.muted, letterSpacing: 0.4, marginTop: 3 }}>
                  {c.when} · ${c.ppg}/gal
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: AT.serif, fontSize: 18, color: AT.ink, fontStyle: 'italic' }}>${c.amount.toFixed(2)}</div>
                <div style={{ fontFamily: AT.mono, fontSize: 10, color: AT.muted, marginTop: 2 }}>{c.gal} gal</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Screen>
  )
}
