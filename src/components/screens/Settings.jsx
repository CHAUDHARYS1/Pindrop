import { useState } from 'react'
import { AT } from '../../tokens.js'
import { TRIPS } from '../../data.js'
import { Screen } from '../common/Screen.jsx'
import { Input, Segment, Toggle, chipBtn } from '../common/Fields.jsx'
import Icon from '../Icon.jsx'

function Section({ title, tone, children }) {
  const danger = tone === 'danger'
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{
        fontFamily: AT.mono, fontSize: 9.5, letterSpacing: 1.4,
        color: danger ? '#b1502d' : AT.muted, textTransform: 'uppercase',
        marginBottom: 8, paddingLeft: 4,
      }}>{title}</div>
      <div style={{
        background: '#fff', borderRadius: 14,
        border: `1px solid ${danger ? '#e8c1b1' : AT.rule}`,
        overflow: 'hidden',
      }}>{children}</div>
    </div>
  )
}

function ActionRow({ icon, hue, title, sub, cta }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
      borderBottom: `1px solid ${AT.rule}`,
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: 10, flexShrink: 0,
        background: `oklch(0.94 0.04 ${hue})`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon name={icon} size={18} stroke={`oklch(0.45 0.12 ${hue})`} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: AT.sans, fontSize: 14, color: AT.ink, fontWeight: 600 }}>{title}</div>
        <div style={{ fontFamily: AT.sans, fontSize: 11.5, color: AT.muted, marginTop: 2, lineHeight: 1.4 }}>{sub}</div>
      </div>
      <button style={{
        padding: '8px 14px', borderRadius: 10, border: `1px solid ${AT.rule}`,
        background: AT.surface, color: AT.ink, fontFamily: AT.sans, fontSize: 12.5, fontWeight: 600,
        cursor: 'pointer', flexShrink: 0,
      }}>{cta}</button>
    </div>
  )
}

function ToggleRow({ title, sub, value, onChange }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '14px 14px',
      borderBottom: `1px solid ${AT.rule}`,
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: AT.sans, fontSize: 14, color: AT.ink, fontWeight: 600 }}>{title}</div>
        <div style={{ fontFamily: AT.sans, fontSize: 11.5, color: AT.muted, marginTop: 2, lineHeight: 1.4 }}>{sub}</div>
      </div>
      <Toggle value={value} onChange={onChange} />
    </div>
  )
}

export function BackupBanner({ days, onBackup, onDismiss }) {
  return (
    <div style={{
      position: 'absolute', left: 12, right: 12, top: 110, zIndex: 9,
      background: 'rgba(28,25,23,0.92)', backdropFilter: 'blur(14px)',
      borderRadius: 14, padding: '12px 14px',
      display: 'flex', alignItems: 'center', gap: 12, color: '#faf6ef',
      border: '1px solid rgba(201,100,66,0.4)',
      boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
    }}>
      <div style={{
        width: 32, height: 32, borderRadius: 10, flexShrink: 0,
        background: `${AT.accent}30`, color: AT.accent,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        border: `1px solid ${AT.accent}55`,
      }}>
        <Icon name="sparkle" size={16} stroke={AT.accent} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: AT.sans, fontSize: 13, fontWeight: 600 }}>Backup overdue · {days} days</div>
        <div style={{ fontFamily: AT.sans, fontSize: 11.5, color: 'rgba(250,246,239,0.7)', marginTop: 1 }}>
          You've added 3 stops since the last save.
        </div>
      </div>
      <button onClick={onBackup} style={{
        padding: '7px 12px', borderRadius: 8, border: 'none',
        background: AT.accent, color: '#fff', fontFamily: AT.sans, fontSize: 12, fontWeight: 600, cursor: 'pointer',
      }}>Back up</button>
      <button onClick={onDismiss} aria-label="Dismiss" style={{
        width: 28, height: 28, borderRadius: 6, border: 'none', background: 'transparent', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Icon name="close" size={14} stroke="rgba(250,246,239,0.6)" />
      </button>
    </div>
  )
}

