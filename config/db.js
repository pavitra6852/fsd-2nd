import mongoose from "mongoose";
const connectDB = async () => {
    try {
        await mongoose.connect(
        );
        console.log("MongoDB connected");
    } catch (error) {
       console.log("MongoDB connection failed:", error);
    }
}

export default connectDB;
