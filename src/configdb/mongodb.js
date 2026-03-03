import mongoose from "mongoose";
import { env } from "./env.js";

// MongoDB connection URI
const uri = env.MONGODB_URI;
export const poolMongo = async () => {
    try {
        await mongoose.connect(uri, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('Connected to the MongoDB database');
    } catch (err) {
        console.error('Error connecting to the MongoDB database', err);
        process.exit(1);
    }
}

export const mongoPool = mongoose.connect(uri)