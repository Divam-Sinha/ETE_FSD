const mongoose = require("mongoose")

const registrationSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Student is required"],
    },

    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: [true, "Event is required"],
    },

    status: {
      type: String,
      enum: ["REGISTERED", "CANCELLED", "ATTENDED"],
      default: "REGISTERED",
    },

    registeredAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
)

// Prevent the same student from registering
// for the same event more than once.
registrationSchema.index(
  {
    student: 1,
    event: 1,
  },
  {
    unique: true,
  }
)

module.exports = mongoose.model(
  "Registration",
  registrationSchema
)