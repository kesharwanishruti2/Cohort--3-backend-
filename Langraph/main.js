import { getSettingsFiles,saveApiKey,getAPiKey } from "./src/utils/file.utils.js";
import rl from "./src/utils/readline.js"
import initGraph from "./src/graph/graph.js";
async function main(){
    const settings = await getSettingsFiles()
    console.log(settings)
    if(!settings.apiKey){
        const apiKey = await rl.question("Please enter your api key:")
        await saveApiKey(apiKey)
    }
    // const apiKey = await getAPiKey()
    // console.log(apiKey)

    //rl.close()
    const response = await getAPiKey()
    if(response.error){
        console.error("Invalid or expired APi Key")
        const apiKey = await rl.question("please enter your Api key:")
        await saveApiKey(apiKey)
        return main()
    }
    const apiKey = response.apiKey
    await initGraph()
    rl.close()
}
export default main