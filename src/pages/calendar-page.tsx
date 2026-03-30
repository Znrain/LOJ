const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const cells = Array.from({ length: 35 }, (_, index) => {
  const day = index - 1

  if (day < 1 || day > 31) {
    return { id: index, label: '', muted: true, marks: 0 }
  }

  return {
    id: index,
    label: String(day),
    muted: false,
    marks: day % 5 === 0 ? 3 : day % 3 === 0 ? 2 : day % 2 === 0 ? 1 : 0,
  }
})

export function CalendarPage() {
  return (
    <div className="space-y-5">
      <section className="rounded-[30px] border border-white/80 bg-surface-strong p-5 shadow-[var(--shadow-md)]">
        <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-text-tertiary">
          Calendar
        </p>
        <div className="mt-2 flex items-end justify-between">
          <div>
            <h1 className="text-[28px] font-semibold tracking-[-0.04em] text-text-primary">
              March overview
            </h1>
            <p className="mt-1 text-[13px] text-text-secondary">
              A quiet monthly view for spotting rhythm.
            </p>
          </div>
          <span className="rounded-full bg-accent-soft px-3 py-1 text-[12px] font-medium text-accent-strong">
            14 active days
          </span>
        </div>
      </section>

      <section className="rounded-[28px] border border-line-soft bg-surface p-4 shadow-[0_14px_30px_rgba(32,55,45,0.06)]">
        <div className="mb-4 grid grid-cols-7 gap-2">
          {weekdays.map((day) => (
            <div
              key={day}
              className="py-1 text-center text-[11px] font-medium uppercase tracking-[0.12em] text-text-tertiary"
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {cells.map((cell) => (
            <div
              key={cell.id}
              className={[
                'aspect-square rounded-[18px] border p-2',
                cell.muted
                  ? 'border-transparent bg-transparent'
                  : 'border-line-soft bg-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]',
              ].join(' ')}
            >
              {!cell.muted && (
                <div className="flex h-full flex-col justify-between">
                  <span className="text-[12px] font-medium text-text-primary">{cell.label}</span>
                  <div className="flex gap-1">
                    {Array.from({ length: cell.marks }).map((_, dotIndex) => (
                      <span key={dotIndex} className="h-1.5 w-1.5 rounded-full bg-accent" />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
