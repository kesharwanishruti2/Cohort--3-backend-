import { ChatGroq } from "@langchain/groq";
import dotenv from "dotenv"
import rl from "readline/promises"

dotenv.config();

const readline = new rl.createInterface({
    input:process.stdin,
    output:process.stdout
})
const userInput = await readline.question("Enter your input :")
 console.log(userInput)
 readline.close()
//sirf input le ka jo liye vahi print kara ka banda kar diya 