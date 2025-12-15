import mongoose from "mongoose";


export async function connectToDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI!);
  } catch (error) {
    console.log("cant connected to database " + error);
  }
}
export async function disconnectFromDatabase() {
  try {
    await mongoose.disconnect();
  } catch (error) {
    console.log("somthing went wrong " + error);
  }
}