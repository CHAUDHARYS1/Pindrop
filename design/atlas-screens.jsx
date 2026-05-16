// Atlas — additional screens
// Forms and list/detail screens that supplement the map home.
// Uses the same AT design tokens defined in atlas.jsx (re-declared locally
// because each Babel script has its own scope).

const ATX = {
  bg: '#1c1917', surface: '#faf6ef', surface2: '#efe8db',
  ink: '#1a1612', ink2: '#4a4239', muted: '#857a6b',
  rule: '#e2d8c4', accent: '#c96442', accent2: '#a04d2e',
  green: '#6d8351', blue: '#4a6e7e',
  serif: "'Instrument Serif', 'Iowan Old Style', Georgia, serif",
  sans:  "'Inter', -apple-system, system-ui, sans-serif",
  mono:  "'JetBrains Mono', ui-monospace, Menlo, monospace",
};

// ─── Common chrome ────────────────────────────────────────────
function ATXScreen({ title, eyebrow, onBack, onAction, actionLabel, children, footer }) {
  return (
    <div style={{
      width: 402, height: 874, position:'relative', background: ATX.surface,
      fontFamily: ATX.sans, display:'flex', flexDirection:'column', overflow:'hidden',
    }}>
      {/* Status bar inset handled by IOSDevice; we reserve 50px */}
      <div style={{
        position:'relative', padding:'56px 16px 14px', display:'flex', alignItems:'center',
        gap: 12, background: ATX.surface,
        borderBottom: `1px solid ${ATX.rule}`,
      }}>
        {onBack && (
          <button onClick={onBack} style={{
            width: 36, height: 36, borderRadius: 18, border:`1px solid ${ATX.rule}`,
            background: '#fff', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer',
          }}>
            <Icon name="close" size={14} stroke={ATX.ink2}/>
          </button>
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          {eyebrow && <div style={{
            fontFamily: ATX.mono, fontSize: 9.5, letterSpacing: 1.4, color: ATX.muted, textTransform: 'uppercase',
          }}>{eyebrow}</div>}
          <div style={{ fontFamily: ATX.serif, fontSize: 26, color: ATX.ink, fontStyle:'italic', lineHeight: 1.05, marginTop: 1 }}>
            {title}
          </div>
        </div>
        {actionLabel && (
          <button onClick={onAction} style={{
            padding:'8px 14px', borderRadius: 10, border:'none',
            background: ATX.accent, color:'#fff', fontFamily: ATX.sans, fontSize: 13, fontWeight: 600,
            cursor:'pointer', boxShadow: '0 1px 0 rgba(60,40,20,0.06), 0 6px 14px rgba(201,100,66,0.25)',
          }}>{actionLabel}</button>
        )}
      </div>
      <div style={{ flex: 1, overflowY: 'auto' }}>{children}</div>
      {footer}
    </div>
  );
}

function ATXField({ label, hint, children, required }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom: 6 }}>
        <div style={{ fontFamily: ATX.mono, fontSize: 9.5, letterSpacing: 1.4, color: ATX.muted, textTransform: 'uppercase' }}>
          {label}{required && <span style={{ color: ATX.accent, marginLeft: 4 }}>•</span>}
        </div>
        {hint && <div style={{ fontFamily: ATX.sans, fontSize: 11, color: ATX.muted }}>{hint}</div>}
      </div>
      {children}
    </div>
  );
}

function ATXInput({ value, onChange, placeholder, prefix, suffix, type = 'text' }) {
  return (
    <div style={{
      display:'flex', alignItems:'center', gap: 8,
      background:'#fff', border:`1px solid ${ATX.rule}`, borderRadius: 12, padding: '12px 14px',
    }}>
      {prefix && <span style={{ fontFamily: ATX.mono, fontSize: 13, color: ATX.muted }}>{prefix}</span>}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          flex: 1, border:'none', outline:'none', background:'transparent',
          fontFamily: ATX.sans, fontSize: 15, color: ATX.ink, minWidth: 0,
        }}
      />
      {suffix && <span style={{ fontFamily: ATX.mono, fontSize: 12, color: ATX.muted, letterSpacing: 0.5 }}>{suffix}</span>}
    </div>
  );
}

function ATXTextarea({ value, onChange, placeholder, rows = 3 }) {
  return (
    <textarea
      value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} rows={rows}
      style={{
        width:'100%', resize:'none', background:'#fff', border:`1px solid ${ATX.rule}`,
        borderRadius: 12, padding: '12px 14px', fontFamily: ATX.sans, fontSize: 14, color: ATX.ink,
        outline:'none', lineHeight: 1.45,
      }}
    />
  );
}

