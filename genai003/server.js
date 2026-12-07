import { ChatGroq } from "@langchain/groq";
import dotenv from "dotenv"

import rl from "readline/promises";

dotenv.config();
const model = new ChatGroq({
    model:"openai/gpt-oss-120b",
    apiKey:process.env.GROQ_API_KEY
})
const readline = new rl.createInterface({
    input:process.stdin,
    output:process.stdout
})

const message = []
while(true){
    const userInput = await readline.question("Enter a your Input : ");
    message.push({
        role:"user",
        content:userInput
    })
    const stream = await model.stream(message)
    let aiMessage = ""
    for await(const chunk of stream){
        aiMessage += chunk.content
        process.stdout.write(chunk.content)
    }
    message.push({
     role:"assistant",
     content:aiMessage
    })
    process.stdout.write("\n")
}
