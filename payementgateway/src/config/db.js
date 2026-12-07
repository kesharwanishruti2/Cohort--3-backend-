import mongoose from "mongoose"
import config from "./congfig.js"


export default async function(){
    await mongoose.connect(config.MONGO_URI)
    console.log("connected to mongodb")
}