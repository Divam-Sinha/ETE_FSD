import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"

import { getEventById } from "../services/eventService"
import {
  registerForEvent,
  cancelRegistration,
} from "../services/registrationService"

import { useAuth } from "../context/AuthContext"
import { canRegister } from "../utils/eventStatus"
import { formatDate, formatTime } from "../utils/formatDate"
import EventStatusBadge from "../components/EventStatusBadge"
import Loading from "../components/Loading"

function EventDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const { isAuthenticated } = useAuth()

  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    const loadEvent = async () => {
      try {
        const data = await getEventById(id)
        setEvent(data.event || data)
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load event."
        )
      } finally {
        setLoading(false)
      }
    }

    loadEvent()
  }, [id])

  const handleRegister = async () => {
    if (!isAuthenticated) {
      navigate("/login", {
        state: {
          from: {
            pathname: `/events/${id}`,
          },
        },
      })

      return
    }

    try {
      setActionLoading(true)
      setError("")
      setMessage("")

      await registerForEvent(id)

      setEvent((previous) => ({
        ...previous,
        registeredCount:
          Number(previous.registeredCount || 0) + 1,
      }))

      setMessage(
        "Successfully registered for this event!"
      )
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Registration failed."
      )
    } finally {
      setActionLoading(false)
    }
  }

  const handleCancel = async () => {
    try {
      setActionLoading(true)
      setError("")
      setMessage("")

      await cancelRegistration(id)

      setEvent((previous) => ({
        ...previous,
        registeredCount: Math.max(
          0,
          Number(previous.registeredCount || 0) - 1
        ),
      }))

      setMessage(
        "Your registration has been cancelled."
      )
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to cancel registration."
      )
    } finally {
      setActionLoading(false)
    }
  }

  if (loading) {
    return <Loading />
  }

  if (error && !event) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900">
            Event Not Found
          </h1>

          <p className="mt-2 text-red-600">
            {error}
          </p>

          <Link
            to="/events"
            className="inline-block mt-5 px-5 py-3 bg-blue-600 text-white rounded-lg"
          >
            Back to Events
          </Link>
        </div>
      </div>
    )
  }

  const availableSeats =
    Number(event.capacity || 0) -
    Number(event.registeredCount || 0)

  return (
    <div className="min-h-screen bg-slate-50">

      <section className="bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

          <Link
            to="/events"
            className="text-sm text-slate-300 hover:text-white"
          >
            ← Back to Events
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">

            <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm font-semibold capitalize">
              {event.category}
            </span>

            <EventStatusBadge
              status={event.status}
            />

          </div>

          <h1 className="mt-4 text-3xl sm:text-4xl font-bold">
            {event.title}
          </h1>

          <p className="mt-4 text-slate-300">
            {event.description}
          </p>

        </div>
      </section>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {message && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 rounded-lg p-4">
            {message}
          </div>
        )}

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 rounded-lg p-4">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Event Information */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl shadow-sm p-6">

            <h2 className="text-xl font-bold text-slate-900">
              Event Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-6">

              <div className="bg-slate-50 rounded-lg p-4">
                <p className="text-xs text-slate-500">
                  Date
                </p>

                <p className="mt-1 font-semibold">
                  {formatDate(event.date)}
                </p>
              </div>

              <div className="bg-slate-50 rounded-lg p-4">
                <p className="text-xs text-slate-500">
                  Time
                </p>

                <p className="mt-1 font-semibold">
                  {formatTime(event.startTime)}
                  {" - "}
                  {formatTime(event.endTime)}
                </p>
              </div>

              <div className="bg-slate-50 rounded-lg p-4">
                <p className="text-xs text-slate-500">
                  Venue
                </p>

                <p className="mt-1 font-semibold">
                  {event.venue}
                </p>
              </div>

              <div className="bg-slate-50 rounded-lg p-4">
                <p className="text-xs text-slate-500">
                  Event Type
                </p>

                <p className="mt-1 font-semibold capitalize">
                  {event.eventType}
                </p>
              </div>

            </div>

          </div>

          {/* Registration */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">

            <h2 className="text-xl font-bold text-slate-900">
              Registration
            </h2>

            <div className="mt-6">

              <p className="text-sm text-slate-500">
                Available Seats
              </p>

              <p
                className={`mt-1 text-3xl font-bold ${
                  availableSeats > 0
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {Math.max(0, availableSeats)}
              </p>

              <p className="mt-1 text-sm text-slate-500">
                {event.registeredCount || 0} registered out of{" "}
                {event.capacity}
              </p>

            </div>

            {canRegister(event) && (
              <button
                onClick={handleRegister}
                disabled={actionLoading}
                className="w-full mt-6 px-5 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:bg-blue-300 transition"
              >
                {actionLoading
                  ? "Registering..."
                  : "Register Now"}
              </button>
            )}

            {event.status === "DRAFT" && (
              <div className="mt-6 p-3 bg-slate-100 text-slate-600 rounded-lg text-sm">
                Registration will open when the event is published.
              </div>
            )}

            {event.status === "CANCELLED" && (
              <div className="mt-6 p-3 bg-red-50 text-red-700 rounded-lg text-sm">
                This event has been cancelled.
              </div>
            )}

            {event.status === "COMPLETED" && (
              <div className="mt-6 p-3 bg-purple-50 text-purple-700 rounded-lg text-sm">
                This event has already been completed.
              </div>
            )}

            {event.status === "ONGOING" && (
              <div className="mt-6 p-3 bg-green-50 text-green-700 rounded-lg text-sm">
                This event is currently ongoing.
              </div>
            )}

          </div>

        </div>

      </main>
    </div>
  )
}

export default EventDetails