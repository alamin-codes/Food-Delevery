// db.js
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

export const connectDB = async () => {
  try {
    console.log("Connecting to MongoDB...");

    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "Food_dell",
      serverSelectionTimeoutMS: 10000,
    });

    console.log("MongoDB Connected ✔️");
  } catch (error) {
    console.log("❌ MongoDB Connection Error:");
    console.log(error.message);
  }
};