function ATXChips({ value, onChange, options }) {
  return (
    <div style={{ display:'flex', flexWrap:'wrap', gap: 8 }}>
      {options.map(o => {
        const active = value === o.value;
        return (
          <button key={o.value} onClick={() => onChange(o.value)} style={{
            padding:'9px 14px', borderRadius: 999,
            border: `1px solid ${active ? ATX.accent : ATX.rule}`,
            background: active ? `${ATX.accent}14` : '#fff',
            color: active ? ATX.accent2 : ATX.ink2,
            fontFamily: ATX.sans, fontSize: 13, fontWeight: active ? 600 : 500,
            cursor:'pointer', display:'flex', alignItems:'center', gap: 6,
          }}>
            {o.icon && <Icon name={o.icon} size={14} stroke={active ? ATX.accent2 : ATX.ink2}/>}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

function ATXSegment({ value, onChange, options }) {
  return (
    <div style={{ display:'flex', background: ATX.surface2, borderRadius: 12, padding: 4, gap: 4 }}>
      {options.map(o => {
        const active = value === o.value;
        return (
          <button key={o.value} onClick={() => onChange(o.value)} style={{
            flex: 1, padding:'9px 0', border:'none',
            background: active ? '#fff' : 'transparent',
            color: active ? ATX.ink : ATX.muted, fontFamily: ATX.sans, fontSize: 13,
            fontWeight: active ? 600 : 500, borderRadius: 9, cursor:'pointer',
            boxShadow: active ? '0 1px 2px rgba(60,40,20,0.08)' : 'none',
          }}>{o.label}</button>
        );
      })}
    </div>
  );
}

// ─── 1) New Trip form ─────────────────────────────────────────
function ATXNewTrip({ onBack, onSave }) {
  const [name, setName] = React.useState('Charleston');
  const [state, setState] = React.useState('South Carolina');
  const [start, setStart] = React.useState('2026-06-12');
  const [end, setEnd] = React.useState('2026-06-16');
  const [color, setColor] = React.useState('#c96442');
  const [vehicle, setVehicle] = React.useState('ev');
  const [notes, setNotes] = React.useState('');
  const colors = ['#c96442','#7a8c5c','#b08a4a','#4a6e7e','#9d6a8b','#3f5d4a'];
  return (
    <ATXScreen
      eyebrow="New trip"
      title="Where to?"
      onBack={onBack}
      onAction={() => onSave({ name, state, start, end, color })}
      actionLabel="Create"
    >
      <div style={{ padding: '18px 18px 100px' }}>
        <ATXField label="Trip name" required>
          <ATXInput value={name} onChange={setName} placeholder="e.g. PCH June"/>
        </ATXField>
        <ATXField label="State / region">
          <ATXInput value={state} onChange={setState} placeholder="South Carolina"/>
        </ATXField>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 10 }}>
          <ATXField label="Start" required>
            <ATXInput value={start} onChange={setStart} type="date"/>
          </ATXField>
          <ATXField label="End" required>
            <ATXInput value={end} onChange={setEnd} type="date"/>
          </ATXField>
        </div>

        <ATXField label="Vehicle">
          <ATXSegment value={vehicle} onChange={setVehicle} options={[
            { value:'ev', label:'EV' }, { value:'hybrid', label:'Hybrid' }, { value:'gas', label:'Gas' }, { value:'rental', label:'Rental' },
          ]}/>
        </ATXField>

        <ATXField label="Pin color" hint="Shows on the map">
          <div style={{ display:'flex', gap: 10 }}>
            {colors.map(c => (
              <button key={c} onClick={() => setColor(c)} aria-label={c} style={{
                width: 32, height: 32, borderRadius: 16, border: c === color ? `2.5px solid ${ATX.ink}` : `1px solid ${ATX.rule}`,
                background: c, cursor: 'pointer', padding: 0,
                boxShadow: c === color ? `0 0 0 3px ${c}33` : 'none',
              }}/>
            ))}
          </div>
        </ATXField>

        <ATXField label="Notes" hint="optional">
          <ATXTextarea value={notes} onChange={setNotes} placeholder="What are you looking forward to?" rows={4}/>
        </ATXField>

        <div style={{ marginTop: 24, padding: 14, borderRadius: 14, background: `${ATX.accent}10`, border: `1px dashed ${ATX.accent}55` }}>
          <div style={{ fontFamily: ATX.mono, fontSize: 10, color: ATX.accent2, letterSpacing: 1.2, textTransform:'uppercase' }}>Next</div>
          <div style={{ fontFamily: ATX.serif, fontSize: 16, fontStyle:'italic', color: ATX.ink, marginTop: 4, lineHeight: 1.4 }}>
            After creating, you can add stops, drag on the map to set the pin, and invite travel companions.
          </div>
        </div>
      </div>
    </ATXScreen>
  );
}

// ─── 2) Add Stop (any kind: stay, eat, charge, gas, activity) ─
function ATXAddStop({ onBack, onSave, trip }) {
  const [kind, setKind] = React.useState('stay');
  const [name, setName] = React.useState('');
  const [day, setDay] = React.useState('Tue');
  const [amount, setAmount] = React.useState('');
  const [notes, setNotes] = React.useState('');

  const kinds = [
    { value:'stay',     label:'Stay',     icon:'bed' },
    { value:'eat',      label:'Eat',      icon:'fork' },
    { value:'activity', label:'Activity', icon:'ticket' },
    { value:'charge',   label:'Charging', icon:'sparkle' },
    { value:'gas',      label:'Gas',      icon:'gas' },
    { value:'photo',    label:'Photo',    icon:'camera' },
  ];

  // If user picks charging, redirect them to the dedicated picker
  if (kind === 'charge') {
    return <ATXAddCharging onBack={() => setKind('stay')} onSave={onSave} trip={trip}/>;
  }
  if (kind === 'gas') {
    return <ATXAddGas onBack={() => setKind('stay')} onSave={onSave} trip={trip}/>;
  }

  return (
    <ATXScreen
      eyebrow={trip ? `Trip · ${trip.title}` : 'New stop'}
      title="Add a stop"
      onBack={onBack}
      onAction={() => onSave({ kind, name, day, amount, notes })}
      actionLabel="Save"
    >
      <div style={{ padding: '18px 18px 100px' }}>
        <ATXField label="Type">
          <ATXChips value={kind} onChange={setKind} options={kinds}/>
        </ATXField>

        <ATXField label="Place" required>
          <ATXInput value={name} onChange={setName} placeholder={
            kind === 'stay' ? 'The Edwin Hotel' :
            kind === 'eat'  ? 'Bluegrass Grill' :
            kind === 'activity' ? 'Tennessee Aquarium' : 'Place name'
          }/>
        </ATXField>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 10 }}>
          <ATXField label="Day">
            <ATXInput value={day} onChange={setDay} placeholder="Tue"/>
          </ATXField>
          <ATXField label="Amount" hint="USD">
            <ATXInput value={amount} onChange={setAmount} prefix="$" placeholder="0.00" type="number"/>
          </ATXField>
        </div>

        <ATXField label="Notes" hint="optional">
          <ATXTextarea value={notes} onChange={setNotes} placeholder="Anything you want to remember." rows={3}/>
        </ATXField>

        <div style={{ marginTop: 8, padding: 14, borderRadius: 14, background:'#fff', border:`1px solid ${ATX.rule}` }}>
          <div style={{ fontFamily: ATX.mono, fontSize: 10, color: ATX.muted, letterSpacing: 1.2, textTransform:'uppercase' }}>
            Photos
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr 1fr', gap: 6, marginTop: 8 }}>
            {[0,1,2,3].map(i => (
              <div key={i} style={{
                aspectRatio:'1/1', borderRadius: 8, border:`1.5px dashed ${ATX.rule}`,
                display:'flex', alignItems:'center', justifyContent:'center', color: ATX.muted,
                background: ATX.surface2,
              }}>
                <Icon name="plus" size={16} stroke={ATX.muted}/>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ATXScreen>
  );
}

// ─── 3) Add Charging Stop (Supercharger picker) ───────────────
function ATXAddCharging({ onBack, onSave, trip }) {
  const [picked, setPicked] = React.useState(null);
  const [kWh, setKWh] = React.useState('38');
  const [amount, setAmount] = React.useState('12.16');
  const [duration, setDuration] = React.useState('22');
  const [day, setDay] = React.useState('Tue · 11:42a');
  const [search, setSearch] = React.useState('');

  const list = (window.SUPERCHARGERS || []).filter(s =>
    !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.addr.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ATXScreen
      eyebrow={trip ? `Trip · ${trip.title}` : 'Charging'}
      title="Log a charge"
      onBack={onBack}
      onAction={() => onSave({ kind:'charge', station: picked, kWh, amount, day, duration })}
      actionLabel="Save"
    >
      <div style={{ padding: '14px 18px 100px' }}>

        {/* Station picker */}
        <div style={{ marginBottom: 18 }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 8 }}>
            <div style={{ fontFamily: ATX.mono, fontSize: 9.5, letterSpacing: 1.4, color: ATX.muted, textTransform: 'uppercase' }}>
              Supercharger
            </div>
            <div style={{ fontFamily: ATX.mono, fontSize: 10, color: ATX.muted }}>
              {list.length} nearby
            </div>
          </div>

          <div style={{
            display:'flex', alignItems:'center', gap: 8, padding: '10px 12px', marginBottom: 10,
            background:'#fff', border:`1px solid ${ATX.rule}`, borderRadius: 12,
          }}>
            <Icon name="search" size={14} stroke={ATX.muted}/>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search station or address"
              style={{ flex:1, border:'none', outline:'none', fontFamily: ATX.sans, fontSize: 13, color: ATX.ink, background:'transparent' }}/>
          </div>

          <div style={{
            background:'#fff', border:`1px solid ${ATX.rule}`, borderRadius: 14, overflow:'hidden',
          }}>
            {list.map((s, i) => {
              const active = picked && picked.id === s.id;
              return (
                <button key={s.id} onClick={() => setPicked(s)} style={{
                  display:'flex', alignItems:'center', gap: 12, width:'100%',
                  padding:'12px 14px', border:'none', background: active ? `${ATX.accent}10` : 'transparent',
                  borderTop: i === 0 ? 'none' : `1px solid ${ATX.rule}`,
                  cursor:'pointer', textAlign:'left',
                }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: 10, flexShrink: 0,
                    background: active ? ATX.accent : '#1c1917',
                    color: '#fff', display:'flex', alignItems:'center', justifyContent:'center',
                    position:'relative',
                  }}>
                    <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
                      <path d="M9 1L1 11h6l-1 8 8-10H8l1-8z" fill="#fff"/>
                    </svg>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: ATX.serif, fontSize: 17, color: ATX.ink, fontStyle:'italic', lineHeight: 1.15 }}>
                      {s.name}
                    </div>
                    <div style={{ fontFamily: ATX.sans, fontSize: 12, color: ATX.muted, marginTop: 2 }}>
                      {s.addr}
                    </div>
                    <div style={{ fontFamily: ATX.mono, fontSize: 10, color: ATX.muted, letterSpacing: 0.4, marginTop: 4, display:'flex', gap: 8 }}>
                      <span>{s.stalls} stalls</span>
                      <span>·</span>
                      <span>{s.kw}kW</span>
                      <span>·</span>
                      <span>{s.miles}mi away</span>
                    </div>
                  </div>
                  {active && (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={ATX.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12l5 5L20 7"/>
                    </svg>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <ATXField label="When">
          <ATXInput value={day} onChange={setDay} placeholder="Tue · 11:42a"/>
        </ATXField>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 10 }}>
          <ATXField label="Energy">
            <ATXInput value={kWh} onChange={setKWh} suffix="kWh" type="number"/>
          </ATXField>
          <ATXField label="Cost">
            <ATXInput value={amount} onChange={setAmount} prefix="$" type="number"/>
          </ATXField>
        </div>

        <ATXField label="Time at stall" hint="minutes">
          <ATXInput value={duration} onChange={setDuration} suffix="min" type="number"/>
        </ATXField>

        {/* Live calc */}
        <div style={{
          marginTop: 8, padding: 14, borderRadius: 14,
          background:'#1c1917', color:'#faf6ef',
          display:'flex', justifyContent:'space-between', alignItems:'center',
        }}>
          <div>
            <div style={{ fontFamily: ATX.mono, fontSize: 9.5, letterSpacing: 1.4, color:'rgba(250,246,239,0.55)', textTransform:'uppercase' }}>$/kWh</div>
            <div style={{ fontFamily: ATX.serif, fontSize: 28, fontStyle:'italic', marginTop: 2 }}>
              ${(parseFloat(amount||0) / Math.max(parseFloat(kWh||1), 0.01)).toFixed(3)}
            </div>
          </div>
          <div style={{ width: 1, height: 36, background: 'rgba(250,246,239,0.15)' }}/>
          <div>
            <div style={{ fontFamily: ATX.mono, fontSize: 9.5, letterSpacing: 1.4, color:'rgba(250,246,239,0.55)', textTransform:'uppercase' }}>Est. range</div>
            <div style={{ fontFamily: ATX.serif, fontSize: 28, fontStyle:'italic', marginTop: 2 }}>
              {Math.round(parseFloat(kWh||0) * 3.6)} mi
            </div>
          </div>
        </div>
      </div>
    </ATXScreen>
  );
}

// ─── 4) Add Gas Fill-up ───────────────────────────────────────
function ATXAddGas({ onBack, onSave, trip }) {
  const [name, setName] = React.useState('Buc-ee\'s · Athens, TN');
  const [gal, setGal] = React.useState('11.4');
  const [ppg, setPpg] = React.useState('3.38');
  const [day, setDay] = React.useState('Sat · 1:30p');
  const [odometer, setOdometer] = React.useState('');

  const total = (parseFloat(gal||0) * parseFloat(ppg||0));

  return (
    <ATXScreen
      eyebrow={trip ? `Trip · ${trip.title}` : 'Fuel'}
      title="Log a fill-up"
      onBack={onBack}
      onAction={() => onSave({ kind:'gas', name, gal, ppg, day, amount: total.toFixed(2) })}
      actionLabel="Save"
    >
      <div style={{ padding: '18px 18px 100px' }}>
        <ATXField label="Station" required>
          <ATXInput value={name} onChange={setName} placeholder="Shell · Macon, GA"/>
        </ATXField>
        <ATXField label="When">
          <ATXInput value={day} onChange={setDay} placeholder="Sat · 1:30p"/>
        </ATXField>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 10 }}>
          <ATXField label="Gallons">
            <ATXInput value={gal} onChange={setGal} suffix="gal" type="number"/>
          </ATXField>
          <ATXField label="Per gallon">
            <ATXInput value={ppg} onChange={setPpg} prefix="$" type="number"/>
          </ATXField>
        </div>

        <ATXField label="Odometer" hint="optional · for MPG">
          <ATXInput value={odometer} onChange={setOdometer} suffix="mi" type="number" placeholder="42 318"/>
        </ATXField>

        <div style={{
          marginTop: 8, padding: 16, borderRadius: 14,
          background:'#1c1917', color:'#faf6ef',
          display:'flex', justifyContent:'space-between', alignItems:'baseline',
        }}>
          <div>
            <div style={{ fontFamily: ATX.mono, fontSize: 9.5, letterSpacing: 1.4, color:'rgba(250,246,239,0.55)', textTransform:'uppercase' }}>Total</div>
            <div style={{ fontFamily: ATX.serif, fontSize: 36, fontStyle:'italic', marginTop: 2, lineHeight: 1 }}>
              ${total.toFixed(2)}
            </div>
          </div>
          <div style={{ fontFamily: ATX.mono, fontSize: 11, color:'rgba(250,246,239,0.6)', textAlign:'right' }}>
            {gal} gal × ${ppg}
          </div>
        </div>
      </div>
    </ATXScreen>
  );
}

// ─── 5) Charging & Fuel log (per trip) ────────────────────────
function ATXFuelLog({ trip, onBack, onAddCharge, onAddGas }) {
  const fuel = trip.fuel || [];
  const charges = fuel.filter(f => f.kind === 'supercharger');
  const gas = fuel.filter(f => f.kind === 'gas');
  const totalKWh = charges.reduce((s,c)=> s + c.kWh, 0);
  const totalGal = gas.reduce((s,c)=> s + c.gal, 0);
  const totalSpent = fuel.reduce((s,c)=> s + c.amount, 0);

  return (
    <ATXScreen
      eyebrow={`Trip · ${trip.title}`}
      title="Charging & fuel"
      onBack={onBack}
    >
      <div style={{ padding: '14px 18px 120px' }}>
        {/* Stat strip */}
        <div style={{
          display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap: 1,
          background: ATX.rule, border:`1px solid ${ATX.rule}`, borderRadius: 14, overflow:'hidden', marginBottom: 18,
        }}>
          {[
            { label:'Spent', value:`$${totalSpent.toFixed(0)}` },
            { label:'kWh',   value: totalKWh.toFixed(0) },
            { label:'Gal',   value: totalGal.toFixed(1) },
          ].map(s => (
            <div key={s.label} style={{ padding: '12px 10px', background:'#fff', textAlign:'center' }}>
              <div style={{ fontFamily: ATX.mono, fontSize: 9, letterSpacing: 1.2, color: ATX.muted, textTransform:'uppercase' }}>{s.label}</div>
              <div style={{ fontFamily: ATX.serif, fontSize: 22, color: ATX.ink, fontStyle:'italic', marginTop: 2 }}>{s.value}</div>
            </div>
          ))}
        </div>

        {/* Charges */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 8 }}>
          <div style={{ fontFamily: ATX.mono, fontSize: 10, letterSpacing: 1.4, color: ATX.muted, textTransform:'uppercase' }}>
            Superchargers · {charges.length}
          </div>
          <button onClick={onAddCharge} style={chipBtn}>+ Add charge</button>
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap: 8, marginBottom: 22 }}>
          {charges.map(c => (
            <div key={c.id} style={fuelCard}>
              <div style={{ ...fuelIcon, background:'#1c1917' }}>
                <svg width="14" height="18" viewBox="0 0 16 20" fill="none">
                  <path d="M9 1L1 11h6l-1 8 8-10H8l1-8z" fill="#fff"/>
                </svg>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: ATX.serif, fontSize: 17, color: ATX.ink, fontStyle:'italic', lineHeight: 1.1 }}>{c.name}</div>
                <div style={{ fontFamily: ATX.mono, fontSize: 10, color: ATX.muted, letterSpacing: 0.4, marginTop: 3 }}>
                  {c.when} · {c.stalls} stalls
                </div>
              </div>
              <div style={{ textAlign:'right' }}>
                <div style={{ fontFamily: ATX.serif, fontSize: 18, color: ATX.ink, fontStyle:'italic' }}>${c.amount.toFixed(2)}</div>
                <div style={{ fontFamily: ATX.mono, fontSize: 10, color: ATX.muted, marginTop: 2 }}>{c.kWh} kWh</div>
              </div>
            </div>
          ))}
        </div>

        {/* Gas */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 8 }}>
          <div style={{ fontFamily: ATX.mono, fontSize: 10, letterSpacing: 1.4, color: ATX.muted, textTransform:'uppercase' }}>
            Gas · {gas.length}
          </div>
          <button onClick={onAddGas} style={chipBtn}>+ Add fill-up</button>
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap: 8 }}>
          {gas.map(c => (
            <div key={c.id} style={fuelCard}>
              <div style={{ ...fuelIcon, background: ATX.green }}>
                <Icon name="gas" size={18} stroke="#fff"/>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontFamily: ATX.serif, fontSize: 17, color: ATX.ink, fontStyle:'italic', lineHeight: 1.1 }}>{c.name}</div>
                <div style={{ fontFamily: ATX.mono, fontSize: 10, color: ATX.muted, letterSpacing: 0.4, marginTop: 3 }}>
                  {c.when} · ${c.ppg}/gal
                </div>
              </div>
              <div style={{ textAlign:'right' }}>
                <div style={{ fontFamily: ATX.serif, fontSize: 18, color: ATX.ink, fontStyle:'italic' }}>${c.amount.toFixed(2)}</div>
                <div style={{ fontFamily: ATX.mono, fontSize: 10, color: ATX.muted, marginTop: 2 }}>{c.gal} gal</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ATXScreen>
  );
}
const chipBtn = {
  padding:'6px 11px', borderRadius: 999, border: `1px solid ${ATX.rule}`,
  background:'#fff', fontFamily: ATX.sans, fontSize: 12, fontWeight: 500, color: ATX.ink2, cursor:'pointer',
};
const fuelCard = {
  display:'flex', alignItems:'center', gap: 12, padding: '12px 14px',
  background:'#fff', border:`1px solid ${ATX.rule}`, borderRadius: 14,
};
const fuelIcon = {
  width: 38, height: 38, borderRadius: 10, flexShrink: 0,
  display:'flex', alignItems:'center', justifyContent:'center',
};

