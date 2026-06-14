'use client'

import { DashboardProvider, useDashboard } from '@/contexts/dashboard-context'
import { Sidebar } from '@/components/dashboard/layout/sidebar'
import { DashboardSection } from '@/components/dashboard/sections/dashboard-section'
import { RitualsSection } from '@/components/dashboard/sections/rituals-section'
import { ScorecardSection } from '@/components/dashboard/sections/scorecard-section'
import { BacklogSection } from '@/components/dashboard/sections/backlog-section'
import { TaskModal } from '@/components/dashboard/modals/task-modal'
import { RitualModal } from '@/components/dashboard/modals/ritual-modal'
import { Toast } from '@/components/dashboard/shared/toast'

function DashboardContent() {
  const { activeSection } = useDashboard()
  return (
    <div className="min-h-screen overflow-x-hidden">
      {activeSection === 'dashboard' && <DashboardSection />}
      {activeSection === 'rituals' && <RitualsSection />}
      {activeSection === 'scorecard' && <ScorecardSection />}
      {activeSection === 'backlog' && <BacklogSection />}
    </div>
  )
}

export default function Home() {
  return (
    <DashboardProvider>
      <div
        className="grid min-h-screen"
        style={{ gridTemplateColumns: '260px 1fr' }}
      >
        <Sidebar />
        <DashboardContent />
      </div>
      <TaskModal />
      <RitualModal />
      <Toast />
    </DashboardProvider>
  )
}
