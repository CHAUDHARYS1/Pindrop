import { useState } from 'react'
import { AT } from '../../tokens.js'
import { SUPERCHARGERS } from '../../data.js'
import { Screen } from '../common/Screen.jsx'
import { Field, Input } from '../common/Fields.jsx'
import Icon from '../Icon.jsx'

export function AddCharging({ onBack, onSave, trip }) {
  const [picked, setPicked] = useState(null)
  const [kWh, setKWh] = useState('38')
  const [amount, setAmount] = useState('12.16')
  const [duration, setDuration] = useState('22')
  const [day, setDay] = useState('Tue · 11:42a')
  const [search, setSearch] = useState('')

  const list = SUPERCHARGERS.filter(s =>
    !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.addr.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <Screen
      eyebrow={trip ? `Trip · ${trip.title}` : 'Charging'}
      title="Log a charge"
      onBack={onBack}
      onAction={() => onSave({ kind: 'charge', station: picked, kWh, amount, day, duration })}
      actionLabel="Save"
    >
      <div style={{ padding: '14px 18px 100px' }}>
        {/* Station picker */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <div style={{ fontFamily: AT.mono, fontSize: 9.5, letterSpacing: 1.4, color: AT.muted, textTransform: 'uppercase' }}>
              Supercharger
            </div>
            <div style={{ fontFamily: AT.mono, fontSize: 10, color: AT.muted }}>{list.length} nearby</div>
          </div>

          <div style={{
            display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', marginBottom: 10,
            background: '#fff', border: `1px solid ${AT.rule}`, borderRadius: 12,
          }}>
            <Icon name="search" size={14} stroke={AT.muted} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search station or address"
              style={{ flex: 1, border: 'none', outline: 'none', fontFamily: AT.sans, fontSize: 13, color: AT.ink, background: 'transparent' }} />
          </div>

          <div style={{ background: '#fff', border: `1px solid ${AT.rule}`, borderRadius: 14, overflow: 'hidden' }}>
            {list.map((s, i) => {
              const active = picked && picked.id === s.id
              return (
                <button key={s.id} onClick={() => setPicked(s)} style={{
                  display: 'flex', alignItems: 'center', gap: 12, width: '100%',
                  padding: '12px 14px', border: 'none', background: active ? `${AT.accent}10` : 'transparent',
                  borderTop: i === 0 ? 'none' : `1px solid ${AT.rule}`,
                  cursor: 'pointer', textAlign: 'left',
                }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                    background: active ? AT.accent : '#1c1917',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
                      <path d="M9 1L1 11h6l-1 8 8-10H8l1-8z" fill="#fff" />
                    </svg>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: AT.serif, fontSize: 17, color: AT.ink, fontStyle: 'italic', lineHeight: 1.15 }}>{s.name}</div>
                    <div style={{ fontFamily: AT.sans, fontSize: 12, color: AT.muted, marginTop: 2 }}>{s.addr}</div>
                    <div style={{ fontFamily: AT.mono, fontSize: 10, color: AT.muted, letterSpacing: 0.4, marginTop: 4, display: 'flex', gap: 8 }}>
                      <span>{s.stalls} stalls</span><span>·</span><span>{s.kw}kW</span><span>·</span><span>{s.miles}mi away</span>
                    </div>
                  </div>
                  {active && (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={AT.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        <Field label="When">
          <Input value={day} onChange={setDay} placeholder="Tue · 11:42a" />
        </Field>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <Field label="Energy">
            <Input value={kWh} onChange={setKWh} suffix="kWh" type="number" />
          </Field>
          <Field label="Cost">
            <Input value={amount} onChange={setAmount} prefix="$" type="number" />
          </Field>
        </div>

        <Field label="Time at stall" hint="minutes">
          <Input value={duration} onChange={setDuration} suffix="min" type="number" />
        </Field>

        {/* Live calc */}
        <div style={{
          marginTop: 8, padding: 14, borderRadius: 14,
          background: '#1c1917', color: '#faf6ef',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div>
            <div style={{ fontFamily: AT.mono, fontSize: 9.5, letterSpacing: 1.4, color: 'rgba(250,246,239,0.55)', textTransform: 'uppercase' }}>$/kWh</div>
            <div style={{ fontFamily: AT.serif, fontSize: 28, fontStyle: 'italic', marginTop: 2 }}>
              ${(parseFloat(amount || 0) / Math.max(parseFloat(kWh || 1), 0.01)).toFixed(3)}
            </div>
          </div>
          <div style={{ width: 1, height: 36, background: 'rgba(250,246,239,0.15)' }} />
          <div>
            <div style={{ fontFamily: AT.mono, fontSize: 9.5, letterSpacing: 1.4, color: 'rgba(250,246,239,0.55)', textTransform: 'uppercase' }}>Est. range</div>
            <div style={{ fontFamily: AT.serif, fontSize: 28, fontStyle: 'italic', marginTop: 2 }}>
              {Math.round(parseFloat(kWh || 0) * 3.6)} mi
            </div>
          </div>
        </div>
      </div>
    </Screen>
  )
}
