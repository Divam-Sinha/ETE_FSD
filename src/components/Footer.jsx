function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

          <div>
            <h2 className="text-lg font-bold">
              Campus<span className="text-blue-400">Events</span>
            </h2>

            <p className="mt-1 text-sm text-slate-400">
              Campus events and workshop management system.
            </p>
          </div>

          <p className="text-sm text-slate-400">
            © 2026 CampusEvents
          </p>

        </div>

      </div>
    </footer>
  )
}

export default Footer