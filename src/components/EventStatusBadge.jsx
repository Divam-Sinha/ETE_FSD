import {
  getStatusLabel,
  getStatusClasses,
} from "../utils/eventStatus"

function EventStatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${getStatusClasses(
        status
      )}`}
    >
      {getStatusLabel(status)}
    </span>
  )
}

export default EventStatusBadge