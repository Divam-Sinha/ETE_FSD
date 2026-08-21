import { Link } from "react-router-dom"
import EventStatusBadge from "./EventStatusBadge"
import { formatDate, formatTime } from "../utils/formatDate"

function RegistrationCard({ registration }) {
  const event = registration?.event || {}

  const registrationStatus =
    registration?.status || "REGISTERED"

  const eventId = event?._id || event?.id

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 sm:p-6">

      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">

        {/* Event Information */}
        <div className="min-w-0">

          <div className="flex flex-wrap items-center gap-2">

            <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold capitalize">
              {event?.category || "Event"}
            </span>

            <span
              className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                registrationStatus === "REGISTERED"
                  ? "bg-green-100 text-green-700"
                  : registrationStatus === "ATTENDED"
                  ? "bg-blue-100 text-blue-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {registrationStatus}
            </span>

          </div>

          <h2 className="mt-3 text-xl font-bold text-slate-900">
            {event?.title || "Event unavailable"}
          </h2>

          {event?.description && (
            <p className="mt-2 text-sm text-slate-600 line-clamp-2">
              {event.description}
            </p>
          )}

        </div>

        {/* Event Status */}
        <div className="shrink-0">
          {event?.status && (
            <EventStatusBadge
              status={event.status}
            />
          )}
        </div>

      </div>

      {/* Event Details */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">

        <div className="bg-slate-50 rounded-lg p-4">
          <p className="text-xs text-slate-500">
            Date
          </p>

          <p className="mt-1 text-sm font-semibold text-slate-900">
            {formatDate(event?.date)}
          </p>
        </div>

        <div className="bg-slate-50 rounded-lg p-4">
          <p className="text-xs text-slate-500">
            Time
          </p>

          <p className="mt-1 text-sm font-semibold text-slate-900">
            {formatTime(event?.startTime)}

            {event?.endTime && (
              <> - {formatTime(event.endTime)}</>
            )}
          </p>
        </div>

        <div className="bg-slate-50 rounded-lg p-4">
          <p className="text-xs text-slate-500">
            Venue
          </p>

          <p className="mt-1 text-sm font-semibold text-slate-900">
            {event?.venue || "Not specified"}
          </p>
        </div>

      </div>

      {/* Registration Information */}
      <div className="mt-5 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

        <div>
          <p className="text-xs text-slate-500">
            Registered On
          </p>

          <p className="mt-1 text-sm font-medium text-slate-800">
            {registration?.registeredAt
              ? formatDate(registration.registeredAt)
              : "Not available"}
          </p>
        </div>

        {eventId && (
          <Link
            to={`/events/${eventId}`}
            className="text-center px-5 py-2.5 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition"
          >
            View Event
          </Link>
        )}

      </div>

    </div>
  )
}

export default RegistrationCard