// ─── 6) Trips list (browse all) ───────────────────────────────
function ATXTripsList({ onPick, onNew }) {
  const trips = window.TRIPS;
  const total = trips.reduce((s,t)=> s + t.costs.total, 0);
  const miles = trips.reduce((s,t)=> s + t.miles, 0);
  return (
    <ATXScreen eyebrow="All trips" title="Logbook" onAction={onNew} actionLabel="+ New">
      <div style={{ padding: '14px 18px 120px' }}>
        <div style={{
          padding: 16, borderRadius: 14, background:'#1c1917', color:'#faf6ef', marginBottom: 18,
          display:'flex', justifyContent:'space-between',
        }}>
          <div>
            <div style={{ fontFamily: ATX.mono, fontSize: 9.5, letterSpacing: 1.4, color:'rgba(250,246,239,0.55)', textTransform:'uppercase' }}>Lifetime</div>
            <div style={{ fontFamily: ATX.serif, fontSize: 30, fontStyle:'italic', marginTop: 2 }}>${total.toLocaleString()}</div>
            <div style={{ fontFamily: ATX.mono, fontSize: 11, color:'rgba(250,246,239,0.6)', marginTop: 2 }}>{trips.length} trips · {miles.toLocaleString()} mi</div>
          </div>
          <Icon name="route" size={42} stroke="rgba(250,246,239,0.45)"/>
        </div>

        <div style={{ display:'flex', flexDirection:'column', gap: 10 }}>
          {trips.map(t => (
            <button key={t.id} onClick={() => onPick(t.id)} style={{
              display:'flex', gap: 12, alignItems:'stretch',
              padding: 0, border:`1px solid ${ATX.rule}`, borderRadius: 14, background:'#fff',
              cursor:'pointer', textAlign:'left', overflow:'hidden',
            }}>
              <div style={{ width: 8, background: t.color, flexShrink: 0 }}/>
              <div style={{ flex: 1, padding: '12px 14px 14px 4px' }}>
                <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between' }}>
                  <div style={{ fontFamily: ATX.mono, fontSize: 9.5, color: ATX.muted, letterSpacing: 1.2, textTransform:'uppercase' }}>{t.state}</div>
                  <div style={{ fontFamily: ATX.mono, fontSize: 10, color: ATX.muted }}>{t.dates.split(',')[0]}</div>
                </div>
                <div style={{ fontFamily: ATX.serif, fontSize: 22, color: ATX.ink, fontStyle:'italic', lineHeight: 1.1, marginTop: 2 }}>{t.title}</div>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginTop: 8 }}>
                  <div style={{ fontFamily: ATX.serif, fontSize: 18, color: ATX.ink, fontStyle:'italic' }}>${t.costs.total.toLocaleString()}</div>
                  <div style={{ fontFamily: ATX.mono, fontSize: 10.5, color: ATX.muted }}>{t.miles}mi · {t.days}d · {t.people.length}p</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </ATXScreen>
  );
}

// ─── 7) Stats / Insights ──────────────────────────────────────
function ATXStats({ onBack }) {
  const trips = window.TRIPS;
  const total = trips.reduce((s,t)=> s + t.costs.total, 0);
  const miles = trips.reduce((s,t)=> s + t.miles, 0);
  const days  = trips.reduce((s,t)=> s + t.days, 0);
  // Aggregate by category across trips
  const cats = {};
  trips.forEach(t => t.costs.breakdown.forEach(c => { cats[c.label] = (cats[c.label]||0) + c.amount; }));
  const catList = Object.entries(cats).sort((a,b)=> b[1]-a[1]);
  const max = catList[0][1];

  return (
    <ATXScreen eyebrow="Insights" title="Patterns" onBack={onBack}>
      <div style={{ padding: '14px 18px 120px' }}>
        <div style={{
          display:'grid', gridTemplateColumns:'1fr 1fr', gap: 10, marginBottom: 18,
        }}>
          <ATXBigStat label="Spent" value={`$${total.toLocaleString()}`} sub={`$${(total/days).toFixed(0)}/day avg`}/>
          <ATXBigStat label="Miles" value={miles.toLocaleString()} sub={`${(miles/trips.length).toFixed(0)} per trip`}/>
          <ATXBigStat label="Days away" value={days} sub={`${trips.length} trips`}/>
          <ATXBigStat label="$ / mile" value={`$${(total/miles).toFixed(2)}`} sub="all-in cost"/>
        </div>

        <div style={{ fontFamily: ATX.mono, fontSize: 10, letterSpacing: 1.4, color: ATX.muted, textTransform:'uppercase', marginBottom: 10 }}>
          Where it goes
        </div>
        <div style={{ background:'#fff', border:`1px solid ${ATX.rule}`, borderRadius: 14, padding: '14px 16px', marginBottom: 18 }}>
          {catList.map(([label, val], i) => (
            <div key={label} style={{ marginBottom: i === catList.length-1 ? 0 : 12 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom: 4 }}>
                <div style={{ fontFamily: ATX.sans, fontSize: 13, color: ATX.ink, fontWeight: 500 }}>{label}</div>
                <div style={{ fontFamily: ATX.serif, fontSize: 16, color: ATX.ink, fontStyle:'italic' }}>${val.toLocaleString()}</div>
              </div>
              <div style={{ height: 5, background: ATX.surface2, borderRadius: 3, overflow:'hidden' }}>
                <div style={{ width:`${(val/max)*100}%`, height:'100%',
                  background: `oklch(${0.7 - i*0.04} 0.10 ${30 + i*32})` }}/>
              </div>
            </div>
          ))}
        </div>

        <div style={{ fontFamily: ATX.mono, fontSize: 10, letterSpacing: 1.4, color: ATX.muted, textTransform:'uppercase', marginBottom: 10 }}>
          Most-visited people
        </div>
        <div style={{ background:'#fff', border:`1px solid ${ATX.rule}`, borderRadius: 14, padding: '4px 0', marginBottom: 18 }}>
          {(() => {
            const counts = {};
            trips.forEach(t => t.people.forEach(p => counts[p] = (counts[p]||0)+1));
            return Object.entries(counts).sort((a,b)=> b[1]-a[1]).map(([n, c], i, arr) => (
              <div key={n} style={{
                padding:'12px 16px', display:'flex', justifyContent:'space-between', alignItems:'center',
                borderTop: i === 0 ? 'none' : `1px solid ${ATX.rule}`,
              }}>
                <div style={{ fontFamily: ATX.serif, fontSize: 17, color: ATX.ink, fontStyle:'italic' }}>{n}</div>
                <div style={{ fontFamily: ATX.mono, fontSize: 11, color: ATX.muted, letterSpacing: 0.5 }}>
                  {c} {c === 1 ? 'trip' : 'trips'}
                </div>
              </div>
            ));
          })()}
        </div>
      </div>
    </ATXScreen>
  );
}
function ATXBigStat({ label, value, sub }) {
  return (
    <div style={{ background:'#fff', border:`1px solid ${ATX.rule}`, borderRadius: 14, padding: '14px 16px' }}>
      <div style={{ fontFamily: ATX.mono, fontSize: 9.5, letterSpacing: 1.2, color: ATX.muted, textTransform:'uppercase' }}>{label}</div>
      <div style={{ fontFamily: ATX.serif, fontSize: 26, color: ATX.ink, fontStyle:'italic', lineHeight: 1.05, marginTop: 2 }}>{value}</div>
      <div style={{ fontFamily: ATX.sans, fontSize: 11, color: ATX.muted, marginTop: 4 }}>{sub}</div>
    </div>
  );
}

// ─── 8) Add Person sheet ──────────────────────────────────────
function ATXAddPerson({ onBack, onSave, trip }) {
  const [name, setName] = React.useState('');
  const [role, setRole] = React.useState('companion');
  const [splitShare, setSplitShare] = React.useState(true);

  const recent = ['Maya R.', 'Devin P.', 'Sara L.', 'Jamie K.'];

  return (
    <ATXScreen
      eyebrow={trip ? `Trip · ${trip.title}` : 'New person'}
      title="Add a companion"
      onBack={onBack}
      onAction={() => onSave({ name, role, splitShare })}
      actionLabel="Add"
    >
      <div style={{ padding: '18px 18px 100px' }}>
        <ATXField label="Name" required>
          <ATXInput value={name} onChange={setName} placeholder="e.g. Kathleen Chaudhary"/>
        </ATXField>

        <ATXField label="Role">
          <ATXSegment value={role} onChange={setRole} options={[
            { value:'copilot', label:'Co-pilot' },
            { value:'companion', label:'Companion' },
            { value:'host', label:'Host' },
          ]}/>
        </ATXField>

        <div style={{
          display:'flex', alignItems:'center', justifyContent:'space-between', padding:'14px 16px',
          background:'#fff', border:`1px solid ${ATX.rule}`, borderRadius: 12, marginBottom: 18,
        }}>
          <div>
            <div style={{ fontFamily: ATX.sans, fontSize: 14, color: ATX.ink, fontWeight: 600 }}>Split costs evenly</div>
            <div style={{ fontFamily: ATX.sans, fontSize: 12, color: ATX.muted, marginTop: 2 }}>Their share applies to every stop in this trip.</div>
          </div>
          <button onClick={() => setSplitShare(!splitShare)} style={{
            width: 46, height: 28, borderRadius: 14, border:'none', cursor:'pointer',
            background: splitShare ? ATX.accent : ATX.rule, position:'relative', transition:'background .2s',
          }}>
            <div style={{
              position:'absolute', top: 2, left: splitShare ? 20 : 2, width: 24, height: 24,
              borderRadius: 12, background: '#fff', boxShadow: '0 1px 2px rgba(0,0,0,0.2)', transition:'left .2s',
            }}/>
          </button>
        </div>

        <div style={{ fontFamily: ATX.mono, fontSize: 10, letterSpacing: 1.4, color: ATX.muted, textTransform:'uppercase', marginBottom: 8 }}>
          Recent
        </div>
        <div style={{ display:'flex', flexWrap:'wrap', gap: 8 }}>
          {recent.map(p => (
            <button key={p} onClick={() => setName(p)} style={{
              padding:'10px 14px', borderRadius: 999, border:`1px solid ${ATX.rule}`, background:'#fff',
              fontFamily: ATX.serif, fontStyle:'italic', fontSize: 14, color: ATX.ink, cursor:'pointer',
            }}>{p}</button>
          ))}
        </div>
      </div>
    </ATXScreen>
  );
}

// ─── 9) Tab bar ───────────────────────────────────────────────
function ATXTabBar({ active, onChange, onCenterTap }) {
  const tabs = [
    { id:'map',    label:'Map',    icon:'pin' },
    { id:'trips',  label:'Trips',  icon:'route' },
    { id:'add',    label:'Add',    icon:'plus' },
    { id:'stats',  label:'Stats',  icon:'sparkle' },
    { id:'people', label:'People', icon:'people' },
  ];
  return (
    <div style={{
      position:'absolute', left: 0, right: 0, bottom: 0, zIndex: 30,
      paddingBottom: 22, paddingTop: 8, paddingLeft: 12, paddingRight: 12,
      background: 'linear-gradient(to top, rgba(28,25,23,0.98), rgba(28,25,23,0.95) 60%, rgba(28,25,23,0))',
      display:'flex', alignItems:'center', justifyContent:'space-around',
    }}>
      {tabs.map(t => {
        const isCenter = t.id === 'add';
        const isActive = active === t.id;
        const color = isActive ? ATX.accent : 'rgba(250,246,239,0.55)';
        if (isCenter) {
          return (
            <button key={t.id} onClick={onCenterTap} style={{
              width: 54, height: 54, borderRadius: 27, border:'none', cursor:'pointer',
              background: ATX.accent, color:'#fff', display:'flex', alignItems:'center', justifyContent:'center',
              boxShadow:'0 6px 18px rgba(201,100,66,0.45), inset 0 1px 0 rgba(255,255,255,0.3)',
              marginTop: -22,
            }}>
              <Icon name="plus" size={26} stroke="#fff" strokeWidth={2.4}/>
            </button>
          );
        }
        return (
          <button key={t.id} onClick={() => onChange(t.id)} style={{
            border:'none', background:'transparent', cursor:'pointer',
            display:'flex', flexDirection:'column', alignItems:'center', gap: 3, padding: '6px 10px',
            color,
          }}>
            <Icon name={t.icon} size={22} stroke={color} strokeWidth={1.8}/>
            <span style={{ fontFamily: ATX.sans, fontSize: 10.5, fontWeight: isActive ? 600 : 500, letterSpacing: 0.2 }}>
              {t.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

// ─── 10) Add menu (action sheet from + button) ────────────────
function ATXAddMenu({ onPick, onClose }) {
  const items = [
    { id:'trip',     label:'New trip',          icon:'route',  hue: 30 },
    { id:'stop',     label:'Add stop',          icon:'pin',    hue: 60 },
    { id:'charge',   label:'Log charging',      icon:'sparkle',hue: 200 },
    { id:'gas',      label:'Log fill-up',       icon:'gas',    hue: 130 },
    { id:'photo',    label:'Add photo',         icon:'camera', hue: 320 },
    { id:'person',   label:'Add companion',     icon:'people', hue: 270 },
  ];
  return (
    <div onClick={onClose} style={{
      position:'absolute', inset: 0, zIndex: 40,
      background:'rgba(28,25,23,0.55)', backdropFilter:'blur(4px)',
      display:'flex', alignItems:'flex-end',
      animation:'atxFade .22s ease',
    }}>
      <style>{`@keyframes atxFade { from { opacity:0 } to { opacity: 1 } }
                @keyframes atxRise { from { transform: translateY(40px); opacity: 0 } to { transform: none; opacity: 1 } }`}</style>
      <div onClick={(e)=> e.stopPropagation()} style={{
        background: ATX.surface, width:'100%', borderTopLeftRadius: 22, borderTopRightRadius: 22,
        padding: '14px 18px 36px',
        animation:'atxRise .28s cubic-bezier(.2,.8,.2,1)',
      }}>
        <div style={{ width: 40, height: 4, borderRadius: 2, background: ATX.rule, margin: '0 auto 12px' }}/>
        <div style={{ fontFamily: ATX.serif, fontSize: 24, color: ATX.ink, fontStyle:'italic', textAlign:'center', marginBottom: 16 }}>
          What are you logging?
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 10 }}>
          {items.map(it => (
            <button key={it.id} onClick={() => onPick(it.id)} style={{
              display:'flex', alignItems:'center', gap: 12, padding:'14px 14px',
              background:'#fff', border:`1px solid ${ATX.rule}`, borderRadius: 14, cursor:'pointer', textAlign:'left',
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 12, flexShrink: 0,
                background: `oklch(0.94 0.04 ${it.hue})`, color: `oklch(0.45 0.12 ${it.hue})`,
                display:'flex', alignItems:'center', justifyContent:'center',
              }}>
                <Icon name={it.icon} size={20} stroke={`oklch(0.45 0.12 ${it.hue})`}/>
              </div>
              <div style={{ fontFamily: ATX.serif, fontSize: 17, color: ATX.ink, fontStyle:'italic' }}>{it.label}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── 11) People hub (across all trips) ────────────────────────
function ATXPeopleHub({ onAdd }) {
  const trips = window.TRIPS;
  const map = {};
  trips.forEach(t => t.people.forEach(p => {
    if (!map[p]) map[p] = { name: p, trips: [], spent: 0 };
    map[p].trips.push(t.title);
    map[p].spent += Math.round(t.costs.total / t.people.length);
  }));
  const list = Object.values(map).sort((a,b)=> b.trips.length - a.trips.length);

  return (
    <ATXScreen eyebrow="Companions" title="Crew" onAction={onAdd} actionLabel="+ Add">
      <div style={{ padding: '14px 18px 120px' }}>
        <div style={{ display:'flex', flexDirection:'column', gap: 10 }}>
          {list.map((p, i) => {
            const initials = p.name.split(' ').map(w=>w[0]).slice(0,2).join('');
            return (
              <div key={p.name} style={{
                display:'flex', alignItems:'center', gap: 14, padding:'14px 16px',
                background:'#fff', border:`1px solid ${ATX.rule}`, borderRadius: 14,
              }}>
                <div style={{
                  width: 50, height: 50, borderRadius: 25,
                  background: `oklch(0.92 0.04 ${30 + i*60})`, color: `oklch(0.40 0.10 ${30 + i*60})`,
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontFamily: ATX.serif, fontSize: 20, fontStyle:'italic',
                  border: `1.5px solid oklch(0.50 0.10 ${30 + i*60})`,
                }}>{initials}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: ATX.serif, fontSize: 19, color: ATX.ink, fontStyle:'italic' }}>{p.name}</div>
                  <div style={{ fontFamily: ATX.sans, fontSize: 12, color: ATX.muted, marginTop: 2 }}>
                    {p.trips.length} trip{p.trips.length===1?'':'s'} · {p.trips.slice(0,2).join(', ')}{p.trips.length>2?'…':''}
                  </div>
                </div>
                <div style={{ textAlign:'right' }}>
                  <div style={{ fontFamily: ATX.serif, fontSize: 16, color: ATX.ink, fontStyle:'italic' }}>${p.spent.toLocaleString()}</div>
                  <div style={{ fontFamily: ATX.mono, fontSize: 9.5, color: ATX.muted, letterSpacing: 0.5, marginTop: 2 }}>SHARED</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ATXScreen>
  );
}

Object.assign(window, {
  ATXNewTrip, ATXAddStop, ATXAddCharging, ATXAddGas,
  ATXFuelLog, ATXTripsList, ATXStats, ATXAddPerson,
  ATXTabBar, ATXAddMenu, ATXPeopleHub,
  ATXSettings, ATXBackupBanner, ATXResetDialog,
  ATXProfile, ATXProfileCard,
});

// ─── Profile screen ───────────────────────────────────────────
function ATXProfile({ onBack }) {
  const [me, setMe] = React.useState({
    firstName: 'You',
    lastName:  '',
    handle:    'roadtripper',
    email:     'you@email.com',
    phone:     '+1 (555) 213-4870',
    addr1:     '',
    addr2:     '',
    city:      '',
    state:     '',
    zip:       '',
    emergencyName: 'Kathleen Chaudhary',
    emergencyPhone:'+1 (555) 904-1162',
    emergencyRel:  'Spouse',
    bloodType: 'O+',
    allergies: '',
    units:     'mi',
    currency:  'USD',
    licensePlate: '',
    insurance: '',
  });

  const [vehicles, setVehicles] = React.useState([
    { id:'v1', label:'Daily', year:2024, make:'Tesla', model:'Model Y LR',
      type:'ev', capacity:75, efficiency:'3.6 mi/kWh', plate:'KAT-2026', primary:true },
  ]);

  const upd = (k, v) => setMe(m => ({ ...m, [k]: v }));
  const initials = (me.firstName[0]||'') + (me.lastName[0]||'');

  return (
    <ATXScreen
      eyebrow="Profile"
      title="About you"
      onBack={onBack}
      onAction={onBack}
      actionLabel="Done"
    >
      <div style={{ padding: '14px 18px 120px' }}>

        {/* Identity hero */}
        <div style={{
          display:'flex', alignItems:'center', gap: 16, padding:'18px 18px',
          background:'#1c1917', color:'#faf6ef', borderRadius: 14, marginBottom: 18,
        }}>
          <div style={{ position:'relative', flexShrink: 0 }}>
            <div style={{
              width: 72, height: 72, borderRadius: 36,
              background: `${ATX.accent}30`, color: ATX.accent,
              border: `1.5px solid ${ATX.accent}`,
              display:'flex', alignItems:'center', justifyContent:'center',
              fontFamily: ATX.serif, fontSize: 30, fontStyle:'italic',
            }}>{(initials || '✦').toUpperCase()}</div>
            <button aria-label="Change photo" style={{
              position:'absolute', bottom: -2, right: -2, width: 28, height: 28, borderRadius: 14,
              background: ATX.accent, border: '2px solid #1c1917', cursor:'pointer',
              display:'flex', alignItems:'center', justifyContent:'center', padding: 0,
            }}>
              <Icon name="camera" size={14} stroke="#fff" strokeWidth={2}/>
            </button>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: ATX.mono, fontSize: 9.5, letterSpacing: 1.4, color:'rgba(250,246,239,0.55)', textTransform:'uppercase' }}>
              Signed in as
            </div>
            <div style={{ fontFamily: ATX.serif, fontSize: 22, fontStyle:'italic', lineHeight: 1.1, marginTop: 2 }}>
              {me.firstName} {me.lastName || '—'}
            </div>
            <div style={{ fontFamily: ATX.mono, fontSize: 11, color:'rgba(250,246,239,0.7)', marginTop: 3 }}>
              @{me.handle}
            </div>
          </div>
        </div>

        {/* Identity */}
        <ATXProfileSection title="You">
          <div style={{ padding: '14px 14px 4px' }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 10 }}>
              <ATXField label="First name" required>
                <ATXInput value={me.firstName} onChange={v => upd('firstName', v)}/>
              </ATXField>
              <ATXField label="Last name">
                <ATXInput value={me.lastName} onChange={v => upd('lastName', v)}/>
              </ATXField>
            </div>
            <ATXField label="Handle" hint="Shows on shared trips">
              <ATXInput value={me.handle} onChange={v => upd('handle', v)} prefix="@"/>
            </ATXField>
          </div>
        </ATXProfileSection>

        {/* Contact */}
        <ATXProfileSection title="Contact">
          <div style={{ padding: '14px 14px 4px' }}>
            <ATXField label="Email" required>
              <ATXInput value={me.email} onChange={v => upd('email', v)} type="email"/>
            </ATXField>
            <ATXField label="Phone">
              <ATXInput value={me.phone} onChange={v => upd('phone', v)} type="tel"/>
            </ATXField>
          </div>
        </ATXProfileSection>

        {/* Home address — used for "miles from home" */}
        <ATXProfileSection title="Home" subtitle="Used to calculate distance from home on each trip.">
          <div style={{ padding: '14px 14px 4px' }}>
            <ATXField label="Street">
              <ATXInput value={me.addr1} onChange={v => upd('addr1', v)} placeholder="100 Lookout Way"/>
            </ATXField>
            <ATXField label="Apt / unit" hint="optional">
              <ATXInput value={me.addr2} onChange={v => upd('addr2', v)} placeholder="—"/>
            </ATXField>
            <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr 1fr', gap: 10 }}>
              <ATXField label="City">
                <ATXInput value={me.city} onChange={v => upd('city', v)}/>
              </ATXField>
              <ATXField label="State">
                <ATXInput value={me.state} onChange={v => upd('state', v)}/>
              </ATXField>
              <ATXField label="ZIP">
                <ATXInput value={me.zip} onChange={v => upd('zip', v)}/>
              </ATXField>
            </div>
          </div>
        </ATXProfileSection>

        {/* Emergency contact */}
        <ATXProfileSection title="Emergency contact" subtitle="Visible to anyone you share a live trip with.">
          <div style={{ padding: '14px 14px 4px' }}>
            <ATXField label="Name">
              <ATXInput value={me.emergencyName} onChange={v => upd('emergencyName', v)}/>
            </ATXField>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 10 }}>
              <ATXField label="Phone">
                <ATXInput value={me.emergencyPhone} onChange={v => upd('emergencyPhone', v)} type="tel"/>
              </ATXField>
              <ATXField label="Relationship">
                <ATXInput value={me.emergencyRel} onChange={v => upd('emergencyRel', v)}/>
              </ATXField>
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 2fr', gap: 10 }}>
              <ATXField label="Blood type" hint="optional">
                <ATXInput value={me.bloodType} onChange={v => upd('bloodType', v)}/>
              </ATXField>
              <ATXField label="Allergies" hint="optional">
                <ATXInput value={me.allergies} onChange={v => upd('allergies', v)} placeholder="None"/>
              </ATXField>
            </div>
          </div>
        </ATXProfileSection>

        {/* Vehicles */}
        <ATXProfileSection title="Vehicles" subtitle="Used to estimate cost-per-mile, charge times, and range." extra={
          <button style={{ ...chipBtn, padding:'5px 10px' }}>+ Vehicle</button>
        }>
          <div style={{ padding: '6px 0' }}>
            {vehicles.map((v, i) => (
              <div key={v.id} style={{
                padding:'12px 14px', display:'flex', alignItems:'center', gap: 12,
                borderTop: i === 0 ? 'none' : `1px solid ${ATX.rule}`,
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10, flexShrink: 0,
                  background: v.type === 'ev' ? '#1c1917' : v.type === 'hybrid' ? '#37553f' : ATX.green,
                  display:'flex', alignItems:'center', justifyContent:'center',
                }}>
                  {v.type === 'ev' ? (
                    <svg width="14" height="18" viewBox="0 0 16 20"><path d="M9 1L1 11h6l-1 8 8-10H8l1-8z" fill="#fff"/></svg>
                  ) : <Icon name="car" size={20} stroke="#fff"/>}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display:'flex', alignItems:'baseline', gap: 8 }}>
                    <div style={{ fontFamily: ATX.serif, fontSize: 17, color: ATX.ink, fontStyle:'italic', lineHeight: 1.1 }}>
                      {v.year} {v.make} {v.model}
                    </div>
                    {v.primary && <div style={{
                      fontFamily: ATX.mono, fontSize: 8.5, letterSpacing: 0.8, color: ATX.accent,
                      background: `${ATX.accent}15`, padding:'2px 6px', borderRadius: 4, textTransform:'uppercase', fontWeight: 600,
                    }}>Primary</div>}
                  </div>
                  <div style={{ fontFamily: ATX.mono, fontSize: 10, color: ATX.muted, marginTop: 3, letterSpacing: 0.4 }}>
                    {v.label} · {v.type === 'ev' ? `${v.capacity} kWh · ${v.efficiency}` : `${v.capacity} gal · ${v.efficiency}`} · {v.plate}
                  </div>
                </div>
                <button style={chipBtn}>Edit</button>
              </div>
            ))}
          </div>
        </ATXProfileSection>

        {/* Preferences */}
        <ATXProfileSection title="Preferences">
          <div style={{ padding: '14px 14px 4px' }}>
            <ATXField label="Distance units">
              <ATXSegment value={me.units} onChange={v => upd('units', v)} options={[
                { value:'mi', label:'Miles' },
                { value:'km', label:'Kilometers' },
              ]}/>
            </ATXField>
            <ATXField label="Currency">
              <ATXSegment value={me.currency} onChange={v => upd('currency', v)} options={[
                { value:'USD', label:'$ USD' },
                { value:'EUR', label:'€ EUR' },
                { value:'GBP', label:'£ GBP' },
                { value:'CAD', label:'$ CAD' },
              ]}/>
            </ATXField>
          </div>
        </ATXProfileSection>

        {/* Account actions */}
        <ATXProfileSection title="Account">
          <button style={profileLinkRow(false)}>
            <span>Change password</span>
            <Icon name="chevron-down" size={16} stroke={ATX.muted} strokeWidth={2}/>
          </button>
          <button style={profileLinkRow(false)}>
            <span>Connected accounts <span style={{ color: ATX.muted, marginLeft: 6 }}>·  none</span></span>
            <Icon name="chevron-down" size={16} stroke={ATX.muted} strokeWidth={2}/>
          </button>
          <button style={profileLinkRow(true)}>
            <span style={{ color: '#b1502d' }}>Sign out</span>
            <Icon name="chevron-down" size={16} stroke="#b1502d" strokeWidth={2}/>
          </button>
        </ATXProfileSection>
      </div>
    </ATXScreen>
  );
}

function ATXProfileSection({ title, subtitle, extra, children }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 8, paddingLeft: 4 }}>
        <div>
          <div style={{ fontFamily: ATX.mono, fontSize: 9.5, letterSpacing: 1.4, color: ATX.muted, textTransform:'uppercase' }}>{title}</div>
          {subtitle && <div style={{ fontFamily: ATX.sans, fontSize: 11.5, color: ATX.muted, marginTop: 3, lineHeight: 1.35 }}>{subtitle}</div>}
        </div>
        {extra}
      </div>
      <div style={{
        background:'#fff', borderRadius: 14, border:`1px solid ${ATX.rule}`, overflow:'hidden',
      }}>{children}</div>
    </div>
  );
}
function profileLinkRow(last) {
  return {
    display:'flex', alignItems:'center', justifyContent:'space-between', width:'100%',
    padding:'14px 16px', border:'none', background:'transparent', cursor:'pointer',
    fontFamily: ATX.sans, fontSize: 14, color: ATX.ink, fontWeight: 500,
    borderTop: last ? `1px solid ${ATX.rule}` : 'none',
    textAlign:'left',
  };
}

// ─── Profile card (lives at top of Settings, opens Profile) ──
function ATXProfileCard({ onOpen }) {
  return (
    <button onClick={onOpen} style={{
      display:'flex', alignItems:'center', gap: 14, padding:'14px 16px', width:'100%',
      background:'#fff', border:`1px solid ${ATX.rule}`, borderRadius: 14,
      cursor:'pointer', textAlign:'left', marginBottom: 18,
    }}>
      <div style={{
        width: 48, height: 48, borderRadius: 24, flexShrink: 0,
        background: `${ATX.accent}20`, color: ATX.accent,
        border: `1.5px solid ${ATX.accent}`,
        display:'flex', alignItems:'center', justifyContent:'center',
        fontFamily: ATX.serif, fontSize: 19, fontStyle:'italic',
      }}>Y</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: ATX.serif, fontSize: 19, color: ATX.ink, fontStyle:'italic', lineHeight: 1.1 }}>
          Your profile
        </div>
        <div style={{ fontFamily: ATX.sans, fontSize: 12, color: ATX.muted, marginTop: 2 }}>
          Name, contact, home, vehicles
        </div>
      </div>
      <Icon name="chevron-down" size={18} stroke={ATX.muted} strokeWidth={2}/>
    </button>
  );
}

