import Razorpay from "razorpay";
import config from "./congfig.js"
const razorpayInstance = new Razorpay({
    key_id:config.Razorpay_KEY_ID,
    key_secret:config.Razorpay_KEY_SECRET
})
 
export default razorpayInstance