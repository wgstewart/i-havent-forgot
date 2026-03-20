'use client'
import { useRouter } from 'next/navigation'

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

export default function WelcomePage() {
  const router = useRouter();

  return (
    <div className="h-dvh overflow-hidden flex items-center justify-center"
      style={{ backgroundColor: '#fef8ee' }}
    >
      <style>{`
        @keyframes floatCloud {
          from { left: -300px; }
          to { left: 110vw; }
        }
      `}</style>

      {clouds.map(cloud => (
        <Cloud key={cloud.id} {...cloud} />
      ))}

      <div className="flex flex-col rounded-md border-2 border-[#3a2b20] overflow-hidden py-2 sm:py-0"
        style={{ backgroundColor: '#fdf6e6' }}>

        {/* Top bar */}
        <div className="bg-[#e8b4b8] px-3 sm:px-4 py-1.5 sm:py-2 flex items-center justify-end border-b-2 border-[#3a2b20] gap-2 sm:gap-3">
          <div className="w-3 h-3 sm:w-4 sm:h-4 border-2 border-[#3a2b20]" />
          <div className="w-3 h-3 sm:w-4 sm:h-4 border-b-2 border-[#3a2b20]" />
          <div className="relative w-0.5 h-0.5 mr-2 sm:mr-3">
            <span className="absolute top-1/2 left-0 block w-3.5 sm:w-4.5 h-0.5 bg-[#3a2b20] rotate-45" />
            <span className="absolute top-1/2 left-0 block w-3.5 sm:w-4.5 h-0.5 bg-[#3a2b20] -rotate-45" />
          </div>
        </div>

        <div className="text-xl sm:text-2xl font-bold pb-6 sm:pb-6 pt-6 sm:pt-6 px-8 sm:px-10 text-center whitespace-nowrap">
          Welcome to I Havent Forgot!
        </div>

        <button
          onClick={() => router.push('/sign-in')}
          className="bg-[#3a2b20] text-[#fdf3e3] rounded-full text-sm sm:text-medium px-4 mx-auto h-9 sm:h-12 mb-5 sm:mb-7 mt-1 sm:mt-1.5 cursor-pointer">
          Sign In
        </button>
      </div>
    </div>
  )
}