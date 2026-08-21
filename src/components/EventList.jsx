import EventCard from "./EventCard"

function EventList({ events }) {
  if (!events || events.length === 0) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-slate-700">
          No events found
        </h2>

        <p className="text-slate-500 mt-2">
          Try changing your search or filter.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {events.map((event) => (
        <EventCard
          key={event.id}
          event={event}
        />
      ))}
    </div>
  )
}

export default EventList