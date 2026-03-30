export type ActivityType = {
  id: string
  name: string
  color: string
}

export type ActivityRecord = {
  id: string
  activityTypeId: string
  recordedAt: string
  durationMinutes?: number
  note?: string
  photoUrls?: string[]
  countValue: number
}
