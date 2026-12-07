import {ChatCohere, CohereEmbeddings} from "@langchain/cohere"
import dotenv from "dotenv"
import { Pinecone } from "@pinecone-database/pinecone";
import { HumanMessage,ToolMessage,AIMessage } from "langchain";
dotenv.config();

const userInput = "tell me about Arav's final year or office live "
//___________________________________________initalize Embedding Model__________________________________________
const embeddings = new CohereEmbeddings({
    apiKey:process.env.COHERE_API_KEY,
    model:"embed-v5.0-fast",
})

//________________________________________create vector representation of user input_______________________________________
const vector = await embeddings.embedQuery(userInput)
//console.log(vector)
//_______________________________________________Initilaize PineCone clinet_____________________________
const pc = new Pinecone({apiKey:process.env.PINECONE_API_KEY})
const index = pc.Index({
    name:"cohort-rag",
    host:"https://cohort-rag-3zeb9z2.svc.aped-4627-b74a.pinecone.io"
})

//_________________________________________query PineCone index with vector_______________________________________________
const results = await index.documents.search({
    topK:3,
    scoreBy:[
        {
            type:'dense_vector',
            field:['embedding'],
             values:vector 
        }
    ],
    includeFields:['content']
   
})
console.log(results)
const model = new ChatCohere({
    model:"command-a-03-2025",
    apikey:process.env.COHERE_API_KEY
})

const message = []
message.push(new HumanMessage(userInput))
message.push(new ToolMessage({
    content:JSon.stringify(results)
}))
// console.log(response)
const aiResponse = await model.stream(message)
for await(const chunk of aiResponse){
    process.stdout.write(chunk.text)
}

// const response = await model.invoke(userInput)
// console.log(response)