import mongoose from "mongoose"

export default async function connectdB() {
    try{
  await mongoose.connect(process.env.MONGO_URI)
  console.log("MONGO URI exists:", !!process.env.MONGO_URI);
  console.log("MongoDB connected")
    }
    catch(error){
  console.error("Error connecting to MongoDB:",error)
    }
}