import { useState } from 'react'
import { AT } from '../../tokens.js'
import { Screen } from '../common/Screen.jsx'
import { Field, Input, Segment, chipBtn } from '../common/Fields.jsx'
import Icon from '../Icon.jsx'

function ProfileSection({ title, subtitle, extra, children }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8, paddingLeft: 4 }}>
        <div>
          <div style={{ fontFamily: AT.mono, fontSize: 9.5, letterSpacing: 1.4, color: AT.muted, textTransform: 'uppercase' }}>{title}</div>
          {subtitle && <div style={{ fontFamily: AT.sans, fontSize: 11.5, color: AT.muted, marginTop: 3, lineHeight: 1.35 }}>{subtitle}</div>}
        </div>
        {extra}
      </div>
      <div style={{ background: '#fff', borderRadius: 14, border: `1px solid ${AT.rule}`, overflow: 'hidden' }}>
        {children}
      </div>
    </div>
  )
}

function LinkRow({ label, last, danger, note }) {
  return (
    <button style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%',
      padding: '14px 16px', border: 'none', background: 'transparent', cursor: 'pointer',
      fontFamily: AT.sans, fontSize: 14, color: danger ? '#b1502d' : AT.ink, fontWeight: 500,
      borderTop: last ? `1px solid ${AT.rule}` : 'none', textAlign: 'left',
    }}>
      <span>{label}{note && <span style={{ color: AT.muted, marginLeft: 6 }}>· {note}</span>}</span>
      <Icon name="chevron-right" size={16} stroke={danger ? '#b1502d' : AT.muted} strokeWidth={2} />
    </button>
  )
}

