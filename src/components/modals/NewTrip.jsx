import { useState } from 'react'
import { AT } from '../../tokens.js'
import { Screen } from '../common/Screen.jsx'
import { Field, Input, Textarea, Segment } from '../common/Fields.jsx'

const COLORS = ['#c96442', '#7a8c5c', '#b08a4a', '#4a6e7e', '#9d6a8b', '#3f5d4a']

export function NewTrip({ onBack, onSave }) {
  const [name, setName] = useState('Charleston')
  const [state, setState] = useState('South Carolina')
  const [start, setStart] = useState('2026-06-12')
  const [end, setEnd] = useState('2026-06-16')
  const [color, setColor] = useState('#c96442')
  const [vehicle, setVehicle] = useState('ev')
  const [notes, setNotes] = useState('')

  return (
    <Screen
      eyebrow="New trip"
      title="Where to?"
      onBack={onBack}
      onAction={() => onSave({ name, state, start, end, color })}
      actionLabel="Create"
    >
      <div style={{ padding: '18px 18px 100px' }}>
        <Field label="Trip name" required>
          <Input value={name} onChange={setName} placeholder="e.g. PCH June" />
        </Field>
        <Field label="State / region">
          <Input value={state} onChange={setState} placeholder="South Carolina" />
        </Field>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <Field label="Start" required>
            <Input value={start} onChange={setStart} type="date" />
          </Field>
          <Field label="End" required>
            <Input value={end} onChange={setEnd} type="date" />
          </Field>
        </div>

        <Field label="Vehicle">
          <Segment value={vehicle} onChange={setVehicle} options={[
            { value: 'ev', label: 'EV' },
            { value: 'hybrid', label: 'Hybrid' },
            { value: 'gas', label: 'Gas' },
            { value: 'rental', label: 'Rental' },
          ]} />
        </Field>

        <Field label="Pin color" hint="Shows on the map">
          <div style={{ display: 'flex', gap: 10 }}>
            {COLORS.map(c => (
              <button key={c} onClick={() => setColor(c)} aria-label={c} style={{
                width: 32, height: 32, borderRadius: 16,
                border: c === color ? `2.5px solid ${AT.ink}` : `1px solid ${AT.rule}`,
                background: c, cursor: 'pointer', padding: 0,
                boxShadow: c === color ? `0 0 0 3px ${c}33` : 'none',
              }} />
            ))}
          </div>
        </Field>

        <Field label="Notes" hint="optional">
          <Textarea value={notes} onChange={setNotes} placeholder="What are you looking forward to?" rows={4} />
        </Field>

        <div style={{
          marginTop: 24, padding: 14, borderRadius: 14,
          background: `${AT.accent}10`, border: `1px dashed ${AT.accent}55`,
        }}>
          <div style={{ fontFamily: AT.mono, fontSize: 10, color: AT.accent2, letterSpacing: 1.2, textTransform: 'uppercase' }}>Next</div>
          <div style={{ fontFamily: AT.serif, fontSize: 16, fontStyle: 'italic', color: AT.ink, marginTop: 4, lineHeight: 1.4 }}>
            After creating, you can add stops, drag on the map to set the pin, and invite travel companions.
          </div>
        </div>
      </div>
    </Screen>
  )
}
