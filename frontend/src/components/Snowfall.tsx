import type { CSSProperties } from 'react'

const FLAKE_COUNT = 42

const flakes = Array.from({ length: FLAKE_COUNT }, (_, index) => {
  const size = 3 + ((index * 7) % 6)
  const duration = 10 + ((index * 13) % 9)
  const delay = -((index * 17) % 18)
  const drift = ((index * 29) % 110) - 55
  const left = (index * 37) % 101
  const opacity = 0.62 + ((index * 11) % 34) / 100

  return {
    size,
    duration,
    delay,
    drift,
    left,
    opacity,
    style: {
      left: `${left}%`,
      width: `${size}px`,
      height: `${size}px`,
      opacity,
      animationDelay: `${delay}s`,
      animationDuration: `${duration}s`,
      '--snow-drift': `${drift}px`,
      '--snow-mid-drift': `${drift * 0.45}px`
    } as CSSProperties
  }
})

export default function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((flake, index) => (
        <span key={index} className="snowflake" style={flake.style} />
      ))}
    </div>
  )
}
