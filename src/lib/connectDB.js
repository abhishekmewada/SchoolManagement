import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    if (mongoose.connection.readyState >= 1) {
      return; // already connected
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log("checking-----------", process.env.MONGO_URI);
    
    console.log("MongoDB Connected ");
  } catch (error) {
    console.log("DB Error:", error);
  }
};