// ─── Settings & Backup ────────────────────────────────────────
function ATXSettings({ onBack, onOpenProfile }) {
  const [autoExport, setAutoExport] = React.useState(true);
  const [reminder, setReminder] = React.useState(true);
  const [reminderDays, setReminderDays] = React.useState(7);
  const [showReset, setShowReset] = React.useState(false);
  const [email, setEmail] = React.useState('');

  // Mock storage state
  const trips = window.TRIPS || [];
  const stops = trips.reduce((s,t)=> s + (t.stops?.length||0), 0);
  const photos = trips.reduce((s,t)=> s + (t.photos?.length||0), 0);
  const fuelEntries = trips.reduce((s,t)=> s + (t.fuel?.length||0), 0);
  const sizeKb = 12.4; // mock

  // Mock backup history
  const history = [
    { when:'Today · 9:14 AM',     kind:'Auto',   size:'12.4 KB', label:'After Chattanooga · Sat charge' },
    { when:'May 9 · 8:02 PM',     kind:'Auto',   size:'12.1 KB', label:'After photo upload' },
    { when:'May 5 · 11:30 AM',    kind:'Manual', size:'11.8 KB', label:'Manual export · to iCloud' },
    { when:'May 4 · 7:45 AM',     kind:'Auto',   size:'11.6 KB', label:'Trip created · Chattanooga' },
  ];

  const lastBackup = history[0];

  return (
    <ATXScreen eyebrow="Settings" title="Your data" onBack={onBack}>
      <div style={{ padding: '14px 18px 120px' }}>

        {onOpenProfile && <ATXProfileCard onOpen={onOpenProfile}/>}

        {/* HONEST STATE — what's where */}
        <div style={{
          padding: 16, borderRadius: 14, background:'#1c1917', color:'#faf6ef', marginBottom: 18,
          position:'relative', overflow:'hidden',
        }}>
          <div style={{ fontFamily: ATX.mono, fontSize: 9.5, letterSpacing: 1.4, color:'rgba(250,246,239,0.55)', textTransform:'uppercase' }}>
            Stored on this device
          </div>
          <div style={{ fontFamily: ATX.serif, fontSize: 26, fontStyle:'italic', lineHeight: 1.1, marginTop: 4 }}>
            Local only · {sizeKb} KB
          </div>
          <div style={{ display:'flex', gap: 16, marginTop: 12, fontFamily: ATX.sans, fontSize: 12, color:'rgba(250,246,239,0.8)' }}>
            <span>{trips.length} trips</span>
            <span>·</span>
            <span>{stops} stops</span>
            <span>·</span>
            <span>{photos} photos</span>
            <span>·</span>
            <span>{fuelEntries} fuel</span>
          </div>
          <div style={{
            marginTop: 14, padding: '10px 12px', borderRadius: 10,
            background: 'rgba(201,100,66,0.18)', border:'1px solid rgba(201,100,66,0.35)',
            fontFamily: ATX.sans, fontSize: 12.5, lineHeight: 1.45, color:'#fce4d8',
          }}>
            <strong style={{ color:'#fff', fontWeight: 600 }}>Heads up.</strong> This prototype stores everything on your phone. If you clear browser data or switch devices, you&rsquo;ll lose your trips. Use the backup options below until cloud sync ships.
          </div>
        </div>

        {/* LAST BACKUP STRIP */}
        <div style={{
          display:'flex', alignItems:'center', gap: 12, padding: '12px 14px', marginBottom: 18,
          background:'#fff', border:`1px solid ${ATX.rule}`, borderRadius: 12,
        }}>
          <div style={{
            width: 10, height: 10, borderRadius: 5, background: ATX.green, flexShrink: 0,
            boxShadow: `0 0 0 4px ${ATX.green}25`,
          }}/>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontFamily: ATX.sans, fontSize: 13, color: ATX.ink, fontWeight: 600 }}>
              Last backup
            </div>
            <div style={{ fontFamily: ATX.mono, fontSize: 11, color: ATX.muted, marginTop: 2 }}>
              {lastBackup.when} · {lastBackup.kind} · {lastBackup.size}
            </div>
          </div>
          <button style={chipBtn}>View all</button>
        </div>

        {/* EXPORT */}
        <ATXSettingsSection title="Backup">
          <ATXActionRow
            icon="route" hue={28}
            title="Export backup file"
            sub="Saves a .json with every trip, stop, photo URL, person, and fuel entry."
            cta="Export"
          />
          <ATXActionRow
            icon="sparkle" hue={200}
            title="Save to iCloud Drive"
            sub="Drops a backup in iCloud › Roadtrip. We&rsquo;ll skip if it&rsquo;s identical to the last one."
            cta="Save"
          />

          <div style={{ height: 1, background: ATX.rule, margin: '6px 0' }}/>

          <ATXToggleRow
            title="Auto-export after every save"
            sub="A backup file is written each time you add a trip, stop, charge, or fill-up."
            value={autoExport} onChange={setAutoExport}
          />
          <ATXToggleRow
            title={`Remind me every ${reminderDays} days`}
            sub="If you haven&rsquo;t backed up in a while, you&rsquo;ll see a banner on the map."
            value={reminder} onChange={setReminder}
          />
          {reminder && (
            <div style={{ padding: '4px 14px 12px' }}>
              <ATXSegment
                value={String(reminderDays)}
                onChange={(v) => setReminderDays(parseInt(v))}
                options={[
                  { value:'3',  label:'3d' },
                  { value:'7',  label:'7d' },
                  { value:'14', label:'2w' },
                  { value:'30', label:'30d' },
                ]}
              />
            </div>
          )}
        </ATXSettingsSection>

        {/* RESTORE */}
        <ATXSettingsSection title="Restore">
          <ATXActionRow
            icon="pin" hue={60}
            title="Import from file"
            sub="Pick a .json backup. Existing trips stay; duplicates are merged by ID."
            cta="Choose"
          />
          <ATXActionRow
            icon="people" hue={130}
            title="Restore from iCloud"
            sub="We&rsquo;ll show you backups newest-first and you pick one."
            cta="Browse"
          />
        </ATXSettingsSection>

        {/* BACKUP HISTORY */}
        <ATXSettingsSection title="Recent backups">
          <div style={{ padding: '4px 0' }}>
            {history.map((b, i) => (
              <div key={i} style={{
                display:'flex', alignItems:'center', gap: 12, padding:'10px 14px',
                borderTop: i === 0 ? 'none' : `1px solid ${ATX.rule}`,
              }}>
                <div style={{
                  fontFamily: ATX.mono, fontSize: 8.5, letterSpacing: 0.8, color: b.kind==='Manual' ? ATX.accent : ATX.muted,
                  padding: '3px 7px', borderRadius: 4, background: b.kind==='Manual' ? `${ATX.accent}15` : ATX.surface2,
                  textTransform:'uppercase', flexShrink: 0,
                }}>{b.kind}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontFamily: ATX.sans, fontSize: 13, color: ATX.ink, fontWeight: 500, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>
                    {b.label}
                  </div>
                  <div style={{ fontFamily: ATX.mono, fontSize: 10, color: ATX.muted, marginTop: 2 }}>
                    {b.when} · {b.size}
                  </div>
                </div>
                <button style={{ ...chipBtn, padding:'4px 8px', fontSize: 11 }}>Restore</button>
              </div>
            ))}
          </div>
        </ATXSettingsSection>

        {/* CLOUD SYNC — coming soon */}
        <div style={{
          padding: 16, borderRadius: 14, marginBottom: 18,
          background: `${ATX.accent}10`, border: `1px dashed ${ATX.accent}66`,
        }}>
          <div style={{ display:'flex', alignItems:'center', gap: 8, marginBottom: 6 }}>
            <Icon name="sparkle" size={16} stroke={ATX.accent}/>
            <div style={{ fontFamily: ATX.mono, fontSize: 10, letterSpacing: 1.4, color: ATX.accent2, textTransform:'uppercase', fontWeight: 600 }}>
              Coming · cloud sync
            </div>
          </div>
          <div style={{ fontFamily: ATX.serif, fontSize: 19, color: ATX.ink, fontStyle:'italic', lineHeight: 1.25, marginBottom: 8 }}>
            Trips that follow you between phones — and stay safe if one breaks.
          </div>
          <div style={{ fontFamily: ATX.sans, fontSize: 12.5, color: ATX.ink2, lineHeight: 1.5, marginBottom: 12 }}>
            Sign in with an account, share trips with Kathleen, restore on any device. We&rsquo;ll email you when it&rsquo;s ready — promise we won&rsquo;t use the address for anything else.
          </div>
          <div style={{ display:'flex', gap: 8 }}>
            <ATXInput value={email} onChange={setEmail} placeholder="you@email.com" type="email"/>
            <button style={{
              padding:'12px 16px', borderRadius: 12, border:'none',
              background: ATX.accent, color:'#fff', fontFamily: ATX.sans, fontSize: 13, fontWeight: 600, cursor:'pointer',
              whiteSpace:'nowrap',
            }}>Notify me</button>
          </div>
        </div>

        {/* DANGER */}
        <ATXSettingsSection title="Danger zone" tone="danger">
          <button onClick={() => setShowReset(true)} style={{
            display:'flex', alignItems:'center', justifyContent:'space-between', width:'100%',
            padding:'14px 16px', border:'none', background:'transparent', cursor:'pointer',
            textAlign:'left',
          }}>
            <div>
              <div style={{ fontFamily: ATX.sans, fontSize: 14, color: '#b1502d', fontWeight: 600 }}>Reset all data</div>
              <div style={{ fontFamily: ATX.sans, fontSize: 12, color: ATX.muted, marginTop: 2 }}>Deletes every trip on this device. Doesn&rsquo;t touch your backup files.</div>
            </div>
            <Icon name="chevron-down" size={18} stroke="#b1502d" strokeWidth={2} />
          </button>
        </ATXSettingsSection>

        <div style={{ marginTop: 8, fontFamily: ATX.mono, fontSize: 10, color: ATX.muted, letterSpacing: 0.5, textAlign:'center' }}>
          v0.1 · Roadtrip Map · Local prototype build
        </div>
      </div>

      {showReset && <ATXResetDialog onCancel={() => setShowReset(false)} onConfirm={() => setShowReset(false)}/>}
    </ATXScreen>
  );
}

