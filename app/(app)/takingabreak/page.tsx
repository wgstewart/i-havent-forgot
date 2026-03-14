'use client'
import { useEffect } from 'react'
import { usePageTheme } from '../page-theme-context'

const clouds = [
  { id: 1, top: '10%', duration: '30s', delay: '0s', scale: 1.2 },
  { id: 2, top: '25%', duration: '45s', delay: '5s', scale: 0.8 },
  { id: 3, top: '50%', duration: '35s', delay: '10s', scale: 1 },
  { id: 4, top: '70%', duration: '50s', delay: '2s', scale: 0.6 },
  { id: 5, top: '85%', duration: '40s', delay: '15s', scale: 1.4 },
]

function Cloud({ top, duration, delay, scale }: { top: string; duration: string; delay: string; scale: number }) {
  return (
    <div
      style={{
        position: 'fixed',
        top,
        left: '-300px',
        animation: `floatCloud ${duration} ${delay} linear infinite`,
        transform: `scale(${scale})`,
        opacity: 0.85,
        zIndex: 0,
        pointerEvents: 'none', // clicks pass through the cloud to elements underneath
      }}
    >
      {/* Cloud shape made of divs */}
      <div style={{ position: 'relative', width: '200px', height: '60px' }}>
        <div style={{ position: 'absolute', bottom: 0, left: 0, width: '200px', height: '40px', backgroundColor: 'white', borderRadius: '20px' }} />
        <div style={{ position: 'absolute', bottom: '20px', left: '30px', width: '80px', height: '60px', backgroundColor: 'white', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '20px', left: '80px', width: '100px', height: '80px', backgroundColor: 'white', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '20px', left: '130px', width: '60px', height: '50px', backgroundColor: 'white', borderRadius: '50%' }} />
      </div>
    </div>
  )
}

export default function TakingABreakPage() {
  const { setBg } = usePageTheme()

  useEffect(() => {
    setBg('#daeef9') // blue background
    return () => setBg('white')
  }, [])

  return (
    <>
      <style>{`
        @keyframes floatCloud {
          from { left: -300px; }
          to { left: 110vw; }
        }
      `}</style>

      {clouds.map(cloud => (
        <Cloud key={cloud.id} {...cloud} />
      ))}

      <div className="relative z-10 space-y-4">
        {/* your page content here */}
      </div>
    </>
  )
}