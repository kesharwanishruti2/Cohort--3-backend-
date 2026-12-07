const {default:mongoose} = require("mongoose")
const connectDb = async ()=>{
    try{
await mongoose.connect(
    "mongodb+srv://kesharwanishruti23_db_user:COHORT12345@cluster0.3uxi8s3.mongodb.net/"
);
console.log("mongodb connected")
    }
    catch(error){
        console.log("error in db",error)
    }
}
module.exports = connectDb;