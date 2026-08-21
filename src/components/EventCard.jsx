import { Link } from "react-router-dom"

import EventStatusBadge from "./EventStatusBadge"
import { formatDate, formatTime } from "../utils/formatDate"

function EventCard({ event }) {
  const eventId = event?._id || event?.id

  const capacity = Number(event?.capacity || 0)
  const registeredCount = Number(
    event?.registeredCount || 0
  )

  const availableSeats = Math.max(
    0,
    capacity - registeredCount
  )

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition overflow-hidden">

      {/* Top Section */}
      <div className="p-5">

        <div className="flex items-start justify-between gap-4">

          <div className="min-w-0">
            <span className="inline-block px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold capitalize">
              {event?.category || "Other"}
            </span>

            <h2 className="mt-3 text-xl font-bold text-slate-900 line-clamp-2">
              {event?.title || "Untitled Event"}
            </h2>
          </div>

          <div className="shrink-0">
            <EventStatusBadge
              status={event?.status}
            />
          </div>

        </div>

        {/* Description */}
        <p className="mt-3 text-sm text-slate-600 leading-6 line-clamp-3">
          {event?.description ||
            "No event description available."}
        </p>

        {/* Event Details */}
        <div className="mt-5 space-y-3">

          <div className="flex items-center gap-3 text-sm text-slate-600">
            <span className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
              📅
            </span>

            <div>
              <p className="text-xs text-slate-400">
                Date
              </p>

              <p className="font-medium text-slate-800">
                {formatDate(event?.date)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-sm text-slate-600">
            <span className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
              🕐
            </span>

            <div>
              <p className="text-xs text-slate-400">
                Time
              </p>

              <p className="font-medium text-slate-800">
                {formatTime(event?.startTime)}

                {event?.endTime && (
                  <> - {formatTime(event.endTime)}</>
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-sm text-slate-600">
            <span className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center">
              📍
            </span>

            <div>
              <p className="text-xs text-slate-400">
                Venue
              </p>

              <p className="font-medium text-slate-800">
                {event?.venue || "Not specified"}
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* Bottom Section */}
      <div className="border-t border-slate-100 px-5 py-4">

        <div className="flex items-center justify-between mb-4">

          <div>
            <p className="text-xs text-slate-500">
              Available Seats
            </p>

            <p
              className={`text-sm font-bold ${
                availableSeats > 0
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {availableSeats > 0
                ? `${availableSeats} available`
                : "Event Full"}
            </p>
          </div>

          <div className="text-right">
            <p className="text-xs text-slate-500">
              Registered
            </p>

            <p className="text-sm font-semibold text-slate-800">
              {registeredCount} / {capacity}
            </p>
          </div>

        </div>

        <Link
          to={`/events/${eventId}`}
          className="block w-full text-center px-4 py-2.5 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          View Event
        </Link>

      </div>

    </div>
  )
}

export default EventCard