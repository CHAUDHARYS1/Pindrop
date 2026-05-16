// Direction 1 — "Field Notes"
// Warm Claude-cream paper, Instrument Serif headlines, terracotta accents,
// scrapbook polaroid feel. Map is a soft watercolor tan.

const FN = {
  paper:  '#f4ede0',      // warm cream
  paper2: '#ece2cf',      // slightly deeper
  ink:    '#2a2520',      // warm near-black
  ink2:   '#5b524a',      // body
  muted:  '#8a7e70',
  rule:   '#d8ccb6',
  accent: '#c96442',      // Claude terracotta
  accent2:'#b1502d',
  green:  '#7a8c5c',
  gold:   '#b08a4a',
  water:  '#dfd9c8',
  land:   '#ead9b8',
  land2:  '#e2cd9e',
  serif:  "'Instrument Serif', 'Iowan Old Style', Georgia, serif",
  sans:   "'Inter', -apple-system, system-ui, sans-serif",
  mono:   "'JetBrains Mono', ui-monospace, Menlo, monospace",
};

// ─── Watercolor map ───────────────────────────────────────────
function FNMap({ trips, selectedId, onSelect, zoom, onZoomChange, panY = 0 }) {
  const W = 402, H = 520;
  return (
    <div style={{
      position: 'relative', width: W, height: H, overflow: 'hidden',
      background: FN.water,
    }}>
      {/* Paper grain */}
      <div style={{
        position: 'absolute', inset: 0,
        background:
          'radial-gradient(1200px 700px at 30% 20%, rgba(255,250,235,0.35), transparent 60%),' +
          'radial-gradient(900px 500px at 80% 80%, rgba(160,130,90,0.18), transparent 60%)',
        mixBlendMode: 'multiply',
      }}/>
      {/* Land mass — abstracted southeast US shape */}
      <div style={{
        position: 'absolute', inset: 0,
        transform: `scale(${zoom}) translate(0px, ${panY}px)`,
        transformOrigin: '50% 60%',
        transition: 'transform 0.45s cubic-bezier(0.2,0.8,0.2,1)',
      }}>
        <svg viewBox="0 0 402 520" width={W} height={H} style={{ display:'block' }}>
          <defs>
            <filter id="fn-rough" x="-5%" y="-5%" width="110%" height="110%">
              <feTurbulence baseFrequency="0.9" numOctaves="2" seed="3"/>
              <feDisplacementMap in="SourceGraphic" scale="2.5"/>
            </filter>
            <pattern id="fn-grain" width="3" height="3" patternUnits="userSpaceOnUse">
              <rect width="3" height="3" fill={FN.land}/>
              <circle cx="1" cy="1" r="0.4" fill="rgba(120,90,50,0.18)"/>
            </pattern>
          </defs>
          {/* Land */}
          <path
            d="M30,180 C60,140 110,130 150,150 C200,120 260,135 300,170 C350,160 380,200 380,240 C385,290 360,330 320,360 C300,400 250,430 200,440 C150,450 100,430 70,395 C40,360 20,310 25,260 C20,225 15,200 30,180 Z"
            fill="url(#fn-grain)" stroke="rgba(120,80,40,0.35)" strokeWidth="1.2"
            filter="url(#fn-rough)"
          />
          {/* Topo lines */}
          <g fill="none" stroke="rgba(120,80,40,0.18)" strokeWidth="0.8">
            <path d="M70,260 C120,240 200,250 290,265 C330,272 360,285 370,300" filter="url(#fn-rough)"/>
            <path d="M80,290 C140,275 220,285 300,300 C340,308 360,320 365,335" filter="url(#fn-rough)"/>
            <path d="M95,320 C160,310 230,318 290,330 C320,335 350,345 355,360" filter="url(#fn-rough)"/>
          </g>
          {/* Rivers */}
          <g fill="none" stroke="rgba(80,120,140,0.55)" strokeWidth="1.6" strokeLinecap="round">
            <path d="M120,170 C160,210 180,260 200,310 C220,360 250,390 290,400" filter="url(#fn-rough)"/>
            <path d="M260,180 C275,220 285,250 305,290" filter="url(#fn-rough)"/>
          </g>
          {/* State silhouettes (very faint) */}
          <g fill="none" stroke="rgba(80,55,30,0.25)" strokeWidth="0.6" strokeDasharray="1.5 2">
            <path d="M150,210 L260,210 L265,300 L155,310 Z"/>
            <path d="M260,210 L340,205 L345,290 L265,300 Z"/>
            <path d="M155,310 L265,300 L260,400 L160,395 Z"/>
          </g>
          {/* Compass */}
          <g transform="translate(346,72)">
            <circle r="20" fill="rgba(255,250,235,0.6)" stroke="rgba(80,55,30,0.3)" strokeWidth="0.8"/>
            <path d="M0,-14 L3,0 L0,14 L-3,0 Z" fill={FN.ink}/>
            <text y="-22" textAnchor="middle" fontFamily={FN.serif} fontSize="11" fill={FN.ink}>N</text>
          </g>
          {/* Scale */}
          <g transform="translate(28,490)" fontFamily={FN.mono} fontSize="8" fill={FN.ink2}>
            <line x1="0" y1="0" x2="60" y2="0" stroke={FN.ink2} strokeWidth="0.8"/>
            <line x1="0" y1="-3" x2="0" y2="3" stroke={FN.ink2} strokeWidth="0.8"/>
            <line x1="60" y1="-3" x2="60" y2="3" stroke={FN.ink2} strokeWidth="0.8"/>
            <text x="0" y="14">0</text>
            <text x="60" y="14" textAnchor="end">100 mi</text>
          </g>
        </svg>

        {/* Pins layer (in same transformed group) */}
        <div style={{ position: 'absolute', inset: 0 }}>
          {trips.map(t => (
            <FNPin key={t.id} trip={t} selected={selectedId===t.id}
                   onClick={() => onSelect(t.id)} W={W} H={H} />
          ))}
        </div>
      </div>

      {/* Zoom controls (outside transform, fixed) */}
      <div style={{
        position: 'absolute', right: 12, bottom: 16, display:'flex', flexDirection:'column',
        background: 'rgba(255,250,235,0.85)', borderRadius: 12, overflow:'hidden',
        boxShadow:'0 1px 2px rgba(60,40,20,0.1), 0 4px 12px rgba(60,40,20,0.08)',
        backdropFilter:'blur(8px)',
      }}>
        <button onClick={() => onZoomChange(Math.min(2.4, zoom + 0.3))} style={fnZoomBtn}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={FN.ink} strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>
        </button>
        <div style={{ height: 1, background: FN.rule }} />
        <button onClick={() => onZoomChange(Math.max(0.8, zoom - 0.3))} style={fnZoomBtn}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={FN.ink} strokeWidth="2"><path d="M5 12h14"/></svg>
        </button>
      </div>
    </div>
  );
}
const fnZoomBtn = {
  width: 36, height: 36, border: 'none', background: 'transparent',
  display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer',
};

