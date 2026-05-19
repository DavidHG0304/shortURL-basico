import mongoose from "mongoose";

const UrlSchema = new mongoose.Schema({

    email: {
        type: String,
        required: true
    },

    originalUrl: {
        type: String,
        required: true
    },

    shortCode: {
        type: String,
        required: true,
        unique: true
    },

    active: {
        type: Boolean,
        default: true
    },

    clicks: {
        type: Number,
        default: 0
    }

}, {
    timestamps: true
});

export default mongoose.model("Url", UrlSchema);