function ATXSettingsSection({ title, tone, children }) {
  const danger = tone === 'danger';
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{
        fontFamily: ATX.mono, fontSize: 9.5, letterSpacing: 1.4,
        color: danger ? '#b1502d' : ATX.muted, textTransform:'uppercase', marginBottom: 8, paddingLeft: 4,
      }}>{title}</div>
      <div style={{
        background:'#fff', borderRadius: 14,
        border: `1px solid ${danger ? '#e8c1b1' : ATX.rule}`,
        overflow:'hidden',
      }}>{children}</div>
    </div>
  );
}

function ATXActionRow({ icon, hue, title, sub, cta }) {
  return (
    <div style={{
      display:'flex', alignItems:'center', gap: 12, padding:'12px 14px',
      borderBottom: `1px solid ${ATX.rule}`,
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: 10, flexShrink: 0,
        background: `oklch(0.94 0.04 ${hue})`, color: `oklch(0.45 0.12 ${hue})`,
        display:'flex', alignItems:'center', justifyContent:'center',
      }}>
        <Icon name={icon} size={18} stroke={`oklch(0.45 0.12 ${hue})`}/>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: ATX.sans, fontSize: 14, color: ATX.ink, fontWeight: 600 }}>{title}</div>
        <div style={{ fontFamily: ATX.sans, fontSize: 11.5, color: ATX.muted, marginTop: 2, lineHeight: 1.4 }}>{sub}</div>
      </div>
      <button style={{
        padding:'8px 14px', borderRadius: 10, border:`1px solid ${ATX.rule}`,
        background: ATX.surface, color: ATX.ink, fontFamily: ATX.sans, fontSize: 12.5, fontWeight: 600, cursor:'pointer',
        flexShrink: 0,
      }}>{cta}</button>
    </div>
  );
}

