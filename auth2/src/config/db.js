import mongoose from "mongoose";
import  dotenv from "dotenv";
dotenv.config()
console.log("MONGO:", process.env.MONGO_URI)
export async function connectDB(){
await mongoose.connect(process.env.MONGO_URI)


console.log("Mongodb connected succesfully"); 
}