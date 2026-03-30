import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { defaultActivities } from '../data/mock-activities'
import type { ActivityRecord, ActivityType } from '../types/domain'

type AppState = {
  activityTypes: ActivityType[]
  activityRecords: ActivityRecord[]
  logActivity: (
    activityTypeId: string,
    details?: {
      durationMinutes?: number
      note?: string
      photoUrls?: string[]
    },
  ) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      activityTypes: defaultActivities,
      activityRecords: [
        {
          id: 'record-climbing-1',
          activityTypeId: 'climbing',
          recordedAt: '2025-03-28T09:30:00.000Z',
          countValue: 1,
        },
        {
          id: 'record-climbing-2',
          activityTypeId: 'climbing',
          recordedAt: '2025-03-24T09:30:00.000Z',
          countValue: 1,
        },
        {
          id: 'record-skiing-1',
          activityTypeId: 'skiing',
          recordedAt: '2025-03-10T09:30:00.000Z',
          countValue: 1,
        },
        {
          id: 'record-badminton-1',
          activityTypeId: 'badminton',
          recordedAt: '2025-03-26T09:30:00.000Z',
          countValue: 1,
        },
        {
          id: 'record-dancing-1',
          activityTypeId: 'dancing',
          recordedAt: '2025-03-21T09:30:00.000Z',
          countValue: 1,
        },
        {
          id: 'record-elliptical-1',
          activityTypeId: 'elliptical',
          recordedAt: '2025-03-29T09:30:00.000Z',
          countValue: 1,
        },
        {
          id: 'record-incline-1',
          activityTypeId: 'incline-treadmill',
          recordedAt: '2025-03-27T09:30:00.000Z',
          countValue: 1,
        },
      ],
      logActivity: (activityTypeId, details) =>
        set((state) => ({
          activityRecords: [
            {
              id: crypto.randomUUID(),
              activityTypeId,
              recordedAt: new Date().toISOString(),
              durationMinutes: details?.durationMinutes,
              note: details?.note,
              photoUrls: details?.photoUrls,
              countValue: 1,
            },
            ...state.activityRecords,
          ],
        })),
    }),
    {
      name: 'loj-app-store',
      partialize: (state) => ({
        activityTypes: state.activityTypes,
        activityRecords: state.activityRecords,
      }),
    },
  ),
)
