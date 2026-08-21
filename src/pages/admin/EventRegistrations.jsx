import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"

import Loading from "../../components/Loading"
import { getEventById } from "../../services/eventService"
import { getEventRegistrations } from "../../services/registrationService"

function EventRegistrations() {
  const { id } = useParams()

  const [event, setEvent] = useState(null)
  const [registrations, setRegistrations] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError("")

        const [eventData, registrationData] = await Promise.all([
          getEventById(id),
          getEventRegistrations(id),
        ])

        setEvent(eventData.event || eventData)

        const registrationList = Array.isArray(registrationData)
          ? registrationData
          : registrationData.registrations || []

        setRegistrations(registrationList)
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load event registrations."
        )
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [id])

  if (loading) {
    return <Loading />
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <section className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

          <Link
            to="/admin/events"
            className="text-sm text-slate-300 hover:text-white"
          >
            ← Back to Events
          </Link>

          <h1 className="mt-5 text-3xl font-bold">
            Event Registrations
          </h1>

          {event && (
            <p className="mt-2 text-slate-300">
              {event.title}
            </p>
          )}

        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Error */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">
            {error}
          </div>
        )}

        {/* Event Summary */}
        {event && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">

            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <p className="text-sm text-slate-500">
                Event Capacity
              </p>

              <p className="mt-2 text-2xl font-bold text-slate-900">
                {event.capacity || 0}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <p className="text-sm text-slate-500">
                Total Registrations
              </p>

              <p className="mt-2 text-2xl font-bold text-blue-600">
                {registrations.length}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <p className="text-sm text-slate-500">
                Available Seats
              </p>

              <p className="mt-2 text-2xl font-bold text-green-600">
                {Math.max(
                  0,
                  Number(event.capacity || 0) -
                    registrations.filter(
                      (registration) =>
                        registration.status !== "CANCELLED"
                    ).length
                )}
              </p>
            </div>

          </div>
        )}

        {/* Empty State */}
        {!error && registrations.length === 0 && (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center shadow-sm">

            <h2 className="text-xl font-bold text-slate-900">
              No Registrations
            </h2>

            <p className="mt-2 text-slate-600">
              No students have registered for this event yet.
            </p>

          </div>
        )}

        {/* Registrations */}
        {!error && registrations.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">

            <div className="p-6 border-b border-slate-200">
              <h2 className="text-xl font-bold text-slate-900">
                Registered Students
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Students currently registered for this event.
              </p>
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">

              <table className="w-full">

                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>

                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">
                      Student
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">
                      Email
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">
                      Registered On
                    </th>

                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase">
                      Status
                    </th>

                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">

                  {registrations.map((registration) => {
                    const student =
                      registration.student || {}

                    const registrationId =
                      registration._id || registration.id

                    return (
                      <tr key={registrationId}>

                        <td className="px-6 py-4">
                          <div className="font-semibold text-slate-900">
                            {student.name || "Unknown Student"}
                          </div>
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-600">
                          {student.email || "Not available"}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-600">
                          {registration.registeredAt
                            ? new Date(
                                registration.registeredAt
                              ).toLocaleDateString()
                            : "Not available"}
                        </td>

                        <td className="px-6 py-4">

                          <span
                            className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                              registration.status ===
                              "REGISTERED"
                                ? "bg-green-100 text-green-700"
                                : registration.status ===
                                  "ATTENDED"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-red-100 text-red-700"
                            }`}
                          >
                            {registration.status}
                          </span>

                        </td>

                      </tr>
                    )
                  })}

                </tbody>

              </table>

            </div>

            {/* Mobile Cards */}
            <div className="md:hidden divide-y divide-slate-200">

              {registrations.map((registration) => {
                const student =
                  registration.student || {}

                const registrationId =
                  registration._id || registration.id

                return (
                  <div
                    key={registrationId}
                    className="p-5"
                  >

                    <div className="flex items-start justify-between gap-4">

                      <div>
                        <h3 className="font-semibold text-slate-900">
                          {student.name || "Unknown Student"}
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                          {student.email || "Not available"}
                        </p>
                      </div>

                      <span
                        className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold ${
                          registration.status ===
                          "REGISTERED"
                            ? "bg-green-100 text-green-700"
                            : registration.status ===
                              "ATTENDED"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {registration.status}
                      </span>

                    </div>

                    <p className="mt-4 text-xs text-slate-500">
                      Registered:{" "}
                      {registration.registeredAt
                        ? new Date(
                            registration.registeredAt
                          ).toLocaleDateString()
                        : "Not available"}
                    </p>

                  </div>
                )
              })}

            </div>

          </div>
        )}

      </main>
    </div>
  )
}

export default EventRegistrations