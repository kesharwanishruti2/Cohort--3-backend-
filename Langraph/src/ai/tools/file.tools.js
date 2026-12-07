import {tool} from "langchain";
import * as z from "zod"
import fs from "fs/promises"


/**
 * Create/Update multiple files at once (create one if not)
 */
export const UpsertFiles = tool(
    async function ({files }){
     await Promise.all( files.map(async file =>{
         console.log("File path:", file.path)
         console.log("File content:", file.content)
         return await fs.writeFile(file.path,file.content)
     }))
     return "file created successfully"
    },
    {
        name:"UpsertFiles",
        description:"Create/Update multiple files at once (create one if not existed ) ",
        schema:z.object({
            files:z.array(z.object({
                path:z.string().describe("absoulte path of the file to be created/update"),
                content:z.string().describe("content of the file to be created/updated")
            }))
        })
    }
)

console.log("Current directory:", process.cwd())
export const deleteFilesTool = {}

/**
 * list all the folder (recursively) and files  in the current folder (ignore folders like node module )
 */
// export const listFiles = (
//     async function ({folder}){
//     const results = []
//     async function traverse(currentFolder){
//         const entires = await fs.readdir(currentFolder,{withFileTypes:true})
//         for(const entry of entires ){
//             const fullPath = `${currentFolder}/${entry.name}`
//             if(entry.isDirectory()){
//                 if(entry.name === "node_modules") continue 
//                 await traverse(fullPath)
//             }
//             else{
//                 results.push(fullPath)
//             }
//         }
//     }
//     await traverse(folder)
//     return JSON.stringify(results)
//     },{
//         name:"listFiles",
//         description:"List all the folder( recursively) and files in the current folder (ignore folders like node_module)",
//         schema:z.object({
//             folder:z.string().describe("absoulte path of the folder to list ")
//         })
//     }
// )

export const listFiles = tool(
    async function ({ folder }) {
        const results = []

        async function traverse(currentFolder) {
            const entries = await fs.readdir(currentFolder, {
                withFileTypes: true
            })

            for (const entry of entries) {
                const fullPath = `${currentFolder}/${entry.name}`

                if (entry.isDirectory()) {
                    if (entry.name === "node_modules") continue

                    await traverse(fullPath)
                } else {
                    results.push(fullPath)
                }
            }
        }

        await traverse(folder)

        return JSON.stringify(results)
    },
    {
        name: "listFiles",
        description: "List all folders recursively and files in the current folder (ignore folders like node_modules)",
        schema: z.object({
            folder: z.string().describe(
                "Absolute path of the folder to list"
            )
        })
    }
)

export const readFiles = tool(
    async function ({files}){
        const result = await Promise.all(files.map(async file =>{
            const content  = await fs.readFile(file.path,"utf-8")
            return {path: file.path,content}
        }))
        return  JSON.stringify(result)
    },
    {
        name:"readFiles",
        description:"Read the content of multiple files at once ",
        schema:z.object({
            files:z.array(z.object({
                path:z.string().describe("absoulte path of the file to be read ")
            }))
        })
    }

)