// Direction 2 — "Atlas"
// Structured, topographic, slightly more "engineered" feel. Still warm/Claude-aware
// but with a darker map (deep cream/slate), prominent type, contoured map.
// Uses a small monospace-leaning numeric system + Inter for UI.

const AT = {
  bg:      '#1c1917',     // app behind sheet
  surface: '#faf6ef',     // cream sheet
  surface2:'#efe8db',
  ink:     '#1a1612',
  ink2:    '#4a4239',
  muted:   '#857a6b',
  rule:    '#e2d8c4',
  accent:  '#c96442',     // Claude terra
  accent2: '#a04d2e',
  green:   '#6d8351',
  blue:    '#4a6e7e',
  // Map palette (terrain feel)
  mapBg:   '#1f2a2e',
  contour: 'rgba(228,210,170,0.08)',
  contour2:'rgba(228,210,170,0.18)',
  water:   '#16252a',
  serif:   "'Instrument Serif', 'Iowan Old Style', Georgia, serif",
  sans:    "'Inter', -apple-system, system-ui, sans-serif",
  mono:    "'JetBrains Mono', ui-monospace, Menlo, monospace",
};

// ─── Topographic map ──────────────────────────────────────────
function ATMap({ trips, selectedId, onSelect, zoom, onZoomChange }) {
  const W = 402, H = 874;
  return (
    <div style={{
      position: 'absolute', inset: 0, overflow: 'hidden', background: AT.mapBg,
    }}>
      <div style={{
        position:'absolute', inset:0,
        transform: `scale(${zoom})`, transformOrigin:'50% 50%',
        transition: 'transform 0.45s cubic-bezier(0.2,0.8,0.2,1)',
      }}>
        <svg viewBox="0 0 402 874" width={W} height={H} style={{ display:'block' }}>
          <defs>
            <radialGradient id="at-vignette" cx="50%" cy="40%" r="70%">
              <stop offset="0" stopColor="rgba(60,80,80,0.6)"/>
              <stop offset="1" stopColor="rgba(0,0,0,0.5)"/>
            </radialGradient>
          </defs>
          <rect width="402" height="874" fill="url(#at-vignette)"/>

          {/* Concentric topographic contours */}
          <g fill="none" strokeWidth="0.7">
            {Array.from({ length: 18 }).map((_, i) => {
              const r = 50 + i * 28;
              return (
                <ellipse key={i} cx="220" cy="430" rx={r} ry={r * 0.78}
                  stroke={i % 4 === 0 ? AT.contour2 : AT.contour}/>
              );
            })}
            {Array.from({ length: 12 }).map((_, i) => {
              const r = 30 + i * 22;
              return (
                <ellipse key={'b'+i} cx="80" cy="200" rx={r} ry={r * 0.7}
                  stroke={i % 4 === 0 ? AT.contour2 : AT.contour}/>
              );
            })}
            {Array.from({ length: 14 }).map((_, i) => {
              const r = 30 + i * 25;
              return (
                <ellipse key={'c'+i} cx="340" cy="700" rx={r} ry={r * 0.85}
                  stroke={i % 4 === 0 ? AT.contour2 : AT.contour}/>
              );
            })}
          </g>

          {/* River */}
          <g fill="none" stroke={AT.water} strokeWidth="6" strokeLinecap="round" opacity="0.9">
            <path d="M -10,180 C 80,220 150,300 200,400 C 260,520 300,640 410,720"/>
          </g>
          <g fill="none" stroke="rgba(120,160,170,0.25)" strokeWidth="0.6">
            <path d="M -10,178 C 80,218 150,298 200,398 C 260,518 300,638 410,718"/>
            <path d="M -10,182 C 80,222 150,302 200,402 C 260,522 300,642 410,722"/>
          </g>

          {/* Faint grid */}
          <g stroke="rgba(228,210,170,0.05)" strokeWidth="0.5">
            {Array.from({length: 9}).map((_,i)=> <line key={'h'+i} x1="0" x2="402" y1={i*100} y2={i*100}/>)}
            {Array.from({length: 5}).map((_,i)=> <line key={'v'+i} y1="0" y2="874" x1={i*100} x2={i*100}/>)}
          </g>

          {/* Coordinate ticks */}
          <g fontFamily={AT.mono} fontSize="8" fill="rgba(228,210,170,0.35)">
            <text x="8" y="22">35°02&prime;N</text>
            <text x="8" y="860">85°18&prime;W</text>
          </g>
        </svg>
      </div>

      {/* Pins layer (also scaled) */}
      <div style={{
        position:'absolute', inset:0,
        transform: `scale(${zoom})`, transformOrigin:'50% 50%',
        transition: 'transform 0.45s cubic-bezier(0.2,0.8,0.2,1)', pointerEvents:'none',
      }}>
        {trips.map(t => (
          <ATPin key={t.id} trip={t} selected={selectedId===t.id} onClick={() => onSelect(t.id)}/>
        ))}
      </div>

      {/* Map controls */}
      <div style={{
        position:'absolute', right: 12, top: 110, display:'flex', flexDirection:'column', gap: 8,
      }}>
        <ATGlassBtn onClick={() => onZoomChange(Math.min(2.4, zoom + 0.3))}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>
        </ATGlassBtn>
        <ATGlassBtn onClick={() => onZoomChange(Math.max(0.8, zoom - 0.3))}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M5 12h14"/></svg>
        </ATGlassBtn>
      </div>
    </div>
  );
}
function ATGlassBtn({ children, onClick }) {
  return (
    <button onClick={onClick} style={{
      width: 38, height: 38, borderRadius: 12, border: '1px solid rgba(255,255,255,0.15)',
      background: 'rgba(20,30,30,0.5)', backdropFilter: 'blur(12px)',
      display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer',
    }}>{children}</button>
  );
}

