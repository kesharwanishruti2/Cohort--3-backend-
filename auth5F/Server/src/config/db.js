
import config from "../config/config.js"
import mongoose from "mongoose"

async function connectDB(){
    await mongoose.connect(config.MONGO_URI)
    console.log("MongoDB Connected Successfully")
}
export default connectDB