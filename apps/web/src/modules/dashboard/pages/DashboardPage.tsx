import { Sidebar } from '../components/Sidebar'
import { Topbar } from '../components/Topbar'
import { Stats } from '../components/Stats'
import { TasksPanel } from '../components/TasksPanel'
import { ProjectsPanel } from '../components/ProjectsPanel'

export function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-[#fafafd] text-gray-800">
      <Sidebar />
      <main className="min-w-0 flex-1">
        <Topbar />
        <div className="mx-auto max-w-6xl px-5 py-10 lg:px-12">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs text-gray-400">Wednesday, August 13, 2026</p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight">Good morning, Jordan 👋</h1>
              <p className="mt-2 text-sm text-gray-400">Here's what's happening across your workspace today.</p>
            </div>
            <button
              onClick={() => alert('Task creation will connect to the API next.')}
              className="rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white"
            >
              + New task
            </button>
          </div>
          <Stats />
          <div className="grid gap-4 lg:grid-cols-2">
            <TasksPanel />
            <ProjectsPanel />
          </div>
        </div>
      </main>
    </div>
  )
}
