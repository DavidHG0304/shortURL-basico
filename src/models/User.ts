import moongose from "mongoose";

const UserSchema = new moongose.Schema({

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    isVerified: {
        type: Boolean,
        default: false
    },

    verificationCode: {
        type: String,
    }
}, {
    timestamps: true
});

export default moongose.model("User", UserSchema);