function ResetDialog({ onCancel, onConfirm }) {
  const [text, setText] = useState('')
  const ok = text.trim().toUpperCase() === 'DELETE'
  return (
    <div onClick={onCancel} style={{
      position: 'absolute', inset: 0, zIndex: 60,
      background: 'rgba(28,25,23,0.6)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        background: AT.surface, borderRadius: 18, padding: 22, width: '100%', maxWidth: 340,
        border: `1px solid ${AT.rule}`, boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
      }}>
        <div style={{
          width: 44, height: 44, borderRadius: 22, background: '#fce4d8',
          display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14,
        }}>
          <Icon name="close" size={22} stroke="#b1502d" strokeWidth={2.2} />
        </div>
        <div style={{ fontFamily: AT.serif, fontSize: 24, color: AT.ink, fontStyle: 'italic', lineHeight: 1.15 }}>
          Delete every trip?
        </div>
        <div style={{ fontFamily: AT.sans, fontSize: 13, color: AT.ink2, lineHeight: 1.5, marginTop: 8 }}>
          This permanently removes <strong>{TRIPS.length} trips</strong>, their stops, photos, and fuel entries from this device. Your backup files are not touched.
        </div>
        <div style={{ marginTop: 16 }}>
          <div style={{ fontFamily: AT.mono, fontSize: 9.5, letterSpacing: 1.2, color: AT.muted, textTransform: 'uppercase', marginBottom: 6 }}>
            Type DELETE to confirm
          </div>
          <Input value={text} onChange={setText} placeholder="DELETE" />
        </div>
        <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
          <button onClick={onCancel} style={{
            flex: 1, padding: '12px 0', borderRadius: 12, border: `1px solid ${AT.rule}`,
            background: '#fff', color: AT.ink, fontFamily: AT.sans, fontSize: 14, fontWeight: 600, cursor: 'pointer',
          }}>Keep them</button>
          <button onClick={ok ? onConfirm : undefined} disabled={!ok} style={{
            flex: 1, padding: '12px 0', borderRadius: 12, border: 'none',
            background: ok ? '#b1502d' : '#d6c2b3', color: '#fff',
            fontFamily: AT.sans, fontSize: 14, fontWeight: 600,
            cursor: ok ? 'pointer' : 'not-allowed',
          }}>Delete all</button>
        </div>
      </div>
    </div>
  )
}