// ─── Pin ──────────────────────────────────────────────────────
function FNPin({ trip, selected, onClick, W, H }) {
  const x = trip.pin.x * W, y = trip.pin.y * H;
  return (
    <button onClick={onClick} style={{
      position: 'absolute', left: x, top: y,
      transform: `translate(-50%, -100%) scale(${selected ? 1.15 : 1})`,
      transformOrigin: 'center bottom',
      transition: 'transform .25s cubic-bezier(.2,.8,.2,1)',
      border: 'none', background: 'transparent', cursor: 'pointer', padding: 0,
      filter: selected ? 'drop-shadow(0 4px 8px rgba(201,100,66,0.4))' : 'drop-shadow(0 2px 3px rgba(60,40,20,0.25))',
    }}>
      <svg width="34" height="42" viewBox="0 0 34 42">
        <path d="M17 41 C 17 41, 4 26, 4 16 C 4 8, 10 2, 17 2 C 24 2, 30 8, 30 16 C 30 26, 17 41, 17 41 Z"
              fill={trip.color} stroke="rgba(40,25,15,0.5)" strokeWidth="1.2"/>
        <circle cx="17" cy="15" r="5" fill="#f4ede0"/>
      </svg>
      {selected && (
        <div style={{
          position: 'absolute', left: '50%', top: '100%', transform: 'translate(-50%, -2px)',
          fontFamily: FN.serif, fontSize: 14, color: FN.ink, whiteSpace: 'nowrap',
          background: 'rgba(244,237,224,0.95)', padding: '2px 8px', borderRadius: 4,
          boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
        }}>{trip.title}</div>
      )}
    </button>
  );
}

