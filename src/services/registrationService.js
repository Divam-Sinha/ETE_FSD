import axios from "axios"

const API_URL = "http://localhost:5000/api/registrations"

const getAuthHeaders = () => {
  const token = localStorage.getItem("token")

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
}

// Register for an event
export const registerForEvent = async (eventId) => {
  const response = await axios.post(
    `${API_URL}/${eventId}`,
    {},
    getAuthHeaders()
  )

  return response.data
}

// Get current user's registrations
export const getMyRegistrations = async () => {
  const response = await axios.get(
    `${API_URL}/my`,
    getAuthHeaders()
  )

  return response.data
}

// Get registrations for a specific event
// Admin only
export const getEventRegistrations = async (eventId) => {
  const response = await axios.get(
    `${API_URL}/event/${eventId}`,
    getAuthHeaders()
  )

  return response.data
}

// Cancel registration
export const cancelRegistration = async (eventId) => {
  const response = await axios.delete(
    `${API_URL}/${eventId}`,
    getAuthHeaders()
  )

  return response.data
}