function ProfileCard({ onOpen }) {
  return (
    <button onClick={onOpen} style={{
      display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', width: '100%',
      background: '#fff', border: `1px solid ${AT.rule}`, borderRadius: 14,
      cursor: 'pointer', textAlign: 'left', marginBottom: 18,
    }}>
      <div style={{
        width: 48, height: 48, borderRadius: 24, flexShrink: 0,
        background: `${AT.accent}20`, color: AT.accent,
        border: `1.5px solid ${AT.accent}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: AT.serif, fontSize: 19, fontStyle: 'italic',
      }}>Y</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: AT.serif, fontSize: 19, color: AT.ink, fontStyle: 'italic', lineHeight: 1.1 }}>Your profile</div>
        <div style={{ fontFamily: AT.sans, fontSize: 12, color: AT.muted, marginTop: 2 }}>Name, contact, home, vehicles</div>
      </div>
      <Icon name="chevron-right" size={18} stroke={AT.muted} strokeWidth={2} />
    </button>
  )
}

export function Settings({ onBack, onOpenProfile }) {
  const [autoExport, setAutoExport] = useState(true)
  const [reminder, setReminder] = useState(true)
  const [reminderDays, setReminderDays] = useState('7')
  const [showReset, setShowReset] = useState(false)
  const [email, setEmail] = useState('')

  const trips = TRIPS
  const stops = trips.reduce((s, t) => s + (t.stops?.length || 0), 0)
  const photos = trips.reduce((s, t) => s + (t.photos?.length || 0), 0)
  const fuelEntries = trips.reduce((s, t) => s + (t.fuel?.length || 0), 0)

  const history = [
    { when: 'Today · 9:14 AM',  kind: 'Auto',   size: '12.4 KB', label: 'After Chattanooga · Sat charge' },
    { when: 'May 9 · 8:02 PM',  kind: 'Auto',   size: '12.1 KB', label: 'After photo upload'             },
    { when: 'May 5 · 11:30 AM', kind: 'Manual', size: '11.8 KB', label: 'Manual export · to iCloud'      },
    { when: 'May 4 · 7:45 AM',  kind: 'Auto',   size: '11.6 KB', label: 'Trip created · Chattanooga'     },
  ]
  const lastBackup = history[0]

  return (
    <Screen eyebrow="Settings" title="Your data" onBack={onBack}>
      <div style={{ padding: '14px 18px 120px' }}>
        {onOpenProfile && <ProfileCard onOpen={onOpenProfile} />}

        {/* Storage status */}
        <div style={{
          padding: 16, borderRadius: 14, background: '#1c1917', color: '#faf6ef',
          marginBottom: 18, position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ fontFamily: AT.mono, fontSize: 9.5, letterSpacing: 1.4, color: 'rgba(250,246,239,0.55)', textTransform: 'uppercase' }}>
            Stored on this device
          </div>
          <div style={{ fontFamily: AT.serif, fontSize: 26, fontStyle: 'italic', lineHeight: 1.1, marginTop: 4 }}>
            Local only · 12.4 KB
          </div>
          <div style={{ display: 'flex', gap: 16, marginTop: 12, fontFamily: AT.sans, fontSize: 12, color: 'rgba(250,246,239,0.8)' }}>
            <span>{trips.length} trips</span><span>·</span>
            <span>{stops} stops</span><span>·</span>
            <span>{photos} photos</span><span>·</span>
            <span>{fuelEntries} fuel</span>
          </div>
          <div style={{
            marginTop: 14, padding: '10px 12px', borderRadius: 10,
            background: 'rgba(201,100,66,0.18)', border: '1px solid rgba(201,100,66,0.35)',
            fontFamily: AT.sans, fontSize: 12.5, lineHeight: 1.45, color: '#fce4d8',
          }}>
            <strong style={{ color: '#fff', fontWeight: 600 }}>Heads up.</strong> This app stores everything on your device. If you clear browser data or switch devices, you'll lose your trips. Use the backup options below until cloud sync ships.
          </div>
        </div>

        {/* Last backup */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', marginBottom: 18,
          background: '#fff', border: `1px solid ${AT.rule}`, borderRadius: 12,
        }}>
          <div style={{ width: 10, height: 10, borderRadius: 5, background: AT.green, flexShrink: 0, boxShadow: `0 0 0 4px ${AT.green}25` }} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: AT.sans, fontSize: 13, color: AT.ink, fontWeight: 600 }}>Last backup</div>
            <div style={{ fontFamily: AT.mono, fontSize: 11, color: AT.muted, marginTop: 2 }}>
              {lastBackup.when} · {lastBackup.kind} · {lastBackup.size}
            </div>
          </div>
          <button style={chipBtn}>View all</button>
        </div>

        <Section title="Backup">
          <ActionRow icon="route"   hue={28}  title="Export backup file"  sub="Saves a .json with every trip, stop, photo URL, person, and fuel entry." cta="Export" />
          <ActionRow icon="sparkle" hue={200} title="Save to iCloud Drive" sub="Drops a backup in iCloud › Roadtrip." cta="Save" />
          <div style={{ height: 1, background: AT.rule, margin: '6px 0' }} />
          <ToggleRow title="Auto-export after every save"   sub="A backup file is written each time you add a trip, stop, charge, or fill-up." value={autoExport} onChange={setAutoExport} />
          <ToggleRow title={`Remind me every ${reminderDays} days`} sub="If you haven't backed up in a while, you'll see a banner on the map." value={reminder} onChange={setReminder} />
          {reminder && (
            <div style={{ padding: '4px 14px 12px' }}>
              <Segment value={reminderDays} onChange={setReminderDays} options={[
                { value: '3', label: '3d' }, { value: '7', label: '7d' },
                { value: '14', label: '2w' }, { value: '30', label: '30d' },
              ]} />
            </div>
          )}
        </Section>

        <Section title="Restore">
          <ActionRow icon="pin"    hue={60}  title="Import from file"    sub="Pick a .json backup. Existing trips stay; duplicates are merged by ID." cta="Choose" />
          <ActionRow icon="people" hue={130} title="Restore from iCloud" sub="We'll show you backups newest-first and you pick one." cta="Browse" />
        </Section>

        <Section title="Recent backups">
          <div style={{ padding: '4px 0' }}>
            {history.map((b, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px',
                borderTop: i === 0 ? 'none' : `1px solid ${AT.rule}`,
              }}>
                <div style={{
                  fontFamily: AT.mono, fontSize: 8.5, letterSpacing: 0.8,
                  color: b.kind === 'Manual' ? AT.accent : AT.muted,
                  padding: '3px 7px', borderRadius: 4,
                  background: b.kind === 'Manual' ? `${AT.accent}15` : AT.surface2,
                  textTransform: 'uppercase', flexShrink: 0,
                }}>{b.kind}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: AT.sans, fontSize: 13, color: AT.ink, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{b.label}</div>
                  <div style={{ fontFamily: AT.mono, fontSize: 10, color: AT.muted, marginTop: 2 }}>{b.when} · {b.size}</div>
                </div>
                <button style={{ ...chipBtn, padding: '4px 8px', fontSize: 11 }}>Restore</button>
              </div>
            ))}
          </div>
        </Section>

        {/* Cloud sync — coming soon */}
        <div style={{
          padding: 16, borderRadius: 14, marginBottom: 18,
          background: `${AT.accent}10`, border: `1px dashed ${AT.accent}66`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <Icon name="sparkle" size={16} stroke={AT.accent} />
            <div style={{ fontFamily: AT.mono, fontSize: 10, letterSpacing: 1.4, color: AT.accent2, textTransform: 'uppercase', fontWeight: 600 }}>
              Coming · cloud sync
            </div>
          </div>
          <div style={{ fontFamily: AT.serif, fontSize: 19, color: AT.ink, fontStyle: 'italic', lineHeight: 1.25, marginBottom: 8 }}>
            Trips that follow you between phones — and stay safe if one breaks.
          </div>
          <div style={{ fontFamily: AT.sans, fontSize: 12.5, color: AT.ink2, lineHeight: 1.5, marginBottom: 12 }}>
            Sign in with an account, share trips with Kathleen, restore on any device.
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Input value={email} onChange={setEmail} placeholder="you@email.com" type="email" />
            <button style={{
              padding: '12px 16px', borderRadius: 12, border: 'none',
              background: AT.accent, color: '#fff', fontFamily: AT.sans,
              fontSize: 13, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap',
            }}>Notify me</button>
          </div>
        </div>

        <Section title="Danger zone" tone="danger">
          <button onClick={() => setShowReset(true)} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%',
            padding: '14px 16px', border: 'none', background: 'transparent', cursor: 'pointer', textAlign: 'left',
          }}>
            <div>
              <div style={{ fontFamily: AT.sans, fontSize: 14, color: '#b1502d', fontWeight: 600 }}>Reset all data</div>
              <div style={{ fontFamily: AT.sans, fontSize: 12, color: AT.muted, marginTop: 2 }}>
                Deletes every trip on this device. Doesn't touch your backup files.
              </div>
            </div>
            <Icon name="chevron-right" size={18} stroke="#b1502d" strokeWidth={2} />
          </button>
        </Section>

        <div style={{ marginTop: 8, fontFamily: AT.mono, fontSize: 10, color: AT.muted, letterSpacing: 0.5, textAlign: 'center' }}>
          v0.1 · Pindrop · Local build
        </div>
      </div>
      {showReset && <ResetDialog onCancel={() => setShowReset(false)} onConfirm={() => setShowReset(false)} />}
    </Screen>
  )
}