// ─── Header (search + title) ──────────────────────────────────
function FNHeader({ count }) {
  return (
    <div style={{
      position: 'relative', zIndex: 10, padding: '54px 18px 12px',
      background: 'linear-gradient(to bottom, rgba(244,237,224,1) 0%, rgba(244,237,224,0.92) 70%, rgba(244,237,224,0) 100%)',
      pointerEvents: 'none',
    }}>
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', pointerEvents:'auto' }}>
        <div>
          <div style={{ fontFamily: FN.mono, fontSize: 10, letterSpacing: 1.4, color: FN.muted, textTransform: 'uppercase' }}>
            Field Notes · Vol. 03
          </div>
          <div style={{ fontFamily: FN.serif, fontSize: 32, color: FN.ink, lineHeight: 1, marginTop: 4, fontStyle: 'italic' }}>
            Where we&rsquo;ve been
          </div>
        </div>
        <div style={{
          fontFamily: FN.mono, fontSize: 11, color: FN.ink2, textAlign: 'right',
          border: `1px solid ${FN.rule}`, padding: '4px 8px', borderRadius: 6, background: 'rgba(255,250,235,0.6)',
        }}>
          <div style={{ fontSize: 18, fontFamily: FN.serif, fontStyle: 'italic', color: FN.ink, lineHeight: 1 }}>{count}</div>
          <div style={{ fontSize: 9, letterSpacing: 1, marginTop: 2 }}>TRIPS</div>
        </div>
      </div>
    </div>
  );
}

// ─── Bottom sheet stub (for swipe up) ─────────────────────────
function FNSheetHandle({ onTap }) {
  return (
    <button onClick={onTap} style={{
      position: 'absolute', left: 0, right: 0, bottom: 0,
      background: FN.paper, borderTop: `1px solid ${FN.rule}`,
      borderTopLeftRadius: 22, borderTopRightRadius: 22,
      padding: '10px 18px 22px', textAlign: 'left', border:'none',
      boxShadow: '0 -4px 24px rgba(60,40,20,0.08)',
      display:'flex', alignItems:'center', gap: 12, cursor:'pointer',
    }}>
      <div style={{ width: 36, height: 4, background: FN.rule, borderRadius: 2, position: 'absolute', top: 6, left: '50%', transform: 'translateX(-50%)' }}/>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: FN.mono, fontSize: 9, letterSpacing: 1.2, color: FN.muted, textTransform: 'uppercase' }}>All trips</div>
        <div style={{ fontFamily: FN.serif, fontSize: 20, color: FN.ink, fontStyle:'italic', marginTop: 2 }}>Tap a pin, or browse the journal</div>
      </div>
      <Icon name="chevron-down" size={20} stroke={FN.ink2}/>
    </button>
  );
}

