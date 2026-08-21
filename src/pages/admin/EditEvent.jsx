import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"

import {
  getEventById,
  updateEvent,
} from "../../services/eventService"

import Loading from "../../components/Loading"
import { validateEvent } from "../../utils/validation"

function EditEvent() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "technical",
    eventType: "workshop",
    venue: "",
    date: "",
    startTime: "",
    endTime: "",
    capacity: "",
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState("")

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true)

        const data = await getEventById(id)
        const event = data.event || data

        setFormData({
          title: event.title || "",
          description: event.description || "",
          category: event.category || "technical",
          eventType: event.eventType || "workshop",
          venue: event.venue || "",
          date: event.date
            ? new Date(event.date).toISOString().split("T")[0]
            : "",
          startTime: event.startTime || "",
          endTime: event.endTime || "",
          capacity: event.capacity || "",
        })
      } catch (err) {
        setServerError(
          err.response?.data?.message ||
            "Unable to load event."
        )
      } finally {
        setLoading(false)
      }
    }

    fetchEvent()
  }, [id])

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }))

    setServerError("")
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setServerError("")

    const validationErrors = validateEvent(formData)

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    if (formData.endTime <= formData.startTime) {
      setErrors({
        endTime: "End time must be after start time",
      })
      return
    }

    try {
      setSaving(true)

      await updateEvent(id, {
        ...formData,
        capacity: Number(formData.capacity),
      })

      navigate("/admin/events")
    } catch (err) {
      setServerError(
        err.response?.data?.message ||
          "Unable to update event."
      )
    } finally {
      setSaving(false)
    }
  }

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-lg border outline-none transition ${
      errors[field]
        ? "border-red-400 focus:ring-2 focus:ring-red-200"
        : "border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
    }`

  if (loading) {
    return <Loading />
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Header */}
      <section className="bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

          <Link
            to="/admin/events"
            className="text-sm text-slate-300 hover:text-white"
          >
            ← Back to Events
          </Link>

          <h1 className="mt-5 text-3xl font-bold">
            Edit Event
          </h1>

          <p className="mt-2 text-slate-300">
            Update the event information and schedule.
          </p>

        </div>
      </section>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 sm:p-8">

          {serverError && (
            <div className="mb-6 bg-red-50 border border-red-200 text-red-700 rounded-lg p-4">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Event Title
              </label>

              <input
                name="title"
                type="text"
                value={formData.title}
                onChange={handleChange}
                className={inputClass("title")}
              />

              {errors.title && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.title}
                </p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Description
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="5"
                className={inputClass("description")}
              />

              {errors.description && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.description}
                </p>
              )}
            </div>

            {/* Category + Type */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Category
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className={inputClass("category")}
                >
                  <option value="technical">Technical</option>
                  <option value="academic">Academic</option>
                  <option value="cultural">Cultural</option>
                  <option value="sports">Sports</option>
                  <option value="other">Other</option>
                </select>

                {errors.category && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.category}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Event Type
                </label>

                <select
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleChange}
                  className={inputClass("eventType")}
                >
                  <option value="workshop">Workshop</option>
                  <option value="seminar">Seminar</option>
                  <option value="conference">Conference</option>
                  <option value="hackathon">Hackathon</option>
                  <option value="webinar">Webinar</option>
                </select>

                {errors.eventType && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.eventType}
                  </p>
                )}
              </div>

            </div>

            {/* Venue */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Venue
              </label>

              <input
                name="venue"
                type="text"
                value={formData.venue}
                onChange={handleChange}
                className={inputClass("venue")}
              />

              {errors.venue && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.venue}
                </p>
              )}
            </div>

            {/* Date + Capacity */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Event Date
                </label>

                <input
                  name="date"
                  type="date"
                  value={formData.date}
                  onChange={handleChange}
                  className={inputClass("date")}
                />

                {errors.date && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.date}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Capacity
                </label>

                <input
                  name="capacity"
                  type="number"
                  min="1"
                  value={formData.capacity}
                  onChange={handleChange}
                  className={inputClass("capacity")}
                />

                {errors.capacity && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.capacity}
                  </p>
                )}
              </div>

            </div>

            {/* Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Start Time
                </label>

                <input
                  name="startTime"
                  type="time"
                  value={formData.startTime}
                  onChange={handleChange}
                  className={inputClass("startTime")}
                />

                {errors.startTime && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.startTime}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  End Time
                </label>

                <input
                  name="endTime"
                  type="time"
                  value={formData.endTime}
                  onChange={handleChange}
                  className={inputClass("endTime")}
                />

                {errors.endTime && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.endTime}
                  </p>
                )}
              </div>

            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">

              <button
                type="submit"
                disabled={saving}
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed transition"
              >
                {saving ? "Saving Changes..." : "Save Changes"}
              </button>

              <Link
                to="/admin/events"
                className="flex-1 text-center border border-slate-300 text-slate-700 py-3 rounded-lg font-semibold hover:bg-slate-50 transition"
              >
                Cancel
              </Link>

            </div>

          </form>

        </div>

      </main>
    </div>
  )
}

export default EditEvent