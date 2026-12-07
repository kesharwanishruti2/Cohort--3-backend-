import dotenv from "dotenv"
dotenv.config()

const config={
    MONGO_URI:process.env.MONGO_URI,
    Razorpay_KEY_ID : process.env.Razorpay_KEY_ID,
    Razorpay_KEY_SECRET : process.env.Razorpay_KEY_SECRET
}
export default Object.freeze(config)