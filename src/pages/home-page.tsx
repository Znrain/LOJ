import { useMemo, useState } from 'react'
import { ActivityCard } from '../components/activity-card'
import { QuickLogSheet } from '../components/quick-log-sheet'
import { useAppStore } from '../store/use-app-store'

function diffInCalendarDays(fromDate: Date, toDate: Date) {
  const from = new Date(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate())
  const to = new Date(toDate.getFullYear(), toDate.getMonth(), toDate.getDate())
  const oneDay = 1000 * 60 * 60 * 24

  return Math.round((to.getTime() - from.getTime()) / oneDay)
}

export function HomePage() {
  const [sheetActivityId, setSheetActivityId] = useState<string | null>(null)
  const activityTypes = useAppStore((state) => state.activityTypes)
  const activityRecords = useAppStore((state) => state.activityRecords)
  const logActivity = useAppStore((state) => state.logActivity)

  const activityCards = useMemo(
    () =>
      activityTypes.map((activity) => {
        const records = activityRecords
          .filter((record) => record.activityTypeId === activity.id)
          .sort((a, b) => new Date(b.recordedAt).getTime() - new Date(a.recordedAt).getTime())

        const latestRecord = records[0]

        return {
          ...activity,
          totalCount: records.reduce((sum, record) => sum + record.countValue, 0),
          daysSinceLast: latestRecord
            ? diffInCalendarDays(new Date(latestRecord.recordedAt), new Date())
            : null,
        }
      }),
    [activityRecords, activityTypes],
  )

  const selectedActivity = activityCards.find((activity) => activity.id === sheetActivityId) ?? null
  const todayCount = activityRecords.filter((record) => {
    return diffInCalendarDays(new Date(record.recordedAt), new Date()) === 0
  }).length

  return (
    <>
      <div className="space-y-4">
        <section className="rounded-[28px] border border-white/8 bg-white/[0.045] p-5 shadow-[var(--shadow-md)] backdrop-blur-3xl">
          <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-text-tertiary">
            Home
          </p>
          <div className="mt-2 flex items-end justify-between gap-4">
            <div>
              <h1 className="text-[28px] font-semibold tracking-[-0.05em] text-text-primary">
                直接记录今天的运动
              </h1>
              <p className="mt-2 max-w-[250px] text-[13px] leading-5 text-text-secondary">
                轻点立即 +1，长按打开更完整的记录弹层。
              </p>
            </div>
            <div className="rounded-[22px] border border-white/10 bg-white/[0.04] px-3.5 py-3 text-right backdrop-blur-2xl">
              <p className="text-[11px] uppercase tracking-[0.14em] text-text-tertiary">Today</p>
              <p className="mt-1 text-[24px] font-semibold tracking-[-0.05em] text-text-primary">
                {todayCount}
              </p>
              <p className="text-[12px] text-text-secondary">logs</p>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          {activityCards.map((activity) => (
            <ActivityCard
              key={activity.id}
              name={activity.name}
              totalCount={activity.totalCount}
              daysSinceLast={activity.daysSinceLast}
              accentColor={activity.color}
              onQuickLog={() => logActivity(activity.id)}
              onOpenSheet={() => setSheetActivityId(activity.id)}
            />
          ))}
        </section>
      </div>

      <QuickLogSheet
        activityName={selectedActivity?.name ?? ''}
        isOpen={selectedActivity !== null}
        onClose={() => setSheetActivityId(null)}
        onSave={(payload) => {
          if (!selectedActivity) {
            return
          }

          logActivity(selectedActivity.id, payload)
          setSheetActivityId(null)
        }}
      />
    </>
  )
}
