import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        email:{
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        password:{
            type: String,
            required: true
        },
        name:{
            type: String,
            required: true
        },
        verificationToken:{
            type: String
        },
        verificationTokenExpiresAt:{
            type: Date
        },
        isVerified:{
            type: Boolean,
            default: false
        },
        resetPasswordToken:{
            type: String
        },
        resetPasswordExpiresAt:{
            type: Date
        },
        createdAt:{
            type: Date,
            default: Date.now
        }
    }
);

const User = mongoose.model("User", userSchema);

export default User;