// ─── Trip detail card (pops over map) ─────────────────────────
function FNDetailCard({ trip, onClose, page, setPage }) {
  if (!trip) return null;
  const tabs = ['Overview', 'Costs', 'Photos', 'People'];
  return (
    <div style={{
      position: 'absolute', left: 12, right: 12, top: 110, bottom: 12,
      background: FN.paper, borderRadius: 18,
      boxShadow: '0 2px 4px rgba(60,40,20,0.1), 0 18px 50px rgba(60,40,20,0.22)',
      overflow: 'hidden', display: 'flex', flexDirection: 'column',
      animation: 'fnPop .35s cubic-bezier(.2,.8,.2,1)',
      border: `0.5px solid ${FN.rule}`,
    }}>
      {/* Header band */}
      <div style={{
        padding: '18px 20px 14px', position: 'relative',
        background: `linear-gradient(180deg, ${trip.color}1f 0%, ${FN.paper} 100%)`,
        borderBottom: `1px solid ${FN.rule}`,
      }}>
        <button onClick={onClose} style={{
          position: 'absolute', top: 12, right: 12, width: 30, height: 30, borderRadius: 15,
          border: `1px solid ${FN.rule}`, background: 'rgba(255,250,235,0.85)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
        }}>
          <Icon name="close" size={14} stroke={FN.ink2}/>
        </button>
        <div style={{ fontFamily: FN.mono, fontSize: 10, letterSpacing: 1.4, color: trip.color, textTransform: 'uppercase' }}>
          ◦ {trip.state}
        </div>
        <div style={{ fontFamily: FN.serif, fontSize: 38, color: FN.ink, lineHeight: 1, marginTop: 6, fontStyle: 'italic' }}>
          {trip.title}
        </div>
        <div style={{ fontFamily: FN.sans, fontSize: 13, color: FN.ink2, marginTop: 8, display:'flex', gap: 14, flexWrap:'wrap' }}>
          <span style={{ display:'flex', alignItems:'center', gap: 5 }}>
            <Icon name="calendar" size={13} stroke={FN.ink2}/>{trip.dates}
          </span>
          <span style={{ display:'flex', alignItems:'center', gap: 5 }}>
            <Icon name="car" size={13} stroke={FN.ink2}/>{trip.miles} mi
          </span>
          <span style={{ display:'flex', alignItems:'center', gap: 5 }}>
            <Icon name="people" size={13} stroke={FN.ink2}/>{trip.people.length}
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', padding: '0 16px', gap: 4, borderBottom: `1px solid ${FN.rule}`, background: FN.paper }}>
        {tabs.map(t => {
          const active = page === t;
          return (
            <button key={t} onClick={() => setPage(t)} style={{
              flex: 1, padding: '12px 0', border: 'none', background: 'transparent',
              fontFamily: FN.sans, fontSize: 12, fontWeight: active ? 600 : 500,
              letterSpacing: 0.2, color: active ? FN.ink : FN.muted, cursor: 'pointer',
              borderBottom: active ? `2px solid ${trip.color}` : '2px solid transparent',
              marginBottom: -1,
            }}>{t}</button>
          );
        })}
      </div>

      {/* Body */}
      <div style={{ flex: 1, overflowY: 'auto', WebkitOverflowScrolling: 'touch' }}>
        {page === 'Overview' && <FNOverview trip={trip}/>}
        {page === 'Costs' && <FNCosts trip={trip}/>}
        {page === 'Photos' && <FNPhotos trip={trip}/>}
        {page === 'People' && <FNPeople trip={trip}/>}
      </div>
    </div>
  );
}

