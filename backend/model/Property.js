
const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
    {
        property_id: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        property_user_id: {
            type: String,
            required: true,
            trim: true
        },

        property_name: {
            type: String,
            required: [true, "Property name is required"],
            trim: true
        },

        address: {
            type: String,
            required: [true, "Property address is required"],
            trim: true
        },

        total_apartment: {
            type: Number,
            required: [true, "Total apartments is required"],
            min: 1
        }
    },
    {
        timestamps: true
    }
);

const Property = mongoose.model("Property", propertySchema);

module.exports = Property;
