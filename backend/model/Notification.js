
const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
    {
        tenant_id: {
            type: String,
            required: [true, "Tenant ID is required"],
            trim: true
        },

        property_id: {
            type: String,
            required: [true, "Property ID is required"],
            trim: true
        },

        unit_number: {
            type: String,
            required: [true, "Unit number is required"],
            trim: true
        },

        title: {
            type: String,
            required: [true, "Notification title is required"],
            trim: true
        },

        message: {
            type: String,
            required: [true, "Notification message is required"],
            trim: true
        },

        type: {
            type: String,
            enum: [
                "rent_reminder",
                "payment_received",
                "lease_expiry",
                "maintenance",
                "general"
            ],
            default: "general"
        },

        isRead: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
);

const Notification = mongoose.model("Notification", notificationSchema);

module.exports = Notification;