function FNOverview({ trip }) {
  return (
    <div style={{ padding: '18px 20px 80px' }}>
      <p style={{ fontFamily: FN.serif, fontSize: 18, color: FN.ink, lineHeight: 1.45, fontStyle: 'italic', margin: '0 0 18px' }}>
        &ldquo;{trip.blurb}&rdquo;
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 22 }}>
        <FNStat label="Total spent" value={`$${trip.costs.total.toLocaleString()}`}/>
        <FNStat label="Days"        value={String(trip.days)}/>
        <FNStat label="Distance"    value={`${trip.miles} mi`}/>
        <FNStat label="Cost / day"  value={`$${Math.round(trip.costs.total / trip.days)}`}/>
      </div>

      <div style={{ fontFamily: FN.mono, fontSize: 10, letterSpacing: 1.4, color: FN.muted, textTransform: 'uppercase', marginBottom: 10 }}>
        Itinerary
      </div>
      <div style={{ borderLeft: `1.5px dashed ${FN.rule}`, paddingLeft: 14, marginLeft: 4 }}>
        {trip.stops.map((s, i) => (
          <div key={i} style={{ position: 'relative', marginBottom: 14 }}>
            <div style={{
              position: 'absolute', left: -21, top: 4, width: 9, height: 9, borderRadius: 5,
              background: trip.color, border: `2px solid ${FN.paper}`,
              boxShadow: `0 0 0 1px ${trip.color}55`,
            }}/>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', gap: 8 }}>
              <div style={{ fontFamily: FN.serif, fontSize: 17, color: FN.ink, fontStyle:'italic' }}>{s.name}</div>
              <div style={{ fontFamily: FN.mono, fontSize: 9.5, color: FN.muted, letterSpacing: 0.5, whiteSpace:'nowrap' }}>{s.day}</div>
            </div>
            <div style={{ fontFamily: FN.sans, fontSize: 11, color: FN.muted, marginTop: 1, letterSpacing: 0.4, textTransform:'uppercase' }}>{s.type}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FNStat({ label, value }) {
  return (
    <div style={{
      background: 'rgba(255,250,235,0.5)', border: `1px solid ${FN.rule}`,
      borderRadius: 12, padding: '12px 14px',
    }}>
      <div style={{ fontFamily: FN.mono, fontSize: 9, letterSpacing: 1.2, color: FN.muted, textTransform: 'uppercase' }}>{label}</div>
      <div style={{ fontFamily: FN.serif, fontSize: 22, color: FN.ink, marginTop: 2, fontStyle:'italic' }}>{value}</div>
    </div>
  );
}

function FNCosts({ trip }) {
  const max = Math.max(...trip.costs.breakdown.map(c => c.amount));
  return (
    <div style={{ padding: '18px 20px 80px' }}>
      <div style={{ display:'flex', alignItems:'baseline', justifyContent:'space-between', marginBottom: 18 }}>
        <div>
          <div style={{ fontFamily: FN.mono, fontSize: 10, letterSpacing: 1.4, color: FN.muted, textTransform: 'uppercase' }}>Total</div>
          <div style={{ fontFamily: FN.serif, fontSize: 40, color: FN.ink, lineHeight: 1, fontStyle:'italic' }}>
            ${trip.costs.total.toLocaleString()}
          </div>
        </div>
        <div style={{ fontFamily: FN.mono, fontSize: 11, color: FN.ink2, textAlign:'right' }}>
          <div>${Math.round(trip.costs.total / trip.days)}/day</div>
          <div style={{ color: FN.muted }}>${Math.round(trip.costs.total / trip.people.length)}/person</div>
        </div>
      </div>

      <div style={{ display:'flex', flexDirection:'column', gap: 10 }}>
        {trip.costs.breakdown.map(c => (
          <div key={c.key} style={{
            background: 'rgba(255,250,235,0.55)', border: `1px solid ${FN.rule}`,
            borderRadius: 14, padding: '13px 14px', display:'flex', alignItems:'center', gap: 12,
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: 19, flexShrink: 0,
              background: `${trip.color}1a`, color: trip.color,
              display:'flex', alignItems:'center', justifyContent:'center',
            }}>
              <Icon name={c.icon} size={18} stroke={trip.color}/>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline' }}>
                <div style={{ fontFamily: FN.sans, fontSize: 14, fontWeight: 600, color: FN.ink }}>{c.label}</div>
                <div style={{ fontFamily: FN.serif, fontSize: 18, color: FN.ink, fontStyle:'italic' }}>${c.amount}</div>
              </div>
              <div style={{ fontFamily: FN.sans, fontSize: 11, color: FN.muted, marginTop: 1 }}>{c.sub}</div>
              <div style={{ marginTop: 6, height: 3, background: FN.rule, borderRadius: 2, overflow: 'hidden' }}>
                <div style={{ width: `${(c.amount/max)*100}%`, height: '100%', background: trip.color, borderRadius: 2 }}/>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FNPhotos({ trip }) {
  return (
    <div style={{ padding: '14px 12px 80px' }}>
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 4,
      }}>
        {trip.photos.map(p => <FNPhotoTile key={p.id} photo={p} color={trip.color}/>)}
      </div>
      <div style={{ fontFamily: FN.mono, fontSize: 9.5, color: FN.muted, textAlign:'center', marginTop: 14, letterSpacing: 1 }}>
        {trip.photos.length} PHOTOS · TAP TO ENLARGE
      </div>
    </div>
  );
}
function FNPhotoTile({ photo, color }) {
  return (
    <div style={{
      aspectRatio: '1 / 1', position: 'relative', overflow: 'hidden', borderRadius: 4,
      background: `linear-gradient(135deg, oklch(0.78 0.08 ${photo.hue}), oklch(0.62 0.10 ${photo.hue + 30}))`,
    }}>
      <div style={{ position:'absolute', inset:0,
        background: 'repeating-linear-gradient(45deg, rgba(0,0,0,0.04) 0 2px, transparent 2px 8px)',
      }}/>
      <div style={{
        position: 'absolute', left: 6, bottom: 4,
        fontFamily: FN.mono, fontSize: 8, color: 'rgba(255,255,255,0.85)', letterSpacing: 0.5,
      }}>#{String(photo.id).padStart(3,'0')}</div>
    </div>
  );
}

function FNPeople({ trip }) {
  const initials = (n) => n.split(' ').map(w => w[0]).slice(0,2).join('');
  return (
    <div style={{ padding: '18px 20px 80px' }}>
      <div style={{ fontFamily: FN.mono, fontSize: 10, letterSpacing: 1.4, color: FN.muted, textTransform: 'uppercase', marginBottom: 12 }}>
        Travelled with
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap: 8 }}>
        {trip.people.map((p, i) => (
          <div key={p} style={{
            display:'flex', alignItems:'center', gap: 12, padding: '10px 12px',
            background:'rgba(255,250,235,0.55)', border: `1px solid ${FN.rule}`, borderRadius: 12,
          }}>
            <div style={{
              width: 38, height: 38, borderRadius: 19, flexShrink: 0,
              background: trip.color, color: '#fff',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontFamily: FN.serif, fontSize: 16, fontStyle:'italic',
            }}>{initials(p)}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: FN.serif, fontSize: 17, color: FN.ink, fontStyle: 'italic' }}>{p}</div>
              <div style={{ fontFamily: FN.sans, fontSize: 11, color: FN.muted }}>
                {i === 0 ? 'Co-pilot' : 'Friend'}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 18, padding: '12px 14px', borderRadius: 12,
        background: `${trip.color}10`, border: `1px dashed ${trip.color}55` }}>
        <div style={{ fontFamily: FN.mono, fontSize: 10, color: trip.color, letterSpacing: 1.2, textTransform: 'uppercase' }}>Note</div>
        <div style={{ fontFamily: FN.serif, fontSize: 15, color: FN.ink, fontStyle: 'italic', marginTop: 4, lineHeight: 1.4 }}>
          Each pin is one trip, but a trip can have many people. Add new companions when you create a stop.
        </div>
      </div>
    </div>
  );
}

// ─── Top App: assembles the screen ────────────────────────────
function FieldNotesApp() {
  const [selectedId, setSelectedId] = React.useState(null);
  const [page, setPage] = React.useState('Overview');
  const [zoom, setZoom] = React.useState(1);

  const trip = TRIPS.find(t => t.id === selectedId);
  const select = (id) => { setSelectedId(id); setPage('Overview'); };

  return (
    <div style={{ width: 402, height: 874, position: 'relative', background: FN.paper, overflow: 'hidden', fontFamily: FN.sans }}>
      <style>{`@keyframes fnPop { from { transform: scale(.96) translateY(8px); opacity: 0 } to { transform: none; opacity: 1 } }`}</style>

      {/* Map fills upper area */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 658 }}>
        <FNMap trips={TRIPS} selectedId={selectedId} onSelect={select}
               zoom={zoom} onZoomChange={setZoom}/>
      </div>

      {/* Header overlay */}
      <FNHeader count={TRIPS.length}/>

      {/* Bottom sheet (peek) */}
      <FNSheetHandle onTap={() => select(TRIPS[0].id)}/>

      {/* Floating add button */}
      <button style={{
        position: 'absolute', right: 14, bottom: 96, width: 52, height: 52, borderRadius: 26,
        background: FN.accent, border: 'none', color: '#fff',
        boxShadow: '0 2px 4px rgba(60,40,20,0.15), 0 10px 24px rgba(201,100,66,0.35)', cursor:'pointer',
        display:'flex', alignItems:'center', justifyContent:'center',
      }}>
        <Icon name="plus" size={22} stroke="#fff" strokeWidth={2.2}/>
      </button>

      {/* Detail card */}
      {trip && <FNDetailCard trip={trip} onClose={() => setSelectedId(null)} page={page} setPage={setPage}/>}
    </div>
  );
}

window.FieldNotesApp = FieldNotesApp;
window.FNDetailCard = FNDetailCard;
window.FNHeader = FNHeader;
window.FNMap = FNMap;
