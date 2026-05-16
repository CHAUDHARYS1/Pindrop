import { AT } from '../../tokens.js'
import Icon from '../Icon.jsx'

export function MapView({ trips, selectedId, onSelect, zoom, onZoomChange }) {
  const W = 402, H = 874
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: AT.mapBg }}>
      {/* Topo layer */}
      <div style={{
        position: 'absolute', inset: 0,
        transform: `scale(${zoom})`, transformOrigin: '50% 50%',
        transition: 'transform 0.45s cubic-bezier(0.2,0.8,0.2,1)',
      }}>
        <svg viewBox="0 0 402 874" width={W} height={H} style={{ display: 'block' }}>
          <defs>
            <radialGradient id="at-vignette" cx="50%" cy="40%" r="70%">
              <stop offset="0" stopColor="rgba(60,80,80,0.6)" />
              <stop offset="1" stopColor="rgba(0,0,0,0.5)" />
            </radialGradient>
          </defs>
          <rect width="402" height="874" fill="url(#at-vignette)" />

          {/* Topographic contours */}
          <g fill="none" strokeWidth="0.7">
            {Array.from({ length: 18 }).map((_, i) => {
              const r = 50 + i * 28
              return <ellipse key={i} cx="220" cy="430" rx={r} ry={r * 0.78}
                stroke={i % 4 === 0 ? AT.contour2 : AT.contour} />
            })}
            {Array.from({ length: 12 }).map((_, i) => {
              const r = 30 + i * 22
              return <ellipse key={'b' + i} cx="80" cy="200" rx={r} ry={r * 0.7}
                stroke={i % 4 === 0 ? AT.contour2 : AT.contour} />
            })}
            {Array.from({ length: 14 }).map((_, i) => {
              const r = 30 + i * 25
              return <ellipse key={'c' + i} cx="340" cy="700" rx={r} ry={r * 0.85}
                stroke={i % 4 === 0 ? AT.contour2 : AT.contour} />
            })}
          </g>

          {/* River */}
          <g fill="none" stroke={AT.water} strokeWidth="6" strokeLinecap="round" opacity="0.9">
            <path d="M -10,180 C 80,220 150,300 200,400 C 260,520 300,640 410,720" />
          </g>
          <g fill="none" stroke="rgba(120,160,170,0.25)" strokeWidth="0.6">
            <path d="M -10,178 C 80,218 150,298 200,398 C 260,518 300,638 410,718" />
            <path d="M -10,182 C 80,222 150,302 200,402 C 260,522 300,642 410,722" />
          </g>

          {/* Grid */}
          <g stroke="rgba(228,210,170,0.05)" strokeWidth="0.5">
            {Array.from({ length: 9 }).map((_, i) => <line key={'h' + i} x1="0" x2="402" y1={i * 100} y2={i * 100} />)}
            {Array.from({ length: 5 }).map((_, i) => <line key={'v' + i} y1="0" y2="874" x1={i * 100} x2={i * 100} />)}
          </g>

          {/* Coordinate ticks */}
          <g fontFamily={AT.mono} fontSize="8" fill="rgba(228,210,170,0.35)">
            <text x="8" y="22">35°02′N</text>
            <text x="8" y="860">85°18′W</text>
          </g>
        </svg>
      </div>

      {/* Pins layer */}
      <div style={{
        position: 'absolute', inset: 0,
        transform: `scale(${zoom})`, transformOrigin: '50% 50%',
        transition: 'transform 0.45s cubic-bezier(0.2,0.8,0.2,1)', pointerEvents: 'none',
      }}>
        {trips.map(t => (
          <Pin key={t.id} trip={t} selected={selectedId === t.id} onClick={() => onSelect(t.id)} />
        ))}
      </div>

      {/* Zoom controls */}
      <div style={{ position: 'absolute', right: 12, top: 110, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <GlassBtn onClick={() => onZoomChange(Math.min(2.4, zoom + 0.3))}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M12 5v14M5 12h14" /></svg>
        </GlassBtn>
        <GlassBtn onClick={() => onZoomChange(Math.max(0.8, zoom - 0.3))}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><path d="M5 12h14" /></svg>
        </GlassBtn>
      </div>
    </div>
  )
}

function GlassBtn({ children, onClick }) {
  return (
    <button onClick={onClick} style={{
      width: 38, height: 38, borderRadius: 12, border: '1px solid rgba(255,255,255,0.15)',
      background: 'rgba(20,30,30,0.5)', backdropFilter: 'blur(12px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
    }}>{children}</button>
  )
}

