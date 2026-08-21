import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

import Loading from "../../components/Loading"
import EventStatusBadge from "../../components/EventStatusBadge"

import {
  getEvents,
  deleteEvent,
  updateEventStatus,
} from "../../services/eventService"

import {
  canChangeStatus,
  getNextStatuses,
} from "../../utils/eventStatus"

function ManageEvents() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [actionLoading, setActionLoading] = useState("")

  const fetchEvents = async () => {
    try {
      setLoading(true)
      setError("")

      const data = await getEvents()

      const eventData = Array.isArray(data)
        ? data
        : data.events || []

      setEvents(eventData)
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load events."
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEvents()
  }, [])

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this event?"
    )

    if (!confirmed) {
      return
    }

    try {
      setActionLoading(id)
      setError("")

      await deleteEvent(id)

      setEvents((previousEvents) =>
        previousEvents.filter(
          (event) => (event._id || event.id) !== id
        )
      )
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to delete event."
      )
    } finally {
      setActionLoading("")
    }
  }

  const handleStatusChange = async (event, newStatus) => {
    const eventId = event._id || event.id

    if (!canChangeStatus(event.status, newStatus)) {
      setError(
        `Cannot change status from ${event.status} to ${newStatus}.`
      )
      return
    }

    try {
      setActionLoading(eventId)
      setError("")

      await updateEventStatus(eventId, newStatus)

      setEvents((previousEvents) =>
        previousEvents.map((item) =>
          (item._id || item.id) === eventId
            ? {
                ...item,
                status: newStatus,
              }
            : item
        )
      )
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update event status."
      )
    } finally {
      setActionLoading("")
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <section className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

          <Link
            to="/admin"
            className="text-sm text-slate-300 hover:text-white"
          >
            ← Back to Dashboard
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mt-5">

            <div>
              <h1 className="text-3xl font-bold">
                Manage Events
              </h1>

              <p className="mt-2 text-slate-300">
                Create, edit, delete, and manage the lifecycle of events.
              </p>
            </div>

            <Link
              to="/admin/events/create"
              className="inline-flex justify-center px-5 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              + Create Event
            </Link>

          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Error */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading && <Loading />}

        {/* Empty */}
        {!loading && events.length === 0 && (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
            <h2 className="text-xl font-bold text-slate-900">
              No Events Found
            </h2>

            <p className="mt-2 text-slate-600">
              Create your first campus event.
            </p>

            <Link
              to="/admin/events/create"
              className="inline-block mt-5 px-5 py-2.5 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
            >
              Create Event
            </Link>
          </div>
        )}

        {/* Event List */}
        {!loading && events.length > 0 && (
          <div className="space-y-5">

            {events.map((event) => {
              const eventId = event._id || event.id
              const nextStatuses = getNextStatuses(event.status)

              const availableSeats =
                Number(event.capacity || 0) -
                Number(event.registeredCount || 0)

              return (
                <div
                  key={eventId}
                  className="bg-white border border-slate-200 rounded-xl shadow-sm p-6"
                >

                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">

                    {/* Event Information */}
                    <div className="flex-1">

                      <div className="flex flex-wrap items-center gap-3">

                        <h2 className="text-xl font-bold text-slate-900">
                          {event.title}
                        </h2>

                        <EventStatusBadge
                          status={event.status}
                        />

                      </div>

                      <p className="mt-2 text-slate-600 text-sm leading-6">
                        {event.description}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">

                        <div>
                          <p className="text-xs text-slate-500">
                            Category
                          </p>

                          <p className="mt-1 font-semibold text-slate-800">
                            {event.category}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-slate-500">
                            Date
                          </p>

                          <p className="mt-1 font-semibold text-slate-800">
                            {event.date
                              ? new Date(
                                  event.date
                                ).toLocaleDateString()
                              : "N/A"}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-slate-500">
                            Registrations
                          </p>

                          <p className="mt-1 font-semibold text-slate-800">
                            {event.registeredCount || 0} /{" "}
                            {event.capacity || 0}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-slate-500">
                            Available
                          </p>

                          <p
                            className={`mt-1 font-semibold ${
                              availableSeats > 0
                                ? "text-green-600"
                                : "text-red-600"
                            }`}
                          >
                            {Math.max(0, availableSeats)}
                          </p>
                        </div>

                      </div>

                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-3 w-full lg:w-48">

                      <Link
                        to={`/admin/events/${eventId}/edit`}
                        className="text-center px-4 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
                      >
                        Edit Event
                      </Link>

                      <Link
                        to={`/admin/events/${eventId}/registrations`}
                        className="text-center px-4 py-2.5 bg-slate-900 text-white rounded-lg text-sm font-semibold hover:bg-slate-800 transition"
                      >
                        Registrations
                      </Link>

                      {nextStatuses.length > 0 && (
                        <div className="border border-slate-200 rounded-lg p-3">

                          <p className="text-xs font-semibold text-slate-500 mb-2">
                            Change Status
                          </p>

                          <div className="space-y-2">

                            {nextStatuses.map((status) => (
                              <button
                                key={status}
                                onClick={() =>
                                  handleStatusChange(
                                    event,
                                    status
                                  )
                                }
                                disabled={
                                  actionLoading === eventId
                                }
                                className="w-full px-3 py-2 bg-slate-100 text-slate-700 rounded-md text-xs font-semibold hover:bg-slate-200 disabled:opacity-50 transition"
                              >
                                {actionLoading === eventId
                                  ? "Updating..."
                                  : `Mark ${status}`}
                              </button>
                            ))}

                          </div>
                        </div>
                      )}

                      <button
                        onClick={() =>
                          handleDelete(eventId)
                        }
                        disabled={
                          actionLoading === eventId
                        }
                        className="px-4 py-2.5 bg-red-50 text-red-600 border border-red-200 rounded-lg text-sm font-semibold hover:bg-red-100 disabled:opacity-50 transition"
                      >
                        Delete Event
                      </button>

                    </div>

                  </div>

                </div>
              )
            })}

          </div>
        )}

      </main>
    </div>
  )
}

export default ManageEvents