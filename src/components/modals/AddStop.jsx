import { useState } from 'react'
import { AT } from '../../tokens.js'
import { Screen } from '../common/Screen.jsx'
import { Field, Input, Textarea, Chips } from '../common/Fields.jsx'
import Icon from '../Icon.jsx'
import { AddCharging } from './AddCharging.jsx'
import { AddGas } from './AddGas.jsx'

const kinds = [
  { value: 'stay',     label: 'Stay',     icon: 'bed'     },
  { value: 'eat',      label: 'Eat',      icon: 'fork'    },
  { value: 'activity', label: 'Activity', icon: 'ticket'  },
  { value: 'charge',   label: 'Charging', icon: 'sparkle' },
  { value: 'gas',      label: 'Gas',      icon: 'gas'     },
  { value: 'photo',    label: 'Photo',    icon: 'camera'  },
]

export function AddStop({ onBack, onSave, trip }) {
  const [kind, setKind] = useState('stay')
  const [name, setName] = useState('')
  const [day, setDay] = useState('Tue')
  const [amount, setAmount] = useState('')
  const [notes, setNotes] = useState('')

  if (kind === 'charge') return <AddCharging onBack={() => setKind('stay')} onSave={onSave} trip={trip} />
  if (kind === 'gas')    return <AddGas      onBack={() => setKind('stay')} onSave={onSave} trip={trip} />

  const placeholder = { stay: 'The Edwin Hotel', eat: 'Bluegrass Grill', activity: 'Tennessee Aquarium' }[kind] ?? 'Place name'

  return (
    <Screen
      eyebrow={trip ? `Trip · ${trip.title}` : 'New stop'}
      title="Add a stop"
      onBack={onBack}
      onAction={() => onSave({ kind, name, day, amount, notes })}
      actionLabel="Save"
    >
      <div style={{ padding: '18px 18px 100px' }}>
        <Field label="Type">
          <Chips value={kind} onChange={setKind} options={kinds} />
        </Field>

        <Field label="Place" required>
          <Input value={name} onChange={setName} placeholder={placeholder} />
        </Field>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <Field label="Day">
            <Input value={day} onChange={setDay} placeholder="Tue" />
          </Field>
          <Field label="Amount" hint="USD">
            <Input value={amount} onChange={setAmount} prefix="$" placeholder="0.00" type="number" />
          </Field>
        </div>

        <Field label="Notes" hint="optional">
          <Textarea value={notes} onChange={setNotes} placeholder="Anything you want to remember." rows={3} />
        </Field>

        <div style={{ marginTop: 8, padding: 14, borderRadius: 14, background: '#fff', border: `1px solid ${AT.rule}` }}>
          <div style={{ fontFamily: AT.mono, fontSize: 10, color: AT.muted, letterSpacing: 1.2, textTransform: 'uppercase' }}>Photos</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 6, marginTop: 8 }}>
            {[0, 1, 2, 3].map(i => (
              <div key={i} style={{
                aspectRatio: '1/1', borderRadius: 8, border: `1.5px dashed ${AT.rule}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: AT.surface2,
              }}>
                <Icon name="plus" size={16} stroke={AT.muted} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Screen>
  )
}
