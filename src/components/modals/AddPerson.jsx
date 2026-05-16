import { useState } from 'react'
import { AT } from '../../tokens.js'
import { Screen } from '../common/Screen.jsx'
import { Field, Input, Segment, Toggle } from '../common/Fields.jsx'

const RECENT = ['Maya R.', 'Devin P.', 'Sara L.', 'Jamie K.']

export function AddPerson({ onBack, onSave, trip }) {
  const [name, setName] = useState('')
  const [role, setRole] = useState('companion')
  const [splitShare, setSplitShare] = useState(true)

  return (
    <Screen
      eyebrow={trip ? `Trip · ${trip.title}` : 'New person'}
      title="Add a companion"
      onBack={onBack}
      onAction={() => onSave({ name, role, splitShare })}
      actionLabel="Add"
    >
      <div style={{ padding: '18px 18px 100px' }}>
        <Field label="Name" required>
          <Input value={name} onChange={setName} placeholder="e.g. Kathleen Chaudhary" />
        </Field>

        <Field label="Role">
          <Segment value={role} onChange={setRole} options={[
            { value: 'copilot',   label: 'Co-pilot'  },
            { value: 'companion', label: 'Companion' },
            { value: 'host',      label: 'Host'      },
          ]} />
        </Field>

        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px',
          background: '#fff', border: `1px solid ${AT.rule}`, borderRadius: 12, marginBottom: 18,
        }}>
          <div>
            <div style={{ fontFamily: AT.sans, fontSize: 14, color: AT.ink, fontWeight: 600 }}>Split costs evenly</div>
            <div style={{ fontFamily: AT.sans, fontSize: 12, color: AT.muted, marginTop: 2 }}>
              Their share applies to every stop in this trip.
            </div>
          </div>
          <Toggle value={splitShare} onChange={setSplitShare} />
        </div>

        <div style={{ fontFamily: AT.mono, fontSize: 10, letterSpacing: 1.4, color: AT.muted, textTransform: 'uppercase', marginBottom: 8 }}>
          Recent
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {RECENT.map(p => (
            <button key={p} onClick={() => setName(p)} style={{
              padding: '10px 14px', borderRadius: 999, border: `1px solid ${AT.rule}`, background: '#fff',
              fontFamily: AT.serif, fontStyle: 'italic', fontSize: 14, color: AT.ink, cursor: 'pointer',
            }}>{p}</button>
          ))}
        </div>
      </div>
    </Screen>
  )
}
