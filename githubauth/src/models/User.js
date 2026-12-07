import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        unique:true,
        type:String,
        lowercase:true,
        trim:true
    },
    provider:{
        type:String,
        enum:["google","github"]
    },
    githubId:{
        type:String,
        unquie:true,
        sparse:true
    },
    googleId:{
    type:String,
    unqiue:true,
    sparse:true,
    },

    avatar: {
        type: String
    },
},{timestamp:true}
)

const gito =  mongoose.model("User",userSchema)
export default gito