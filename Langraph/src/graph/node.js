import { ChatGroq } from "@langchain/groq"
import {getAPiKey} from "../utils/file.utils.js"
import { AIMessage } from "langchain"
import { UpsertFiles,readFiles,listFiles } from "../ai/tools/file.tools.js"
import * as fileTools from "../ai/tools/file.tools.js"

/**
 * fileTools = {
 * upsertFile = Tool,
 * deleteFilesTool : {}    
 * 
 * }
 */



/**
 * Handles the LLM node logic for the state graph.
 * @param {Object} state - The current state of the graph.
 * @returns {Promise<Object>} - The updated state after processing.
 */
export async function LLMNode(state,config){
    console.log(config)
    //mainly in config we only read the data 
    const model = new ChatGroq({
        model:"openai/gpt-oss-120b",
        apiKey:((await getAPiKey())).apiKey,
    })
    const modelWithTool = model.bindTools([UpsertFiles,readFiles,listFiles])
    // bind tool file tak pochna ka access deta hai  or usko read karne mai madata agar na use karo toa text format mai vo app ko output dega 
        
    // console.log(state)
    // return state

    // const stream = await model.stream(state.messages)
    const stream = await modelWithTool.stream(state.messages)
    process.stdout.write("[AI]:")
    let aiMessage = null
    for await(const chunk of stream){
        process.stdout.write(chunk.content)
        if(!aiMessage){
      aiMessage = chunk
        }
        else{
        aiMessage = aiMessage.concat(chunk)
        }
    //     aiMessage +=chunk.content
    //      console.log("TOOL CHUNKS:", chunk.tool_call_chunks)
    // console.log("TOOL CALLS:", chunk.tool_calls)
    } 
    process.stdout.write("\n")

    return {
        messages:[
    ...state.messages,
    aiMessage
    // new AIMessage(aiMessage)
]
    }
}

/**
 * Handle the tool_calls from the AI
 * @Param {object} State - The state of the Graph
 * @returns {Promise<Object>} - The updated state after handling tool calls
 */

export async function ToolNode(state, config){
    const lastMessage = state.messages[state.messages.length - 1]
    const toolCalls = lastMessage.tool_calls || []

    console.log("FileTools:", fileTools)
    console.log("Available keys:", Object.keys(fileTools))

    const toolResults = []

    for (const toolCall of toolCalls) {
        console.log("Tool name:", toolCall.name)

        switch (toolCall.name) {
            case "upsertFiles":
                process.stdout.write(`[Tool]: Updating/creating files ${JSON.stringify(toolCall.args.files.map(f => f.path).join(", "))}\n`)
                {
                    const result = await fileTools.UpsertFiles.invoke(toolCall)
                    toolResults.push(result)
                }
                break;

            case "readFiles":
                process.stdout.write(`[Tool]: Reading files ${JSON.stringify(toolCall.args.files.map(f => f.path).join(", "))}\n`)
                {
                    const readResult = await fileTools.readFiles.invoke(toolCall)
                    toolResults.push(readResult)
                }
                break;

            case "listFiles":
                process.stdout.write(`[Tool]: Listing files\n`)
                {
                    const listResult = await fileTools.listFiles.invoke(toolCall)
                    toolResults.push(listResult)
                }
                break;

            default:
                process.stdout.write(`[Tool]: Unknown tool ${toolCall.name}\n`)
                break;
        }
    }

    return {
        messages: [
            ...state.messages,
            ...toolResults
        ]
    }
}