import { ChatGroq } from "@langchain/groq";
import dotenv from "dotenv"
import rl from "readline/promises"

dotenv.config();

const readline = new rl.createInterface({
    input:process.stdin,
    output:process.stdout
})

const model = new ChatGroq({
    model:"openai/gpt-oss-120b",
    apiKey:process.env.GROQ_API_KEY
})

while(true){
    const userInput = await readline.question("Enter your input :")
    const response = await model.invoke(userInput)
    console.log(response.content)
}

