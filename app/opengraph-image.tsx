import { ImageResponse } from 'next/og'
import { profile } from '@/lib/portfolio-data'

export const alt = `${profile.name} — ${profile.role}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const rings = [190, 222, 254, 286, 318, 356, 396, 440]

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
        {rings.map((r, i) => (
          <circle
            key={r}
            cx="600"
            cy="315"
            r={r}
            fill="none"
            stroke="#f3aa58"
            strokeWidth="5"
            strokeDasharray={`${18 + i * 3} ${11 + i}`}
            opacity={0.85 - i * 0.09}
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
