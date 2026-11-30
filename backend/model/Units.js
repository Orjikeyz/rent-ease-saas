
const mongoose = require("mongoose");

const unitSchema = new mongoose.Schema(
    {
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

        unit_description: {
            type: String,
            trim: true,
            default: ""
        },

        rent_amount: {
            type: Number,
            required: [true, "Rent amount is required"],
            min: [0, "Rent amount cannot be negative"]
        },

        status: {
            type: String,
            enum: ["vacant", "occupied"],
            default: "vacant"
        }
    },
    {
        timestamps: true
    }
);

const Unit = mongoose.model("Unit", unitSchema);

module.exports = Unit;
