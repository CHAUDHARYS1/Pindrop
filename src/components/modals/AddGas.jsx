import { useState } from 'react'
import { AT } from '../../tokens.js'
import { Screen } from '../common/Screen.jsx'
import { Field, Input } from '../common/Fields.jsx'

export function AddGas({ onBack, onSave, trip }) {
  const [name, setName] = useState("Buc-ee's · Athens, TN")
  const [gal, setGal] = useState('11.4')
  const [ppg, setPpg] = useState('3.38')
  const [day, setDay] = useState('Sat · 1:30p')
  const [odometer, setOdometer] = useState('')

  const total = parseFloat(gal || 0) * parseFloat(ppg || 0)

  return (
    <Screen
      eyebrow={trip ? `Trip · ${trip.title}` : 'Fuel'}
      title="Log a fill-up"
      onBack={onBack}
      onAction={() => onSave({ kind: 'gas', name, gal, ppg, day, amount: total.toFixed(2) })}
      actionLabel="Save"
    >
      <div style={{ padding: '18px 18px 100px' }}>
        <Field label="Station" required>
          <Input value={name} onChange={setName} placeholder="Shell · Macon, GA" />
        </Field>
        <Field label="When">
          <Input value={day} onChange={setDay} placeholder="Sat · 1:30p" />
        </Field>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <Field label="Gallons">
            <Input value={gal} onChange={setGal} suffix="gal" type="number" />
          </Field>
          <Field label="Per gallon">
            <Input value={ppg} onChange={setPpg} prefix="$" type="number" />
          </Field>
        </div>

        <Field label="Odometer" hint="optional · for MPG">
          <Input value={odometer} onChange={setOdometer} suffix="mi" type="number" placeholder="42 318" />
        </Field>

        <div style={{
          marginTop: 8, padding: 16, borderRadius: 14,
          background: '#1c1917', color: '#faf6ef',
          display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
        }}>
          <div>
            <div style={{ fontFamily: AT.mono, fontSize: 9.5, letterSpacing: 1.4, color: 'rgba(250,246,239,0.55)', textTransform: 'uppercase' }}>Total</div>
            <div style={{ fontFamily: AT.serif, fontSize: 36, fontStyle: 'italic', marginTop: 2, lineHeight: 1 }}>
              ${total.toFixed(2)}
            </div>
          </div>
          <div style={{ fontFamily: AT.mono, fontSize: 11, color: 'rgba(250,246,239,0.6)', textAlign: 'right' }}>
            {gal} gal × ${ppg}
          </div>
        </div>
      </div>
    </Screen>
  )
}
