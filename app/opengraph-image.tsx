import { ImageResponse } from 'next/og'
export const alt =
  'Javier Hernández — Full Stack Developer · aplicaciones web, móviles y APIs'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        padding: 55,
        background: '#141522',
        color: '#cdd6f4',
        fontFamily: 'monospace',
      }}
    >
      <div
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          border: '2px solid #414357',
          borderRadius: 20,
          background: '#1e1e2e',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '23px 30px',
            borderBottom: '1px solid #414357',
            background: '#252536',
          }}
        >
          {['#f38ba8', '#f9e2af', '#36cbb6'].map((color) => (
            <div
              key={color}
              style={{
                width: 16,
                height: 16,
                borderRadius: 50,
                background: color,
              }}
            />
          ))}
          <span style={{ marginLeft: 16, fontSize: 20, color: '#a6adc8' }}>
            javierh3r@dev: ~/portfolio — zsh
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            padding: '38px 44px',
            gap: 23,
          }}
        >
          <div style={{ display: 'flex', fontSize: 23, color: '#36cbb6' }}>
            javierh3r@dev ~ $ whoami
          </div>
          <div style={{ display: 'flex', fontSize: 66, letterSpacing: '-2px' }}>
            Javier Hernández
          </div>
          <div style={{ display: 'flex', fontSize: 30, color: '#89b4fa' }}>
            Full-Stack Developer
          </div>
          <div style={{ display: 'flex', fontSize: 23, color: '#a6adc8' }}>
            Aplicaciones web y móviles · APIs · Panamá
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 20,
              color: '#f9e2af',
              marginTop: 14,
            }}
          >
            $ explorar proyectos_
          </div>
        </div>
      </div>
    </div>,
    size,
  )
}
