import { ChatGroq } from "@langchain/groq";
import dotenv from "dotenv"
import {tool,createAgent, context} from "langchain"
import rl from "readline/promises"
import { StateGraph, START, END } from "@langchain/langgraph";
import  * as z from "zod"
dotenv.config()
const model = new ChatGroq({
    model:"openai/gpt-oss-120b",
    apiKey:process.env.GROQ_API_KEY
})


//____________________________________________LLM Node_________________________________________________
//_____________________________________________________________________________________________________
async function LLMNode(state){
    console.log("LLMNode state:",state)
    return{
       messages:[ ...state.messages,
        {
            role:"assistance ",
            content:"Hello ,user!"
        }]
    }
}


const graph = new StateGraph(z.object({
    messages:z.array(z.any())
})) 
.addNode("LLMNode",LLMNode)
.addEdge(START,"LLMNode")
.addEdge("LLMNode",END)
.compile()
const graphResult = await graph.invoke({
    messages:[
        {
            role:"user",
            content:"Hello , world"
        }
    ]
}) 
console.log("Graph Result:",graphResult)



const event = []
const createEventTools =tool(
    async function ({date,title ,description}) {
        console.log("Creating event : ",{date,title,description})
        event.push({
            date,
            title,
            description
        })
        return "Event created"
    },{
        name:"Create_Event",
        description:"create a new Event with date title descriptions ",
        schema:z.object({
            date:z.string(),
            title:z.string(),
            description:z.string()
        })

    }
)
const getEventTool  = tool(
    async function({}){
     console.log("Retreving events:",event)
    return event
    },{
        name:"Get_Events",
        description:"Get all stored event",
        schema:z.object({})
    }
)
const readline =  rl.createInterface({
    input:process.stdin,
    output:process.stdout
})
const agent = createAgent({
    model,
    tools:[createEventTools,getEventTool]
})



    const userInput = await readline.question("Enter your Input :")
    const response = await agent.invoke({
        messages:[{
            role:"user",
            content:userInput
        }]
    })
    console.log(response)
   