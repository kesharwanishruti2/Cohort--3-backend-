import express from "express"
import paymentRouter from "../route/payement.routes.js"
import morgan from "morgan"
const app = express()
app.use(express.json())
app.use(morgan("dev"))
app.use("/payment",paymentRouter)
export default app