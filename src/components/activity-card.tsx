import { useEffect, useRef, useState, type CSSProperties } from 'react'

type ActivityCardProps = {
  name: string
  totalCount: number
  daysSinceLast: number | null
  accentColor: string
  onQuickLog: () => void
  onOpenSheet: () => void
}

function getLastSeenText(daysSinceLast: number | null) {
  if (daysSinceLast === null) {
    return '还没有记录'
  }

  if (daysSinceLast === 0) {
    return '今天做过'
  }

  if (daysSinceLast === 1) {
    return '昨天做过'
  }

  return `${daysSinceLast} 天前`
}

export function ActivityCard({
  name,
  totalCount,
  daysSinceLast,
  accentColor,
  onQuickLog,
  onOpenSheet,
}: ActivityCardProps) {
  const longPressTimerRef = useRef<number | null>(null)
  const didLongPressRef = useRef(false)
  const burstTimerRef = useRef<number | null>(null)
  const [burstKey, setBurstKey] = useState(0)

  const clearLongPressTimer = () => {
    if (longPressTimerRef.current) {
      window.clearTimeout(longPressTimerRef.current)
      longPressTimerRef.current = null
    }
  }

  const handlePointerDown = () => {
    didLongPressRef.current = false
    clearLongPressTimer()

    longPressTimerRef.current = window.setTimeout(() => {
      didLongPressRef.current = true
      onOpenSheet()
    }, 350)
  }

  const handlePointerUp = () => {
    clearLongPressTimer()

    if (!didLongPressRef.current) {
      onQuickLog()
      if (burstTimerRef.current) {
        window.clearTimeout(burstTimerRef.current)
      }

      setBurstKey((current) => current + 1)
      burstTimerRef.current = window.setTimeout(() => {
        setBurstKey(0)
        burstTimerRef.current = null
      }, 650)
    }
  }

  const handlePointerLeave = () => {
    clearLongPressTimer()
  }

  useEffect(() => {
    return () => {
      clearLongPressTimer()

      if (burstTimerRef.current) {
        window.clearTimeout(burstTimerRef.current)
      }
    }
  }, [])

  const burstParticles = [
    { x: -34, y: -18, size: 'h-2 w-2', color: 'bg-[#ffd7b2]' },
    { x: -18, y: -32, size: 'h-1.5 w-1.5', color: 'bg-[#ff9a4a]' },
    { x: 0, y: -38, size: 'h-2 w-2', color: 'bg-white/90' },
    { x: 22, y: -28, size: 'h-1.5 w-1.5', color: 'bg-[#ffb36c]' },
    { x: 36, y: -12, size: 'h-2 w-2', color: 'bg-[#fff1df]' },
    { x: 34, y: 14, size: 'h-1.5 w-1.5', color: 'bg-[#ff9a4a]' },
    { x: 12, y: 30, size: 'h-2 w-2', color: 'bg-[#ffd7b2]' },
    { x: -16, y: 24, size: 'h-1.5 w-1.5', color: 'bg-white/85' },
  ]

  return (
    <article className="rounded-[28px] border border-white/8 bg-white/[0.045] p-4 shadow-[var(--shadow-md)] backdrop-blur-3xl">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div
            className="inline-flex rounded-full border border-white/8 px-3 py-1 text-[11px] font-medium tracking-[0.06em] text-text-secondary"
            style={{ backgroundColor: `${accentColor}22` }}
          >
            Activity
          </div>
          <h3 className="mt-3 text-[20px] font-semibold tracking-[-0.04em] text-text-primary">
            {name}
          </h3>
          <p className="mt-1 text-[13px] text-text-secondary">上次记录 {getLastSeenText(daysSinceLast)}</p>
        </div>

        <div className="rounded-[22px] border border-white/7 bg-white/[0.04] px-3 py-2 text-right backdrop-blur-xl">
          <p className="text-[11px] uppercase tracking-[0.14em] text-text-tertiary">累计</p>
          <p className="mt-1 text-[22px] font-semibold tracking-[-0.04em] text-text-primary">
            {totalCount}
          </p>
        </div>
      </div>

      <button
        type="button"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerLeave}
        onPointerLeave={handlePointerLeave}
        className="relative mt-4 w-full overflow-hidden rounded-[24px] border border-[rgba(255,166,92,0.22)] bg-[linear-gradient(180deg,#ff7f22_0%,#f06a0a_100%)] px-4 py-4 text-left text-white shadow-[var(--glow-accent)] transition-all duration-150 active:scale-[0.985] active:brightness-95"
      >
        {burstKey > 0 && (
          <>
            <span className="pointer-events-none absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,236,214,0.34)_0%,rgba(255,173,96,0.12)_36%,transparent_70%)]" />
            <span className="pointer-events-none absolute left-1/2 top-1/2 h-14 w-14 animate-[quick-log-ring_620ms_ease-out_forwards] rounded-full border border-white/30" />
            {burstParticles.map((particle, index) => (
              <span
                key={`${burstKey}-${index}`}
                className={`pointer-events-none absolute left-1/2 top-1/2 rounded-full shadow-[0_0_12px_rgba(255,190,122,0.35)] animate-[quick-log-burst_560ms_cubic-bezier(0.16,1,0.3,1)_forwards] ${particle.size} ${particle.color}`}
                style={
                  {
                    ['--burst-x' as string]: particle.x,
                    ['--burst-y' as string]: particle.y,
                    animationDelay: `${index * 18}ms`,
                  } as CSSProperties
                }
              />
            ))}
          </>
        )}
        <div className="flex items-center justify-between gap-3">
          <div>
            <span className="block text-[12px] uppercase tracking-[0.14em] text-white/70">
              Tap to quick add
            </span>
            <span className="mt-1 block text-[18px] font-semibold tracking-[-0.03em]">记录一次</span>
          </div>
          <div className="rounded-full border border-white/18 bg-black/10 px-3 py-2 text-right backdrop-blur-xl">
            <span className="block text-[11px] text-white/72">Long press</span>
            <span className="block text-[13px] font-medium">更多记录</span>
          </div>
        </div>
      </button>
    </article>
  )
}