function ATPin({ trip, selected, onClick }) {
  const W = 402, H = 874;
  const x = trip.pin.x * W, y = trip.pin.y * H * 0.75 + 100;
  return (
    <button onClick={onClick} style={{
      position:'absolute', left: x, top: y, transform: 'translate(-50%, -50%)',
      border:'none', background: 'transparent', padding: 0, cursor:'pointer',
      pointerEvents:'auto',
    }}>
      <div style={{ position:'relative', width: 44, height: 44 }}>
        {/* Pulse */}
        {selected && <div style={{
          position:'absolute', inset:-8, borderRadius:'50%',
          border:`1px solid ${trip.color}`, animation: 'atPulse 1.6s ease-out infinite',
        }}/>}
        {/* Outer ring */}
        <div style={{
          position:'absolute', inset:0, borderRadius:'50%',
          background: 'rgba(255,255,255,0.92)',
          boxShadow: selected
            ? `0 0 0 3px ${trip.color}, 0 6px 18px rgba(0,0,0,0.5)`
            : '0 2px 8px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,0,0,0.2)',
          transform: selected ? 'scale(1.05)' : 'scale(1)',
          transition: 'transform .25s, box-shadow .25s',
        }}/>
        {/* Inner dot */}
        <div style={{
          position:'absolute', inset: 6, borderRadius:'50%',
          background: trip.color,
        }}/>
        {/* Label below */}
        <div style={{
          position:'absolute', top: 'calc(100% + 6px)', left:'50%', transform:'translateX(-50%)',
          fontFamily: AT.mono, fontSize: 10, color: '#fff', letterSpacing: 1,
          textTransform:'uppercase', whiteSpace:'nowrap',
          textShadow:'0 1px 3px rgba(0,0,0,0.7)',
          opacity: selected ? 1 : 0.85,
        }}>{trip.title}</div>
      </div>
    </button>
  );
}

