// Allowed event lifecycle transitions
const EVENT_TRANSITIONS = {
  DRAFT: ["PUBLISHED", "CANCELLED"],

  PUBLISHED: ["ONGOING", "CANCELLED"],

  ONGOING: ["COMPLETED", "CANCELLED"],

  COMPLETED: [],

  CANCELLED: [],
}

// Get the statuses available from the current status
export const getNextStatuses = (currentStatus) => {
  return EVENT_TRANSITIONS[currentStatus] || []
}

// Check whether a status change is valid
export const canChangeStatus = (
  currentStatus,
  newStatus
) => {
  const allowedStatuses =
    getNextStatuses(currentStatus)

  return allowedStatuses.includes(newStatus)
}

// Check whether an event can accept registrations
export const canRegister = (event) => {
  if (!event) {
    return false
  }

  if (event.status !== "PUBLISHED") {
    return false
  }

  const capacity = Number(event.capacity || 0)
  const registeredCount = Number(
    event.registeredCount || 0
  )

  return registeredCount < capacity
}

// Get a readable status label
export const getStatusLabel = (status) => {
  const labels = {
    DRAFT: "Draft",
    PUBLISHED: "Published",
    ONGOING: "Ongoing",
    COMPLETED: "Completed",
    CANCELLED: "Cancelled",
  }

  return labels[status] || status
}

// Get Tailwind classes for status
export const getStatusClasses = (status) => {
  const classes = {
    DRAFT:
      "bg-slate-100 text-slate-700",

    PUBLISHED:
      "bg-blue-100 text-blue-700",

    ONGOING:
      "bg-green-100 text-green-700",

    COMPLETED:
      "bg-purple-100 text-purple-700",

    CANCELLED:
      "bg-red-100 text-red-700",
  }

  return (
    classes[status] ||
    "bg-slate-100 text-slate-700"
  )
}