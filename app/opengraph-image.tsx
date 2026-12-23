import { ImageResponse } from 'next/og'
import { profile } from '@/lib/portfolio-data'

export const alt = `${profile.name} — ${profile.role}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Los hilos de la portada: arcos finos, más densos y brillantes junto al borde.
const fract = (v: number) => v - Math.floor(v)
const hash = (v: number) => fract(Math.sin(v * 127.1 + 3.7) * 43758.5453)
const HOLE = 250
const threads = Array.from({ length: 64 }, (_, i) => {
  const r = HOLE + 4 + 330 * (i / 64) ** 1.7 + 6 * hash(i)
  const turn = 2 * Math.PI * r
  const arc = turn * (0.3 + 0.6 * hash(i + 9))
  return {
    r,
    dash: `${arc.toFixed(0)} ${(turn - arc).toFixed(0)}`,
    angle: Math.round(70 + 200 * hash(i + 3)),
    opacity: (0.18 + 0.75 * hash(i + 17)) * (1 - 0.75 * (i / 64)),
    stroke: hash(i + 23) > 0.72 ? '#ffe6c2' : '#f3aa58',
  }
})

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#060608',
        color: '#f4efe6',
      }}
    >
      <svg
        width="1200"
        height="630"
        viewBox="0 0 1200 630"
        style={{ position: 'absolute', top: 0, left: 0 }}
      >
        <circle
          cx="600"
          cy="315"
          r={HOLE}
          fill="none"
          stroke="#ffe0b0"
          strokeWidth="2.5"
        />
        {threads.map((t) => (
          <circle
            key={t.r}
            cx="600"
            cy="315"
            r={t.r}
            fill="none"
            stroke={t.stroke}
            strokeWidth="1.6"
            strokeDasharray={t.dash}
            transform={`rotate(${t.angle} 600 315)`}
            opacity={t.opacity}
          />
        ))}
      </svg>
      <div style={{ display: 'flex', fontSize: 58, letterSpacing: '-2px' }}>
        {profile.name}
      </div>
      <div
        style={{
          display: 'flex',
          marginTop: 18,
          fontSize: 22,
          letterSpacing: '4px',
          color: '#cdc6bc',
        }}
      >
        {profile.role.toUpperCase()}
      </div>
    </div>,
    size,
  )
}
