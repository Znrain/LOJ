import { createBrowserRouter, Navigate } from 'react-router-dom'
import { AppShell } from '../components/app-shell'
import { CalendarPage } from '../pages/calendar-page'
import { HealthPage } from '../pages/health-page'
import { HomePage } from '../pages/home-page'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <Navigate to="/home" replace /> },
      { path: 'home', element: <HomePage /> },
      { path: 'calendar', element: <CalendarPage /> },
      { path: 'health', element: <HealthPage /> },
    ],
  },
])
