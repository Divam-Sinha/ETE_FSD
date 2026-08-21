import axios from "axios"

const API_URL = "http://localhost:5000/api/events"

const getAuthHeaders = () => {
  const token = localStorage.getItem("token")

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
}

// Get all events
export const getEvents = async () => {
  const response = await axios.get(API_URL)

  return response.data
}

// Get single event
export const getEventById = async (id) => {
  const response = await axios.get(
    `${API_URL}/${id}`
  )

  return response.data
}

// Create event
export const createEvent = async (eventData) => {
  const response = await axios.post(
    API_URL,
    eventData,
    getAuthHeaders()
  )

  return response.data
}

// Update event
export const updateEvent = async (id, eventData) => {
  const response = await axios.put(
    `${API_URL}/${id}`,
    eventData,
    getAuthHeaders()
  )

  return response.data
}

// Delete event
export const deleteEvent = async (id) => {
  const response = await axios.delete(
    `${API_URL}/${id}`,
    getAuthHeaders()
  )

  return response.data
}

// Update event status
export const updateEventStatus = async (
  id,
  status
) => {
  const response = await axios.patch(
    `${API_URL}/${id}/status`,
    { status },
    getAuthHeaders()
  )

  return response.data
}