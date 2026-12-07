import { PDFParse } from "pdf-parse"
import dotenv from "dotenv"
import fs  from "fs/promises" 
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { CohereEmbeddings } from "@langchain/cohere";
import { Pinecone } from "@pinecone-database/pinecone";

dotenv.config();
const parser = new PDFParse({
    data:await fs.readFile("./story (1).pdf")
})

//________________________________________Extract all the files from pdf file___________________________
const text = (await parser.getText({pageJoiner:" "})).text;
// console.log(text.text)

//______________________________________split the text into chunks_____________________________________
const textSpiltter = new RecursiveCharacterTextSplitter({ 
     chunkSize: 500,
     chunkOverlap:100 
    })

//______________________________Split the text into chunks _____________________________________________
const chunks = await textSpiltter.splitText(text);
console.log(chunks) 
//________________________________________Initialize embeddings [embeddings model] _______________________________
// const embeddings = new CohereEmbeddings({
//     model:"embed-v5.0-fast",
//     apiKey:process.env.COHERE_API_KEY 
// })

//---------------------------------------Embed the text chunks-----------------------------------------------------------
const vector = await embeddings.embedDocuments(chunks)
console.log(vector)
//___________________________________________Inilatize the pinecone client________________________________________________
const pc = new Pinecone({apiKey:process.env.PINECONE_API_KEY})
const index = pc.Index({
    name:"cohort-rag",
    host:"https://cohort-rag-3zeb9z2.svc.aped-4627-b74a.pinecone.io"
})
await index.documents.upsert({
    documents:vector.map((vector,index)=>{
        return {
          _id:`chunk-${index}`,
          embedding:vector ,    
          content:chunks[ index ]
        }
    })
})
