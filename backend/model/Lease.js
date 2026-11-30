
const mongoose = require("mongoose");

const leaseSchema = new mongoose.Schema(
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

        start_date: {
            type: Date,
            required: [true, "Lease start date is required"]
        },

        end_date: {
            type: Date,
            required: [true, "Lease end date is required"],
            validate: {
                validator: function (value) {
                    return !this.start_date || value > this.start_date;
                },
                message: "End date must be after start date"
            }
        },

        rent_amount: {
            type: Number,
            required: [true, "Rent amount is required"],
            min: [0, "Rent amount cannot be negative"]
        },

        status: {
            type: String,
            enum: ["active", "expired", "terminated"],
            default: "active"
        }
    },
    {
        timestamps: true
    }
);

const Lease = mongoose.model("Lease", leaseSchema);

module.exports = Lease;
