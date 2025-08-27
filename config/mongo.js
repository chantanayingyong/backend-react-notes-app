import mongoose from "mongoose";

//การเข้าถึง .env ใช้ process ของ node ในการเข้าถึง
export const connectMongo = async (uri = process.env.MONGO_URI) => {
  if (!uri) throw new Error("Missing MONGO_URI or MongoDB connection string.");

  //ก่อน connect Database (try-catch) ควรใส่ event listener
  //Attach event listeners BEFORE connecting
  mongoose.connection.on("connected", () => {
    console.log("Connected to MongoDB database");
  });

  mongoose.connection.on("error", (err) => {
    console.error("MongoDB connection error:", err);
  });

  mongoose.connection.on("disconnected", () => {
    console.warn("MongoDB disconnected");
  });

  try {
    await mongoose.connect(uri);
  } catch (err) {
    console.error("Initial MongoDB connection failed", err);
    throw err;
  }
};
