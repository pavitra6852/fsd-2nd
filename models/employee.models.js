import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    department: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    salary: {
        type: Number,
        required: true,
        min: 0
    },
    age: {
        type: Number,
        required: true,
        min: 20
    },
    joiningDate: {
        type: Date,
        required: true
    },
    profile_url: {
        type: String,
        required: false,
        trim: true
    }
}, { timestamps: true })

export default mongoose.model("Employee", employeeSchema);