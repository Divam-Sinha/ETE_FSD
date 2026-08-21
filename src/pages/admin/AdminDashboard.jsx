import { Link } from "react-router-dom"

function AdminDashboard() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <section className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-sm text-blue-300 font-semibold uppercase tracking-wide">
            Administration
          </p>

          <h1 className="mt-2 text-3xl sm:text-4xl font-bold">
            Admin Dashboard
          </h1>

          <p className="mt-3 text-slate-300 max-w-2xl">
            Create and manage campus events, monitor registrations,
            and control the event lifecycle.
          </p>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Quick Actions */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Quick Actions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">

            <Link
              to="/admin/events/create"
              className="bg-blue-600 text-white rounded-xl p-6 hover:bg-blue-700 transition shadow-sm"
            >
              <div className="text-3xl mb-4">+</div>

              <h3 className="text-lg font-bold">
                Create Event
              </h3>

              <p className="mt-2 text-sm text-blue-100">
                Create a new technical or academic event.
              </p>
            </Link>

            <Link
              to="/admin/events"
              className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-md transition"
            >
              <div className="text-3xl mb-4">📅</div>

              <h3 className="text-lg font-bold text-slate-900">
                Manage Events
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                View, edit, publish, and delete events.
              </p>
            </Link>

            <Link
              to="/events"
              className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-md transition"
            >
              <div className="text-3xl mb-4">🔎</div>

              <h3 className="text-lg font-bold text-slate-900">
                View Events
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                View the events available to students.
              </p>
            </Link>

            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="text-3xl mb-4">📊</div>

              <h3 className="text-lg font-bold text-slate-900">
                Registrations
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                Monitor student registrations for events.
              </p>
            </div>

          </div>
        </section>

        {/* Management Overview */}
        <section className="mt-12">

          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            Event Management
          </h2>

          <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">

            <div className="p-6 border-b border-slate-200">
              <h3 className="text-lg font-bold text-slate-900">
                Event Lifecycle
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                Manage the lifecycle of events from creation to completion.
              </p>
            </div>

            <div className="p-6">

              <div className="flex flex-col md:flex-row items-center justify-between gap-4">

                <div className="w-full text-center bg-slate-100 rounded-lg p-4">
                  <p className="text-xs text-slate-500 font-semibold">
                    STEP 1
                  </p>
                  <p className="mt-1 font-bold text-slate-800">
                    DRAFT
                  </p>
                </div>

                <span className="hidden md:block text-slate-400">
                  →
                </span>

                <div className="w-full text-center bg-blue-100 rounded-lg p-4">
                  <p className="text-xs text-blue-500 font-semibold">
                    STEP 2
                  </p>
                  <p className="mt-1 font-bold text-blue-700">
                    PUBLISHED
                  </p>
                </div>

                <span className="hidden md:block text-slate-400">
                  →
                </span>

                <div className="w-full text-center bg-green-100 rounded-lg p-4">
                  <p className="text-xs text-green-600 font-semibold">
                    STEP 3
                  </p>
                  <p className="mt-1 font-bold text-green-700">
                    ONGOING
                  </p>
                </div>

                <span className="hidden md:block text-slate-400">
                  →
                </span>

                <div className="w-full text-center bg-purple-100 rounded-lg p-4">
                  <p className="text-xs text-purple-600 font-semibold">
                    STEP 4
                  </p>
                  <p className="mt-1 font-bold text-purple-700">
                    COMPLETED
                  </p>
                </div>

              </div>

              <div className="mt-6">
                <p className="text-sm text-slate-500">
                  An event can also be marked as{" "}
                  <span className="font-semibold text-red-600">
                    CANCELLED
                  </span>{" "}
                  before completion.
                </p>
              </div>

            </div>
          </div>

        </section>

        {/* Admin Features */}
        <section className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="font-bold text-slate-900">
              Event CRUD
            </h3>

            <p className="mt-2 text-sm text-slate-600 leading-6">
              Create, read, update, and delete campus events through
              the administrator interface.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="font-bold text-slate-900">
              Registration Monitoring
            </h3>

            <p className="mt-2 text-sm text-slate-600 leading-6">
              Monitor students registered for each event and track
              available capacity.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="font-bold text-slate-900">
              Status Management
            </h3>

            <p className="mt-2 text-sm text-slate-600 leading-6">
              Update event status while following the defined
              event lifecycle.
            </p>
          </div>

        </section>

      </main>
    </div>
  )
}

export default AdminDashboard