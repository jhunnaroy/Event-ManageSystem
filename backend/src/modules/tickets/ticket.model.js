import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema(
  {
    eventId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
      index: true,
    },

    organizationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Organization",
      required: true,
      index: true,
    },

    ticketName: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      enum: ["general", "student", "vip", "other"],
      default: "general",
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
    },

    sold: {
      type: Number,
      default: 0,
      min: 0,
    },

    remaining: {
      type: Number,
      default: 0,
      min: 0,
    },

    price: {
      type: Number,
      default: 0,
      min: 0,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

ticketSchema.index({ eventId: 1, category: 1 });

const Ticket = mongoose.model("Ticket", ticketSchema);

export default Ticket;