export function Profile({ onBack }) {
  const [me, setMe] = useState({
    firstName: 'Shital', lastName: 'Chaudhary', handle: 'pindrop',
    email: 'shitalchau10@gmail.com', phone: '',
    addr1: '', addr2: '', city: '', state: '', zip: '',
    emergencyName: 'Kathleen Chaudhary', emergencyPhone: '', emergencyRel: 'Spouse',
    bloodType: 'O+', allergies: '',
    units: 'mi', currency: 'USD',
  })

  const [vehicles] = useState([
    { id: 'v1', label: 'Daily', year: 2024, make: 'Tesla', model: 'Model Y LR',
      type: 'ev', capacity: 75, efficiency: '3.6 mi/kWh', plate: 'KAT-2026', primary: true },
  ])

  const upd = (k, v) => setMe(m => ({ ...m, [k]: v }))
  const initials = (me.firstName[0] || '') + (me.lastName[0] || '')

  return (
    <Screen eyebrow="Profile" title="About you" onBack={onBack} onAction={onBack} actionLabel="Done">
      <div style={{ padding: '14px 18px 120px' }}>

        {/* Identity hero */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 16, padding: '18px 18px',
          background: '#1c1917', color: '#faf6ef', borderRadius: 14, marginBottom: 18,
        }}>
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <div style={{
              width: 72, height: 72, borderRadius: 36,
              background: `${AT.accent}30`, color: AT.accent,
              border: `1.5px solid ${AT.accent}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: AT.serif, fontSize: 30, fontStyle: 'italic',
            }}>{(initials || '✦').toUpperCase()}</div>
            <button aria-label="Change photo" style={{
              position: 'absolute', bottom: -2, right: -2, width: 28, height: 28, borderRadius: 14,
              background: AT.accent, border: '2px solid #1c1917', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0,
            }}>
              <Icon name="camera" size={14} stroke="#fff" strokeWidth={2} />
            </button>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: AT.mono, fontSize: 9.5, letterSpacing: 1.4, color: 'rgba(250,246,239,0.55)', textTransform: 'uppercase' }}>Signed in as</div>
            <div style={{ fontFamily: AT.serif, fontSize: 22, fontStyle: 'italic', lineHeight: 1.1, marginTop: 2 }}>
              {me.firstName} {me.lastName || '—'}
            </div>
            <div style={{ fontFamily: AT.mono, fontSize: 11, color: 'rgba(250,246,239,0.7)', marginTop: 3 }}>@{me.handle}</div>
          </div>
        </div>

        <ProfileSection title="You">
          <div style={{ padding: '14px 14px 4px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <Field label="First name" required><Input value={me.firstName} onChange={v => upd('firstName', v)} /></Field>
              <Field label="Last name"><Input value={me.lastName} onChange={v => upd('lastName', v)} /></Field>
            </div>
            <Field label="Handle" hint="Shows on shared trips">
              <Input value={me.handle} onChange={v => upd('handle', v)} prefix="@" />
            </Field>
          </div>
        </ProfileSection>

        <ProfileSection title="Contact">
          <div style={{ padding: '14px 14px 4px' }}>
            <Field label="Email" required><Input value={me.email} onChange={v => upd('email', v)} type="email" /></Field>
            <Field label="Phone"><Input value={me.phone} onChange={v => upd('phone', v)} type="tel" /></Field>
          </div>
        </ProfileSection>

        <ProfileSection title="Home" subtitle="Used to calculate distance from home on each trip.">
          <div style={{ padding: '14px 14px 4px' }}>
            <Field label="Street"><Input value={me.addr1} onChange={v => upd('addr1', v)} placeholder="100 Lookout Way" /></Field>
            <Field label="Apt / unit" hint="optional"><Input value={me.addr2} onChange={v => upd('addr2', v)} placeholder="—" /></Field>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 10 }}>
              <Field label="City"><Input value={me.city} onChange={v => upd('city', v)} /></Field>
              <Field label="State"><Input value={me.state} onChange={v => upd('state', v)} /></Field>
              <Field label="ZIP"><Input value={me.zip} onChange={v => upd('zip', v)} /></Field>
            </div>
          </div>
        </ProfileSection>

        <ProfileSection title="Emergency contact" subtitle="Visible to anyone you share a live trip with.">
          <div style={{ padding: '14px 14px 4px' }}>
            <Field label="Name"><Input value={me.emergencyName} onChange={v => upd('emergencyName', v)} /></Field>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <Field label="Phone"><Input value={me.emergencyPhone} onChange={v => upd('emergencyPhone', v)} type="tel" /></Field>
              <Field label="Relationship"><Input value={me.emergencyRel} onChange={v => upd('emergencyRel', v)} /></Field>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 10 }}>
              <Field label="Blood type" hint="optional"><Input value={me.bloodType} onChange={v => upd('bloodType', v)} /></Field>
              <Field label="Allergies" hint="optional"><Input value={me.allergies} onChange={v => upd('allergies', v)} placeholder="None" /></Field>
            </div>
          </div>
        </ProfileSection>

        <ProfileSection title="Vehicles" subtitle="Used to estimate cost-per-mile, charge times, and range."
          extra={<button style={{ ...chipBtn, padding: '5px 10px' }}>+ Vehicle</button>}
        >
          <div style={{ padding: '6px 0' }}>
            {vehicles.map((v, i) => (
              <div key={v.id} style={{
                padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12,
                borderTop: i === 0 ? 'none' : `1px solid ${AT.rule}`,
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                  background: v.type === 'ev' ? '#1c1917' : AT.green,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {v.type === 'ev' ? (
                    <svg width="14" height="18" viewBox="0 0 16 20"><path d="M9 1L1 11h6l-1 8 8-10H8l1-8z" fill="#fff" /></svg>
                  ) : <Icon name="car" size={20} stroke="#fff" />}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
                    <div style={{ fontFamily: AT.serif, fontSize: 17, color: AT.ink, fontStyle: 'italic', lineHeight: 1.1 }}>
                      {v.year} {v.make} {v.model}
                    </div>
                    {v.primary && (
                      <div style={{
                        fontFamily: AT.mono, fontSize: 8.5, letterSpacing: 0.8, color: AT.accent,
                        background: `${AT.accent}15`, padding: '2px 6px', borderRadius: 4,
                        textTransform: 'uppercase', fontWeight: 600,
                      }}>Primary</div>
                    )}
                  </div>
                  <div style={{ fontFamily: AT.mono, fontSize: 10, color: AT.muted, marginTop: 3, letterSpacing: 0.4 }}>
                    {v.label} · {v.capacity} kWh · {v.efficiency} · {v.plate}
                  </div>
                </div>
                <button style={chipBtn}>Edit</button>
              </div>
            ))}
          </div>
        </ProfileSection>

        <ProfileSection title="Preferences">
          <div style={{ padding: '14px 14px 4px' }}>
            <Field label="Distance units">
              <Segment value={me.units} onChange={v => upd('units', v)} options={[
                { value: 'mi', label: 'Miles' }, { value: 'km', label: 'Kilometers' },
              ]} />
            </Field>
            <Field label="Currency">
              <Segment value={me.currency} onChange={v => upd('currency', v)} options={[
                { value: 'USD', label: '$ USD' }, { value: 'EUR', label: '€ EUR' },
                { value: 'GBP', label: '£ GBP' }, { value: 'CAD', label: '$ CAD' },
              ]} />
            </Field>
          </div>
        </ProfileSection>

        <ProfileSection title="Account">
          <LinkRow label="Change password" />
          <LinkRow label="Connected accounts" note="none" last />
          <LinkRow label="Sign out" last danger />
        </ProfileSection>
      </div>
    </Screen>
  )
}