function ATXToggleRow({ title, sub, value, onChange }) {
  return (
    <div style={{
      display:'flex', alignItems:'center', gap: 12, padding:'14px 14px',
      borderBottom: `1px solid ${ATX.rule}`,
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: ATX.sans, fontSize: 14, color: ATX.ink, fontWeight: 600 }}>{title}</div>
        <div style={{ fontFamily: ATX.sans, fontSize: 11.5, color: ATX.muted, marginTop: 2, lineHeight: 1.4 }}>{sub}</div>
      </div>
      <button onClick={() => onChange(!value)} style={{
        width: 46, height: 28, borderRadius: 14, border:'none', cursor:'pointer', flexShrink: 0,
        background: value ? ATX.accent : ATX.rule, position:'relative', transition:'background .2s',
      }}>
        <div style={{
          position:'absolute', top: 2, left: value ? 20 : 2, width: 24, height: 24,
          borderRadius: 12, background: '#fff', boxShadow: '0 1px 2px rgba(0,0,0,0.2)', transition:'left .2s',
        }}/>
      </button>
    </div>
  );
}

// ─── Backup-overdue banner (used on Map) ──────────────────────
function ATXBackupBanner({ days = 9, onBackup, onDismiss }) {
  return (
    <div style={{
      position:'absolute', left: 12, right: 12, top: 110, zIndex: 9,
      background:'rgba(28,25,23,0.92)', backdropFilter:'blur(14px)',
      borderRadius: 14, padding:'12px 14px',
      display:'flex', alignItems:'center', gap: 12, color:'#faf6ef',
      border:'1px solid rgba(201,100,66,0.4)',
      boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
    }}>
      <div style={{
        width: 32, height: 32, borderRadius: 10, flexShrink: 0,
        background: `${ATX.accent}30`, color: ATX.accent,
        display:'flex', alignItems:'center', justifyContent:'center',
        border: `1px solid ${ATX.accent}55`,
      }}>
        <Icon name="sparkle" size={16} stroke={ATX.accent}/>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: ATX.sans, fontSize: 13, fontWeight: 600 }}>
          Backup overdue · {days} days
        </div>
        <div style={{ fontFamily: ATX.sans, fontSize: 11.5, color:'rgba(250,246,239,0.7)', marginTop: 1 }}>
          You&rsquo;ve added 3 stops since the last save.
        </div>
      </div>
      <button onClick={onBackup} style={{
        padding:'7px 12px', borderRadius: 8, border:'none',
        background: ATX.accent, color:'#fff', fontFamily: ATX.sans, fontSize: 12, fontWeight: 600, cursor:'pointer',
      }}>Back up</button>
      <button onClick={onDismiss} aria-label="Dismiss" style={{
        width: 28, height: 28, borderRadius: 6, border:'none', background:'transparent', cursor:'pointer',
        display:'flex', alignItems:'center', justifyContent:'center',
      }}>
        <Icon name="close" size={14} stroke="rgba(250,246,239,0.6)"/>
      </button>
    </div>
  );
}

