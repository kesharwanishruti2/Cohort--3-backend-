import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:String,

    },
    email:{
        unique:true,
        type:String,
        required:String, 
    },
    password:{
        type:String,
        required:true
    },

},{timestamps:true}) 
const User = mongoose.model("User",userSchema);
