import mongoose from "mongoose";

let isConnected = false;

const connectToDB = async () => {
  if (isConnected) return;

  try {
    const connectionUrl =
      "mongodb+srv://next_user:dM3oHQOqYbxpsTqa@cluster0.auwldlr.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

    const conn = await mongoose.connect(connectionUrl, {
      dbName: "blogdb", // DB name specify করো
    });

    isConnected = true;
    console.log("✅ Blog database connected:", conn.connection.host);
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    throw error;
  }
};

export default connectToDB;