// ─── Reset confirmation dialog ────────────────────────────────
function ATXResetDialog({ onCancel, onConfirm }) {
  const [text, setText] = React.useState('');
  const ok = text.trim().toUpperCase() === 'DELETE';
  return (
    <div onClick={onCancel} style={{
      position:'absolute', inset:0, zIndex: 60,
      background:'rgba(28,25,23,0.6)', backdropFilter:'blur(4px)',
      display:'flex', alignItems:'center', justifyContent:'center', padding: 20,
    }}>
      <div onClick={(e)=>e.stopPropagation()} style={{
        background: ATX.surface, borderRadius: 18, padding: 22, width: '100%', maxWidth: 340,
        border:`1px solid ${ATX.rule}`,
        boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
      }}>
        <div style={{
          width: 44, height: 44, borderRadius: 22, background: '#fce4d8',
          display:'flex', alignItems:'center', justifyContent:'center', marginBottom: 14,
        }}>
          <Icon name="close" size={22} stroke="#b1502d" strokeWidth={2.2}/>
        </div>
        <div style={{ fontFamily: ATX.serif, fontSize: 24, color: ATX.ink, fontStyle:'italic', lineHeight: 1.15 }}>
          Delete every trip?
        </div>
        <div style={{ fontFamily: ATX.sans, fontSize: 13, color: ATX.ink2, lineHeight: 1.5, marginTop: 8 }}>
          This permanently removes <strong>{(window.TRIPS||[]).length} trips</strong>, their stops, photos, and fuel entries from this device. Your backup files are not touched.
        </div>
        <div style={{ marginTop: 16 }}>
          <div style={{ fontFamily: ATX.mono, fontSize: 9.5, letterSpacing: 1.2, color: ATX.muted, textTransform:'uppercase', marginBottom: 6 }}>
            Type DELETE to confirm
          </div>
          <ATXInput value={text} onChange={setText} placeholder="DELETE"/>
        </div>
        <div style={{ display:'flex', gap: 10, marginTop: 18 }}>
          <button onClick={onCancel} style={{
            flex: 1, padding:'12px 0', borderRadius: 12, border:`1px solid ${ATX.rule}`,
            background:'#fff', color: ATX.ink, fontFamily: ATX.sans, fontSize: 14, fontWeight: 600, cursor:'pointer',
          }}>Keep them</button>
          <button onClick={ok ? onConfirm : undefined} disabled={!ok} style={{
            flex: 1, padding:'12px 0', borderRadius: 12, border:'none',
            background: ok ? '#b1502d' : '#d6c2b3', color:'#fff',
            fontFamily: ATX.sans, fontSize: 14, fontWeight: 600,
            cursor: ok ? 'pointer' : 'not-allowed',
          }}>Delete all</button>
        </div>
      </div>
    </div>
  );
}

