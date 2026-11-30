
const mongoose = require("mongoose");

const tenantSchema = new mongoose.Schema(
    {
        property_user_id: {
            type: String,
            required: [true, "Property user ID is required"],
            trim: true
        },

        property_id: {
            type: String,
            required: true,
            trim: true
        },

        tenant_id: {
            type: String,
            required: true,
            trim: true
        },

        firstName: {
            type: String,
            required: [true, "First name is required"],
            trim: true
        },

        lastName: {
            type: String,
            required: [true, "Last name is required"],
            trim: true
        },

        email: {
            type: String,
            required: [true, "Email is required"],
            lowercase: true,
            trim: true
        },

        phone: {
            type: String,
            required: [true, "Phone number is required"],
            trim: true
        },

        status: {
            type: String,
            enum: ["pending", "active", "inactive"],
            default: "pending"
        }
    },
    {
        timestamps: true
    }
);

const Tenant = mongoose.model("Tenant", tenantSchema);

module.exports = Tenant;
