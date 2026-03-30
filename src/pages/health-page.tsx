export function HealthPage() {
  return (
    <div className="space-y-5">
      <section className="rounded-[30px] border border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.96)_0%,rgba(243,249,245,0.9)_100%)] p-5 shadow-[var(--shadow-md)]">
        <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-text-tertiary">
          Health
        </p>
        <h1 className="mt-2 text-[28px] font-semibold tracking-[-0.04em] text-text-primary">
          Daily balance
        </h1>
        <p className="mt-2 max-w-[260px] text-[13px] leading-5 text-text-secondary">
          Weight, meals, and movement will live here in one lightweight daily summary.
        </p>

        <div className="mt-5 rounded-[24px] border border-white/80 bg-accent-soft/70 p-4">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-accent-strong/70">
            Suggested next step
          </p>
          <p className="mt-2 text-[16px] font-medium leading-6 text-accent-strong">
            Keep dinner lighter and add 25 minutes of moderate elliptical for a calm deficit.
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <article className="rounded-[24px] border border-line-soft bg-surface p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[14px] font-medium text-text-primary">Weight</p>
              <p className="mt-1 text-[13px] text-text-secondary">No entry yet for today</p>
            </div>
            <button className="rounded-full border border-line-soft bg-white px-4 py-2 text-[13px] font-medium text-text-primary">
              Add
            </button>
          </div>
        </article>

        <article className="rounded-[24px] border border-line-soft bg-surface p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[14px] font-medium text-text-primary">Meals</p>
              <p className="mt-1 text-[13px] text-text-secondary">Text input and parsing placeholder</p>
            </div>
            <button className="rounded-full border border-line-soft bg-white px-4 py-2 text-[13px] font-medium text-text-primary">
              Note
            </button>
          </div>
        </article>

        <article className="rounded-[24px] border border-line-soft bg-surface p-4">
          <p className="text-[14px] font-medium text-text-primary">Energy gap</p>
          <p className="mt-2 text-[26px] font-semibold tracking-[-0.04em] text-text-primary">
            -320 kcal
          </p>
          <p className="mt-1 text-[13px] leading-5 text-text-secondary">
            Placeholder logic for now. Real calculation comes after activity and meal models land.
          </p>
        </article>
      </section>
    </div>
  )
}
