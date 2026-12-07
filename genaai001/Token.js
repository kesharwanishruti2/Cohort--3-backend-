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
  const stream = await model.stream([
    {
    role:"user",
    content:userInput
    }
])
  for await(const chunk of stream){
    process.stdout.write(chunk.content)
    // console.log(chunk.content)
    // console.log(chunk.text)
    //it bot print same thing 
    // process.stdout.write(chunk.content)//ye paragraph mai convert kar ka de ga jaise already atta hai  
  
  }
 process.stdout.write("\n")
}

//readline same line mai hi code ko input ko return kar deta hai isliye hum isko new line lena pata hai for loop mai 
//AI cannot recoginze the things are there 