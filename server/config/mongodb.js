import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

// FIX 1: Declare mongoURL properly
const mongoURL = process.env.MONGODB_URI;

const connectDB = async () => {
    try {
        console.log('Mongo URL is:', mongoURL);

        mongoose.connection.on('connected', () => {
            console.log("MongoDB Connected Successfully");
        });

        mongoose.connection.on('error', (err) => {
            console.error("MongoDB Connection Error:", err);
        });

        mongoose.connection.on('disconnected', () => {
            console.log("MongoDB Disconnected");
        });

        // FIX 2: Do NOT add /imagify again
        await mongoose.connect(mongoURL, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });

        console.log("MongoDB Connection Attempted");
    } catch (error) {
        console.error("MongoDB Connection Failed:", error);
        process.exit(1);
    }
};

export default connectDB;
