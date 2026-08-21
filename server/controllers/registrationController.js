const Registration = require("../models/Registration")
const Event = require("../models/Event")

// Register student for an event
const registerForEvent = async (req, res, next) => {
  try {
    const { eventId } = req.params

    const event = await Event.findById(eventId)

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      })
    }

    if (event.status !== "PUBLISHED") {
      return res.status(400).json({
        success: false,
        message: "Registration is not available for this event",
      })
    }

    if (event.registeredCount >= event.capacity) {
      return res.status(400).json({
        success: false,
        message: "No seats available for this event",
      })
    }

    const existingRegistration =
      await Registration.findOne({
        student: req.user._id,
        event: eventId,
      })

    if (
      existingRegistration &&
      existingRegistration.status === "REGISTERED"
    ) {
      return res.status(409).json({
        success: false,
        message: "You are already registered for this event",
      })
    }

    let registration

    if (
      existingRegistration &&
      existingRegistration.status === "CANCELLED"
    ) {
      existingRegistration.status = "REGISTERED"
      existingRegistration.registeredAt = new Date()

      registration = await existingRegistration.save()
    } else {
      registration = await Registration.create({
        student: req.user._id,
        event: eventId,
        status: "REGISTERED",
      })
    }

    event.registeredCount += 1
    await event.save()

    const populatedRegistration =
      await Registration.findById(registration._id)
        .populate("student", "name email")
        .populate(
          "event",
          "title date venue category eventType status"
        )

    res.status(201).json({
      success: true,
      message: "Successfully registered for event",
      registration: populatedRegistration,
    })
  } catch (error) {
    next(error)
  }
}

// Get student's registrations
const getMyRegistrations = async (req, res, next) => {
  try {
    const registrations = await Registration.find({
      student: req.user._id,
    })
      .populate(
        "event",
        "title description category eventType venue date startTime endTime capacity registeredCount status"
      )
      .sort({ registeredAt: -1 })

    res.status(200).json({
      success: true,
      count: registrations.length,
      registrations,
    })
  } catch (error) {
    next(error)
  }
}

// Get registrations for an event
const getEventRegistrations = async (req, res, next) => {
  try {
    const { eventId } = req.params

    const event = await Event.findById(eventId)

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      })
    }

    const registrations = await Registration.find({
      event: eventId,
    })
      .populate("student", "name email")
      .populate("event", "title date venue")
      .sort({ registeredAt: -1 })

    res.status(200).json({
      success: true,
      count: registrations.length,
      registrations,
    })
  } catch (error) {
    next(error)
  }
}

// Cancel registration
const cancelRegistration = async (req, res, next) => {
  try {
    const { eventId } = req.params

    const registration = await Registration.findOne({
      student: req.user._id,
      event: eventId,
    })

    if (!registration) {
      return res.status(404).json({
        success: false,
        message: "Registration not found",
      })
    }

    if (registration.status === "CANCELLED") {
      return res.status(400).json({
        success: false,
        message: "Registration is already cancelled",
      })
    }

    if (registration.status === "ATTENDED") {
      return res.status(400).json({
        success: false,
        message: "Attended registrations cannot be cancelled",
      })
    }

    registration.status = "CANCELLED"

    await registration.save()

    const event = await Event.findById(eventId)

    if (event) {
      event.registeredCount = Math.max(
        0,
        event.registeredCount - 1
      )

      await event.save()
    }

    res.status(200).json({
      success: true,
      message: "Registration cancelled successfully",
      registration,
    })
  } catch (error) {
    next(error)
  }
}

module.exports = {
  registerForEvent,
  getMyRegistrations,
  getEventRegistrations,
  cancelRegistration,
}