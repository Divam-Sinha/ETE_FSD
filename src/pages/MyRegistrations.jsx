import { useEffect, useState } from "react"

import {
  getMyRegistrations,
  cancelRegistration,
} from "../services/registrationService"

import RegistrationCard from "../components/RegistrationCard"
import Loading from "../components/Loading"

function MyRegistrations() {
  const [registrations, setRegistrations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [actionLoading, setActionLoading] = useState("")

  const loadRegistrations = async () => {
    try {
      setLoading(true)
      setError("")

      const data = await getMyRegistrations()

      setRegistrations(data.registrations || [])
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load registrations."
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadRegistrations()
  }, [])

  const handleCancel = async (eventId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this registration?"
    )

    if (!confirmed) {
      return
    }

    try {
      setActionLoading(eventId)
      setError("")

      await cancelRegistration(eventId)

      setRegistrations((previous) =>
        previous.map((registration) => {
          const registrationEvent =
            registration.event || {}

          const currentEventId =
            registrationEvent._id ||
            registrationEvent.id

          if (currentEventId === eventId) {
            return {
              ...registration,
              status: "CANCELLED",
            }
          }

          return registration
        })
      )
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to cancel registration."
      )
    } finally {
      setActionLoading("")
    }
  }

  if (loading) {
    return <Loading />
  }

  return (
    <div className="min-h-screen bg-slate-50">

      <section className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

          <h1 className="text-3xl font-bold">
            My Registrations
          </h1>

          <p className="mt-2 text-slate-300">
            Manage the events and workshops you have registered for.
          </p>

        </div>
      </section>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 rounded-lg p-4">
            {error}
          </div>
        )}

        {registrations.length === 0 && (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">

            <h2 className="text-xl font-bold text-slate-900">
              No Registrations Yet
            </h2>

            <p className="mt-2 text-slate-600">
              Explore campus events and register for one.
            </p>

            <a
              href="/events"
              className="inline-block mt-5 px-5 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
            >
              Explore Events
            </a>

          </div>
        )}

        {registrations.length > 0 && (
          <div className="space-y-5">

            {registrations.map((registration) => {

              const event = registration.event || {}

              const eventId =
                event._id || event.id

              return (
                <div key={registration._id}>

                  <RegistrationCard
                    registration={registration}
                  />

                  {registration.status ===
                    "REGISTERED" && (
                    <button
                      onClick={() =>
                        handleCancel(eventId)
                      }
                      disabled={
                        actionLoading === eventId
                      }
                      className="mt-2 ml-2 px-4 py-2 text-sm font-semibold text-red-600 border border-red-200 rounded-lg hover:bg-red-50 disabled:opacity-50"
                    >
                      {actionLoading === eventId
                        ? "Cancelling..."
                        : "Cancel Registration"}
                    </button>
                  )}

                </div>
              )
            })}

          </div>
        )}

      </main>
    </div>
  )
}

export default MyRegistrations