// ─── Top status / search bar ──────────────────────────────────
function ATTopBar({ onSettings }) {
  return (
    <div style={{
      position:'absolute', top: 50, left: 12, right: 12, zIndex: 5,
      display:'flex', gap: 8, alignItems:'stretch',
    }}>
      <div style={{
        flex: 1,
        background: 'rgba(20,25,25,0.55)', backdropFilter: 'blur(14px)',
        borderRadius: 14, padding: '10px 14px', display:'flex', alignItems:'center', gap: 10,
        border: '1px solid rgba(255,255,255,0.12)',
      }}>
        <Icon name="search" size={16} stroke="rgba(255,255,255,0.7)"/>
        <div style={{ flex: 1, fontFamily: AT.sans, fontSize: 13, color: 'rgba(255,255,255,0.65)' }}>
          Search trips, places, people&hellip;
        </div>
        <div style={{
          fontFamily: AT.mono, fontSize: 9, letterSpacing: 1, color:'rgba(255,255,255,0.5)',
          border: '1px solid rgba(255,255,255,0.18)', padding: '2px 6px', borderRadius: 4,
        }}>3 PINS</div>
      </div>
      <button onClick={onSettings} aria-label="Settings" style={{
        width: 44, flexShrink: 0, borderRadius: 14,
        background:'rgba(20,25,25,0.55)', border: '1px solid rgba(255,255,255,0.12)',
        backdropFilter:'blur(14px)', cursor:'pointer',
        display:'flex', alignItems:'center', justifyContent:'center', padding: 0,
      }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="3"/>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h0a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h0a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v0a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
        </svg>
      </button>
    </div>
  );
}

// ─── Bottom sheet (collapsible trip list) ─────────────────────
function ATBottomSheet({ trips, onSelect, selectedId }) {
  return (
    <div style={{
      position:'absolute', left: 0, right: 0, bottom: 0, zIndex: 6,
      background: AT.surface, borderTopLeftRadius: 22, borderTopRightRadius: 22,
      paddingBottom: 26, boxShadow: '0 -10px 40px rgba(0,0,0,0.4)',
      maxHeight: 230, overflow:'hidden',
    }}>
      <div style={{ width: 40, height: 4, borderRadius: 2, background: AT.rule,
        margin: '8px auto 0' }}/>
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between',
        padding: '10px 18px 8px' }}>
        <div>
          <div style={{ fontFamily: AT.mono, fontSize: 9.5, letterSpacing: 1.4, color: AT.muted, textTransform: 'uppercase' }}>
            Atlas · 2024 — 2026
          </div>
          <div style={{ fontFamily: AT.serif, fontSize: 26, color: AT.ink, lineHeight: 1.05, fontStyle:'italic', marginTop: 2 }}>
            Recent trips
          </div>
        </div>
        <div style={{ fontFamily: AT.mono, fontSize: 10, color: AT.muted, letterSpacing: 1 }}>
          ${trips.reduce((s,t)=> s+t.costs.total, 0).toLocaleString()} TOTAL
        </div>
      </div>

      <div style={{ display:'flex', gap: 10, padding: '4px 14px 14px', overflowX: 'auto' }}>
        {trips.map(t => {
          const active = t.id === selectedId;
          return (
            <button key={t.id} onClick={() => onSelect(t.id)} style={{
              flex: '0 0 auto', width: 168, padding: 12, borderRadius: 14,
              border: `1px solid ${active ? t.color : AT.rule}`,
              background: active ? `${t.color}10` : '#fff',
              cursor:'pointer', textAlign:'left',
              boxShadow: active ? `0 4px 14px ${t.color}30` : '0 1px 0 rgba(60,40,20,0.04)',
              transition: 'all .2s',
            }}>
              <div style={{ display:'flex', alignItems:'center', gap: 6, marginBottom: 6 }}>
                <div style={{ width: 8, height: 8, borderRadius: 4, background: t.color }}/>
                <div style={{ fontFamily: AT.mono, fontSize: 9, color: AT.muted, letterSpacing: 1, textTransform:'uppercase' }}>
                  {t.state}
                </div>
              </div>
              <div style={{ fontFamily: AT.serif, fontSize: 19, color: AT.ink, lineHeight: 1.05, fontStyle:'italic' }}>{t.title}</div>
              <div style={{ fontFamily: AT.sans, fontSize: 11, color: AT.muted, marginTop: 4 }}>{t.dates.split(',')[0]}</div>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginTop: 8 }}>
                <div style={{ fontFamily: AT.serif, fontSize: 16, color: AT.ink, fontStyle:'italic' }}>${t.costs.total}</div>
                <div style={{ fontFamily: AT.mono, fontSize: 9.5, color: AT.muted }}>{t.miles}mi · {t.days}d</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Detail sheet (full overlay) ──────────────────────────────
function ATDetail({ trip, onClose, page, setPage, onLogFuel, onAddStop, onAddPerson }) {
  if (!trip) return null;
  const tabs = ['Stay', 'Costs', 'Fuel', 'Photos', 'Crew'];
  return (
    <div style={{
      position:'absolute', inset: 0, zIndex: 20, background: AT.surface,
      animation: 'atSlideUp .4s cubic-bezier(.2,.8,.2,1)',
      display:'flex', flexDirection:'column', overflow: 'hidden',
    }}>
      {/* Hero */}
      <div style={{
        position:'relative', height: 280, overflow:'hidden',
        background: `linear-gradient(180deg, ${trip.color}40 0%, ${trip.color}10 100%), ${AT.mapBg}`,
      }}>
        {/* Mini contour */}
        <svg viewBox="0 0 402 280" width="100%" height="100%" style={{ position:'absolute', inset:0 }}>
          {Array.from({length: 10}).map((_,i)=>(
            <ellipse key={i} cx="201" cy="140" rx={40+i*22} ry={28+i*16}
              fill="none" stroke="rgba(255,250,235,0.10)" strokeWidth="0.7"/>
          ))}
          <circle cx="201" cy="140" r="6" fill={trip.color} stroke="#fff" strokeWidth="2"/>
        </svg>
        {/* close + status */}
        <button onClick={onClose} style={{
          position:'absolute', top: 56, left: 14, width: 36, height: 36, borderRadius: 18,
          border: '1px solid rgba(255,255,255,0.2)', background:'rgba(20,25,25,0.5)',
          backdropFilter:'blur(12px)', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer',
        }}>
          <Icon name="close" size={16} stroke="#fff"/>
        </button>
        <div style={{
          position:'absolute', top: 60, right: 14,
          fontFamily: AT.mono, fontSize: 9.5, letterSpacing: 1.4,
          color: '#fff', textTransform:'uppercase',
          background:'rgba(20,25,25,0.5)', padding: '6px 10px', borderRadius: 8,
          border: '1px solid rgba(255,255,255,0.18)', backdropFilter:'blur(12px)',
        }}>
          ◦ {trip.pin.x.toFixed(2)}, {trip.pin.y.toFixed(2)}
        </div>
        <div style={{
          position:'absolute', left: 18, right: 18, bottom: 16, color: '#fff',
        }}>
          <div style={{ fontFamily: AT.mono, fontSize: 10, letterSpacing: 1.4, opacity: 0.85, textTransform: 'uppercase' }}>
            {trip.state}
          </div>
          <div style={{ fontFamily: AT.serif, fontSize: 44, lineHeight: 1, marginTop: 4, fontStyle:'italic' }}>
            {trip.title}
          </div>
          <div style={{ display:'flex', gap: 14, marginTop: 10, fontFamily: AT.sans, fontSize: 12, opacity: 0.92 }}>
            <span>{trip.dates}</span>
            <span>·</span>
            <span>{trip.days} days</span>
            <span>·</span>
            <span>{trip.miles} mi</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display:'flex', borderBottom: `1px solid ${AT.rule}`, background: AT.surface }}>
        {tabs.map(t => {
          const active = page === t;
          return (
            <button key={t} onClick={() => setPage(t)} style={{
              flex: 1, padding: '13px 0', border:'none', background:'transparent',
              fontFamily: AT.sans, fontSize: 12.5, fontWeight: active ? 600 : 500,
              color: active ? AT.ink : AT.muted, cursor:'pointer',
              borderBottom: active ? `2px solid ${trip.color}` : '2px solid transparent',
              marginBottom: -1, letterSpacing: 0.2,
            }}>{t}</button>
          );
        })}
      </div>

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {page === 'Stay'   && <ATStay trip={trip} onAddStop={onAddStop}/>}
        {page === 'Costs'  && <ATCosts trip={trip}/>}
        {page === 'Fuel'   && <ATFuelTab trip={trip} onLogFuel={onLogFuel}/>}
        {page === 'Photos' && <ATPhotos trip={trip}/>}
        {page === 'Crew'   && <ATCrew trip={trip} onAddPerson={onAddPerson}/>}
      </div>
    </div>
  );
}

function ATFuelTab({ trip, onLogFuel }) {
  const fuel = trip.fuel || [];
  const totalSpent = fuel.reduce((s,c)=> s + c.amount, 0);
  const charges = fuel.filter(f => f.kind === 'supercharger');
  const gas = fuel.filter(f => f.kind === 'gas');
  return (
    <div style={{ padding: '20px 18px 80px' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom: 18 }}>
        <div>
          <div style={{ fontFamily: AT.mono, fontSize: 10, letterSpacing: 1.4, color: AT.muted, textTransform:'uppercase' }}>Energy spent</div>
          <div style={{ fontFamily: AT.serif, fontSize: 36, color: AT.ink, fontStyle:'italic', lineHeight: 1 }}>${totalSpent.toFixed(0)}</div>
        </div>
        <button onClick={onLogFuel} style={{
          padding:'8px 14px', borderRadius: 10, border:`1px solid ${trip.color}`,
          background: `${trip.color}10`, color: trip.color, fontFamily: AT.sans, fontSize: 12.5, fontWeight: 600, cursor:'pointer',
        }}>Open log →</button>
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap: 8 }}>
        {[...charges, ...gas].map(c => (
          <div key={c.id} style={{
            display:'flex', alignItems:'center', gap: 12, padding:'12px 14px',
            background:'#fff', border:`1px solid ${AT.rule}`, borderRadius: 12,
          }}>
            <div style={{
              width: 34, height: 34, borderRadius: 10, flexShrink: 0,
              background: c.kind==='supercharger' ? '#1c1917' : AT.green,
              display:'flex', alignItems:'center', justifyContent:'center',
            }}>
              {c.kind==='supercharger' ? (
                <svg width="13" height="16" viewBox="0 0 16 20"><path d="M9 1L1 11h6l-1 8 8-10H8l1-8z" fill="#fff"/></svg>
              ) : <Icon name="gas" size={16} stroke="#fff"/>}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontFamily: AT.serif, fontSize: 16, color: AT.ink, fontStyle:'italic', lineHeight: 1.1 }}>{c.name}</div>
              <div style={{ fontFamily: AT.mono, fontSize: 10, color: AT.muted, marginTop: 3, letterSpacing: 0.4 }}>
                {c.when} · {c.kind==='supercharger' ? `${c.kWh}kWh` : `${c.gal}gal · $${c.ppg}/gal`}
              </div>
            </div>
            <div style={{ fontFamily: AT.serif, fontSize: 17, color: AT.ink, fontStyle:'italic' }}>${c.amount.toFixed(2)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ATStay({ trip, onAddStop }) {
  return (
    <div style={{ padding: '20px 18px 80px' }}>
      <p style={{ fontFamily: AT.serif, fontSize: 19, color: AT.ink, lineHeight: 1.4, fontStyle:'italic', margin:'0 0 22px' }}>
        &ldquo;{trip.blurb}&rdquo;
      </p>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap: 10, marginBottom: 22 }}>
        <ATStat label="Total" value={`$${trip.costs.total.toLocaleString()}`} accent={trip.color}/>
        <ATStat label="Days" value={trip.days}/>
        <ATStat label="Distance" value={`${trip.miles}mi`}/>
        <ATStat label="$ / day" value={`$${Math.round(trip.costs.total/trip.days)}`}/>
      </div>

      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 10 }}>
        <div style={{ fontFamily: AT.mono, fontSize: 10, letterSpacing: 1.4, color: AT.muted, textTransform: 'uppercase' }}>
          Itinerary · {trip.stops.length} stops
        </div>
        {onAddStop && <button onClick={onAddStop} style={{
          padding:'5px 10px', borderRadius: 999, border:`1px solid ${AT.rule}`, background:'#fff',
          fontFamily: AT.sans, fontSize: 11.5, fontWeight: 500, color: AT.ink2, cursor:'pointer',
        }}>+ Stop</button>}
      </div>
      <div style={{ position: 'relative', paddingLeft: 22 }}>
        <div style={{ position: 'absolute', left: 6, top: 6, bottom: 6, width: 2, background: AT.rule }}/>
        {trip.stops.map((s, i) => (
          <div key={i} style={{ marginBottom: 16, position: 'relative' }}>
            <div style={{
              position: 'absolute', left: -22, top: 4, width: 14, height: 14, borderRadius: 7,
              background: '#fff', border: `2px solid ${trip.color}`,
            }}/>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline' }}>
              <div style={{ fontFamily: AT.serif, fontSize: 17, color: AT.ink, fontStyle: 'italic' }}>{s.name}</div>
              <div style={{ fontFamily: AT.mono, fontSize: 9.5, color: AT.muted, letterSpacing: 0.5 }}>{s.day}</div>
            </div>
            <div style={{ fontFamily: AT.mono, fontSize: 10, color: trip.color, marginTop: 2, letterSpacing: 1, textTransform:'uppercase' }}>{s.type}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
function ATStat({ label, value, accent }) {
  return (
    <div style={{
      background: '#fff', border: `1px solid ${AT.rule}`, borderRadius: 12, padding: '12px 14px',
      borderLeft: accent ? `3px solid ${accent}` : `1px solid ${AT.rule}`,
    }}>
      <div style={{ fontFamily: AT.mono, fontSize: 9, letterSpacing: 1.2, color: AT.muted, textTransform: 'uppercase' }}>{label}</div>
      <div style={{ fontFamily: AT.serif, fontSize: 24, color: AT.ink, marginTop: 2, fontStyle:'italic' }}>{value}</div>
    </div>
  );
}

function ATCosts({ trip }) {
  const total = trip.costs.total;
  return (
    <div style={{ padding: '20px 18px 80px' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom: 18 }}>
        <div>
          <div style={{ fontFamily: AT.mono, fontSize: 10, letterSpacing: 1.4, color: AT.muted, textTransform: 'uppercase' }}>Total</div>
          <div style={{ fontFamily: AT.serif, fontSize: 44, color: AT.ink, lineHeight: 1, fontStyle:'italic' }}>
            ${total.toLocaleString()}
          </div>
        </div>
        <div style={{ fontFamily: AT.mono, fontSize: 11, color: AT.ink2, textAlign:'right' }}>
          <div>${Math.round(total / trip.days)}/day</div>
          <div style={{ color: AT.muted, marginTop: 2 }}>${Math.round(total / trip.people.length)}/pp</div>
        </div>
      </div>

      {/* Stacked bar */}
      <div style={{ display:'flex', height: 10, borderRadius: 5, overflow:'hidden', marginBottom: 8, border:`1px solid ${AT.rule}` }}>
        {trip.costs.breakdown.map((c, i) => (
          <div key={c.key} style={{
            width: `${(c.amount/total)*100}%`,
            background: `oklch(${0.72 - i*0.04} 0.10 ${30 + i*30})`,
          }}/>
        ))}
      </div>
      <div style={{ display:'flex', justifyContent:'space-between', fontFamily: AT.mono, fontSize: 9, color: AT.muted, marginBottom: 18 }}>
        <span>0</span><span>${total.toLocaleString()}</span>
      </div>

      <div style={{ display:'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {trip.costs.breakdown.map((c, i) => (
          <div key={c.key} style={{
            background: '#fff', border: `1px solid ${AT.rule}`, borderRadius: 14,
            padding: '12px 12px',
          }}>
            <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 8 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 10,
                background: `oklch(0.96 0.02 ${30 + i*30})`,
                color: `oklch(0.45 0.12 ${30 + i*30})`,
                display:'flex', alignItems:'center', justifyContent:'center',
              }}>
                <Icon name={c.icon} size={16} stroke={`oklch(0.45 0.12 ${30 + i*30})`}/>
              </div>
              <div style={{ fontFamily: AT.mono, fontSize: 10, color: AT.muted, letterSpacing: 0.5 }}>
                {Math.round(c.amount / total * 100)}%
              </div>
            </div>
            <div style={{ fontFamily: AT.sans, fontSize: 12, color: AT.muted, fontWeight: 500 }}>{c.label}</div>
            <div style={{ fontFamily: AT.serif, fontSize: 22, color: AT.ink, fontStyle:'italic', marginTop: 1 }}>${c.amount}</div>
            <div style={{ fontFamily: AT.sans, fontSize: 10.5, color: AT.muted, marginTop: 4, lineHeight: 1.3 }}>{c.sub}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ATPhotos({ trip }) {
  return (
    <div style={{ padding: '14px 14px 80px' }}>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap: 3 }}>
        {trip.photos.map(p => (
          <div key={p.id} style={{
            aspectRatio:'1/1', borderRadius: 2, position:'relative', overflow:'hidden',
            background: `linear-gradient(135deg, oklch(0.74 0.10 ${p.hue}), oklch(0.55 0.12 ${p.hue+40}))`,
          }}>
            <div style={{ position:'absolute', inset:0,
              background:'repeating-linear-gradient(45deg, rgba(0,0,0,0.05) 0 2px, transparent 2px 8px)' }}/>
          </div>
        ))}
      </div>
    </div>
  );
}

function ATCrew({ trip, onAddPerson }) {
  const initials = (n) => n.split(' ').map(w => w[0]).slice(0,2).join('');
  return (
    <div style={{ padding: '20px 18px 80px' }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom: 12 }}>
        <div style={{ fontFamily: AT.mono, fontSize: 10, letterSpacing: 1.4, color: AT.muted, textTransform: 'uppercase' }}>
          Roster · {trip.people.length}
        </div>
        {onAddPerson && <button onClick={onAddPerson} style={{
          padding:'5px 10px', borderRadius: 999, border:`1px solid ${AT.rule}`, background:'#fff',
          fontFamily: AT.sans, fontSize: 11.5, fontWeight: 500, color: AT.ink2, cursor:'pointer',
        }}>+ Person</button>}
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap: 8 }}>
        {trip.people.map((p, i) => (
          <div key={p} style={{
            display:'flex', alignItems:'center', gap: 12, padding: '12px 14px',
            background:'#fff', border: `1px solid ${AT.rule}`, borderRadius: 14,
          }}>
            <div style={{
              width: 42, height: 42, borderRadius: 21,
              background: `${trip.color}20`, color: trip.color,
              display:'flex', alignItems:'center', justifyContent:'center',
              fontFamily: AT.serif, fontSize: 17, fontStyle:'italic',
              border: `1.5px solid ${trip.color}`,
            }}>{initials(p)}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: AT.serif, fontSize: 18, color: AT.ink, fontStyle: 'italic' }}>{p}</div>
              <div style={{ fontFamily: AT.mono, fontSize: 10, color: AT.muted, letterSpacing: 0.6, textTransform:'uppercase', marginTop: 2 }}>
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
  );
}

// ─── Atlas root ───────────────────────────────────────────────
function AtlasApp() {
  const [selectedId, setSelectedId] = React.useState(null);
  const [page, setPage] = React.useState('Stay');
  const [zoom, setZoom] = React.useState(1);

  // App-level navigation
  const [screen, setScreen] = React.useState('map');     // map | trips | stats | people | settings
  const [modal, setModal] = React.useState(null);
  const [showBackupBanner, setShowBackupBanner] = React.useState(true);

  const trip = TRIPS.find(t => t.id === selectedId);
  const select = (id) => { setSelectedId(id); setPage('Stay'); };
  const closeModal = () => setModal(null);
  const noop = () => closeModal();

  // Body for the current screen
  let body;
  if (screen === 'map') {
    body = (
      <>
        <ATMap trips={TRIPS} selectedId={selectedId} onSelect={select} zoom={zoom} onZoomChange={setZoom}/>
        <ATTopBar onSettings={() => setScreen('settings')}/>
        {showBackupBanner && !trip && (
          <window.ATXBackupBanner
            days={9}
            onBackup={() => { setShowBackupBanner(false); setScreen('settings'); }}
            onDismiss={() => setShowBackupBanner(false)}
          />
        )}
        <ATBottomSheet trips={TRIPS} onSelect={select} selectedId={selectedId}/>
        {trip && <ATDetail
          trip={trip} onClose={() => setSelectedId(null)} page={page} setPage={setPage}
          onLogFuel={() => setModal('fuellog')}
          onAddStop={() => setModal('addstop')}
          onAddPerson={() => setModal('person')}
        />}
      </>
    );
  } else if (screen === 'trips') {
    body = <window.ATXTripsList onPick={(id) => { setScreen('map'); select(id); }} onNew={() => setModal('newtrip')}/>;
  } else if (screen === 'stats') {
    body = <window.ATXStats onBack={() => setScreen('map')}/>;
  } else if (screen === 'people') {
    body = <window.ATXPeopleHub onAdd={() => setModal('person')}/>;
  } else if (screen === 'settings') {
    body = <window.ATXSettings onBack={() => setScreen('map')} onOpenProfile={() => setScreen('profile')}/>;
  } else if (screen === 'profile') {
    body = <window.ATXProfile onBack={() => setScreen('settings')}/>;
  }

  return (
    <div style={{ width: 402, height: 874, position:'relative', overflow:'hidden', fontFamily: AT.sans, background: AT.surface }}>
      <style>{`
        @keyframes atSlideUp { from { transform: translateY(40px); opacity: 0 } to { transform: none; opacity: 1 } }
        @keyframes atPulse {
          0% { transform: scale(1); opacity: 0.8 }
          100% { transform: scale(1.6); opacity: 0 }
        }
      `}</style>

      {body}

      {/* Tab bar — hidden when a full-screen trip detail or modal is open */}
      {!trip && !modal && (
        <window.ATXTabBar
          active={screen}
          onChange={setScreen}
          onCenterTap={() => setModal('addmenu')}
        />
      )}

      {/* Modals */}
      {modal === 'addmenu' && (
        <window.ATXAddMenu
          onClose={closeModal}
          onPick={(id) => {
            if (id === 'trip')   setModal('newtrip');
            else if (id === 'stop')   setModal('addstop');
            else if (id === 'charge') setModal('charge');
            else if (id === 'gas')    setModal('gas');
            else if (id === 'person') setModal('person');
            else if (id === 'photo')  setModal('addstop');
          }}
        />
      )}
      {modal === 'newtrip'  && <window.ATXNewTrip   onBack={closeModal} onSave={noop}/>}
      {modal === 'addstop'  && <window.ATXAddStop   onBack={closeModal} onSave={noop} trip={trip}/>}
      {modal === 'charge'   && <window.ATXAddCharging onBack={closeModal} onSave={noop} trip={trip}/>}
      {modal === 'gas'      && <window.ATXAddGas    onBack={closeModal} onSave={noop} trip={trip}/>}
      {modal === 'person'   && <window.ATXAddPerson onBack={closeModal} onSave={noop} trip={trip}/>}
      {modal === 'fuellog'  && trip && (
        <window.ATXFuelLog trip={trip} onBack={closeModal}
          onAddCharge={() => setModal('charge')}
          onAddGas={() => setModal('gas')}/>
      )}
    </div>
  );
}

window.AtlasApp = AtlasApp;
window.ATDetail = ATDetail;
window.ATMap = ATMap;
window.ATTopBar = ATTopBar;
window.ATBottomSheet = ATBottomSheet;