function Pin({ trip, selected, onClick }) {
  const W = 402, H = 874
  const x = trip.pin.x * W
  const y = trip.pin.y * H * 0.75 + 100
  return (
    <button onClick={onClick} style={{
      position: 'absolute', left: x, top: y, transform: 'translate(-50%, -50%)',
      border: 'none', background: 'transparent', padding: 0, cursor: 'pointer', pointerEvents: 'auto',
    }}>
      <div style={{ position: 'relative', width: 44, height: 44 }}>
        {selected && (
          <div style={{
            position: 'absolute', inset: -8, borderRadius: '50%',
            border: `1px solid ${trip.color}`,
            animation: 'atPulse 1.6s ease-out infinite',
          }} />
        )}
        <div style={{
          position: 'absolute', inset: 0, borderRadius: '50%',
          background: 'rgba(255,255,255,0.92)',
          boxShadow: selected
            ? `0 0 0 3px ${trip.color}, 0 6px 18px rgba(0,0,0,0.5)`
            : '0 2px 8px rgba(0,0,0,0.5), 0 0 0 1px rgba(0,0,0,0.2)',
          transform: selected ? 'scale(1.05)' : 'scale(1)',
          transition: 'transform .25s, box-shadow .25s',
        }} />
        <div style={{ position: 'absolute', inset: 6, borderRadius: '50%', background: trip.color }} />
        <div style={{
          position: 'absolute', top: 'calc(100% + 6px)', left: '50%', transform: 'translateX(-50%)',
          fontFamily: AT.mono, fontSize: 10, color: '#fff', letterSpacing: 1,
          textTransform: 'uppercase', whiteSpace: 'nowrap',
          textShadow: '0 1px 3px rgba(0,0,0,0.7)',
          opacity: selected ? 1 : 0.85,
        }}>{trip.title}</div>
      </div>
    </button>
  )
}

export function TopBar({ onSettings }) {
  return (
    <div style={{
      position: 'absolute', top: 50, left: 12, right: 12, zIndex: 5,
      display: 'flex', gap: 8, alignItems: 'stretch',
    }}>
      <div style={{
        flex: 1, background: 'rgba(20,25,25,0.55)', backdropFilter: 'blur(14px)',
        borderRadius: 14, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 10,
        border: '1px solid rgba(255,255,255,0.12)',
      }}>
        <Icon name="search" size={16} stroke="rgba(255,255,255,0.7)" />
        <div style={{ flex: 1, fontFamily: AT.sans, fontSize: 13, color: 'rgba(255,255,255,0.65)' }}>
          Search trips, places, people…
        </div>
        <div style={{
          fontFamily: AT.mono, fontSize: 9, letterSpacing: 1, color: 'rgba(255,255,255,0.5)',
          border: '1px solid rgba(255,255,255,0.18)', padding: '2px 6px', borderRadius: 4,
        }}>3 PINS</div>
      </div>
      <button onClick={onSettings} aria-label="Settings" style={{
        width: 44, flexShrink: 0, borderRadius: 14,
        background: 'rgba(20,25,25,0.55)', border: '1px solid rgba(255,255,255,0.12)',
        backdropFilter: 'blur(14px)', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0,
      }}>
        <Icon name="sparkle" size={20} stroke="rgba(255,255,255,0.85)" strokeWidth={1.8} />
      </button>
    </div>
  )
}

export function BottomSheet({ trips, onSelect, selectedId }) {
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0, zIndex: 6,
      background: AT.surface, borderTopLeftRadius: 22, borderTopRightRadius: 22,
      paddingBottom: 26, boxShadow: '0 -10px 40px rgba(0,0,0,0.4)',
      maxHeight: 230, overflow: 'hidden',
    }}>
      <div style={{ width: 40, height: 4, borderRadius: 2, background: AT.rule, margin: '8px auto 0' }} />
      <div style={{
        display: 'flex', alignItems: 'baseline', justifyContent: 'space-between',
        padding: '10px 18px 8px',
      }}>
        <div>
          <div style={{ fontFamily: AT.mono, fontSize: 9.5, letterSpacing: 1.4, color: AT.muted, textTransform: 'uppercase' }}>
            Atlas · 2024 — 2026
          </div>
          <div style={{ fontFamily: AT.serif, fontSize: 26, color: AT.ink, lineHeight: 1.05, fontStyle: 'italic', marginTop: 2 }}>
            Recent trips
          </div>
        </div>
        <div style={{ fontFamily: AT.mono, fontSize: 10, color: AT.muted, letterSpacing: 1 }}>
          ${trips.reduce((s, t) => s + t.costs.total, 0).toLocaleString()} TOTAL
        </div>
      </div>

      <div style={{ display: 'flex', gap: 10, padding: '4px 14px 14px', overflowX: 'auto' }}>
        {trips.map(t => {
          const active = t.id === selectedId
          return (
            <button key={t.id} onClick={() => onSelect(t.id)} style={{
              flex: '0 0 auto', width: 168, padding: 12, borderRadius: 14,
              border: `1px solid ${active ? t.color : AT.rule}`,
              background: active ? `${t.color}10` : '#fff',
              cursor: 'pointer', textAlign: 'left',
              boxShadow: active ? `0 4px 14px ${t.color}30` : '0 1px 0 rgba(60,40,20,0.04)',
              transition: 'all .2s',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                <div style={{ width: 8, height: 8, borderRadius: 4, background: t.color }} />
                <div style={{ fontFamily: AT.mono, fontSize: 9, color: AT.muted, letterSpacing: 1, textTransform: 'uppercase' }}>
                  {t.state}
                </div>
              </div>
              <div style={{ fontFamily: AT.serif, fontSize: 19, color: AT.ink, lineHeight: 1.05, fontStyle: 'italic' }}>{t.title}</div>
              <div style={{ fontFamily: AT.sans, fontSize: 11, color: AT.muted, marginTop: 4 }}>{t.dates.split(',')[0]}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 8 }}>
                <div style={{ fontFamily: AT.serif, fontSize: 16, color: AT.ink, fontStyle: 'italic' }}>${t.costs.total}</div>
                <div style={{ fontFamily: AT.mono, fontSize: 9.5, color: AT.muted }}>{t.miles}mi · {t.days}d</div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
