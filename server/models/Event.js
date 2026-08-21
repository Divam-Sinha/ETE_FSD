const mongoose = require("mongoose")

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Event title is required"],
      trim: true,
      minlength: 3,
      maxlength: 150,
    },

    description: {
      type: String,
      required: [true, "Event description is required"],
      trim: true,
      minlength: 10,
    },

    category: {
      type: String,
      required: [true, "Category is required"],
      enum: [
        "technical",
        "academic",
        "cultural",
        "sports",
        "other",
      ],
    },

    eventType: {
      type: String,
      required: [true, "Event type is required"],
      enum: [
        "workshop",
        "seminar",
        "conference",
        "hackathon",
        "webinar",
      ],
    },

    venue: {
      type: String,
      required: [true, "Venue is required"],
      trim: true,
    },

    date: {
      type: Date,
      required: [true, "Event date is required"],
    },

    startTime: {
      type: String,
      required: [true, "Start time is required"],
    },

    endTime: {
      type: String,
      required: [true, "End time is required"],
    },

    capacity: {
      type: Number,
      required: [true, "Capacity is required"],
      min: [1, "Capacity must be at least 1"],
    },

    registeredCount: {
      type: Number,
      default: 0,
      min: 0,
    },

    status: {
      type: String,
      enum: [
        "DRAFT",
        "PUBLISHED",
        "ONGOING",
        "COMPLETED",
        "CANCELLED",
      ],
      default: "DRAFT",
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
)

module.exports = mongoose.model("Event", eventSchema)