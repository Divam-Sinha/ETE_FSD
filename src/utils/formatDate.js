// Format date as: 21 Aug 2026
export const formatDate = (date) => {
  if (!date) {
    return "N/A"
  }

  const parsedDate = new Date(date)

  if (Number.isNaN(parsedDate.getTime())) {
    return "Invalid date"
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}

// Format time as: 06:30 AM
export const formatTime = (time) => {
  if (!time) {
    return "N/A"
  }

  // Already a full date/time string
  if (time.includes("T")) {
    const date = new Date(time)

    if (Number.isNaN(date.getTime())) {
      return "Invalid time"
    }

    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
  }

  // HH:mm format
  const [hours, minutes] = time.split(":")

  if (
    hours === undefined ||
    minutes === undefined
  ) {
    return time
  }

  const hour = Number(hours)

  if (
    Number.isNaN(hour) ||
    Number.isNaN(Number(minutes))
  ) {
    return time
  }

  const period = hour >= 12 ? "PM" : "AM"

  const displayHour =
    hour % 12 === 0 ? 12 : hour % 12

  return `${String(displayHour).padStart(
    2,
    "0"
  )}:${minutes} ${period}`
}