import Sidebar from './Sidebar'

export default function DashboardLayout({ title, subtitle, children }) {
  return (
    <div className="flex min-h-screen bg-sand-100">
      <Sidebar />
      <main className="flex-1 px-10 py-10 max-w-6xl animate-fade-in-up">
        <header className="mb-8">
          <span className="eyebrow">TowelGuard</span>
          <h2 className="text-3xl font-display font-normal text-forest-700 mt-1">{title}</h2>
          {subtitle && <p className="text-ink/60 mt-1 text-sm">{subtitle}</p>}
        </header>
        {children}
      </main>
    </div>
  )
}
