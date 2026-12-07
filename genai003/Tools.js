import { ChatGroq } from "@langchain/groq";
import dotenv from "dotenv"
import {tool,createAgent} from "langchain"
import  * as z from "zod"
import rl from "readline/promises";

dotenv.config();
const model = new ChatGroq({
    model:"openai/gpt-oss-120b",
    apiKey:process.env.GROQ_API_KEY
})

const event = []
const createEventTools = tool(
    async function({date,title,description}){
        console.log("Creating event:",{date,title,description})
        event.push({
            date,
            title,
            description
        })
        return "Event created"
    },{
        name:"Create_Event",
        description:"create a new Event with date title and descriptions",
        schema:z.object({
            date:z.string(),
            title:z.string(),
            description:z.string()
        })
    }

)
const getEventsTools = tool(
    async function({}){
        console.log("Retreving events:",event)
    return event
    },
     {
        name:"Get_Events",
        description:"Get all stored events",
        schema: z.object({})
    }
 
)
const readline = new rl.createInterface({
    input:process.stdin,
    output:process.stdout
})


const agent = createAgent({
    model,
    tools:[createEventTools,getEventsTools]
})

while(true){
    const userInput = await readline.question("Enter your Input :")
    const stream = await agent.stream({
        messages:[
            {
                role:"user",
                content:userInput
            },
        ]
    },{streamMode:"messages"})
    for await(const [chunk] of stream){
console.log(chunk)
process.stdout.write(chunk.content)
    }
    process.stdout.write("\n")

}