// Email validation
export const validateEmail = (email) => {
  const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  return emailRegex.test(email.trim())
}

// Password validation
export const validatePassword = (password) => {
  return password.length >= 6
}

// Event validation
export const validateEvent = (event) => {
  const errors = {}

  if (!event.title?.trim()) {
    errors.title = "Event title is required"
  } else if (event.title.trim().length < 3) {
    errors.title =
      "Event title must contain at least 3 characters"
  }

  if (!event.description?.trim()) {
    errors.description = "Event description is required"
  } else if (event.description.trim().length < 10) {
    errors.description =
      "Description must contain at least 10 characters"
  }

  if (!event.category) {
    errors.category = "Category is required"
  }

  if (!event.eventType) {
    errors.eventType = "Event type is required"
  }

  if (!event.venue?.trim()) {
    errors.venue = "Venue is required"
  }

  if (!event.date) {
    errors.date = "Event date is required"
  }

  if (!event.startTime) {
    errors.startTime = "Start time is required"
  }

  if (!event.endTime) {
    errors.endTime = "End time is required"
  }

  if (!event.capacity) {
    errors.capacity = "Capacity is required"
  } else if (Number(event.capacity) <= 0) {
    errors.capacity =
      "Capacity must be greater than 0"
  }

  return errors
}

// Registration validation
export const validateRegistration = (event) => {
  const errors = {}

  if (!event) {
    errors.registration = "Event information is unavailable"
    return errors
  }

  if (event.status !== "PUBLISHED") {
    errors.registration =
      "Registration is not currently available"
  }

  const capacity = Number(event.capacity || 0)
  const registeredCount = Number(
    event.registeredCount || 0
  )

  if (registeredCount >= capacity) {
    errors.registration =
      "This event is currently full"
  }

  return errors
}