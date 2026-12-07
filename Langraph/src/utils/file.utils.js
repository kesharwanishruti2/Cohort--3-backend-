import fs from "fs/promises"
import {CONFIG_DIR,HOME_DIR } from "./constant.js"
import path from "path"
import axios from "axios"
/** 
 * Return the content of the settings file (create if it doesn't exist) 
 */
export async function getSettingsFiles(){
    //Ensure the config directory exists
    try{
      await fs.access(CONFIG_DIR)
    }
    catch(err){
        await fs.mkdir(CONFIG_DIR,{recursive : true })
    }

    const SettingsFilePath = path.join(CONFIG_DIR,"settings.json")
    try{
        await fs.access(SettingsFilePath)
        const content = await fs.readFile(SettingsFilePath,"utf-8")
        return JSON.parse(content)

    }catch(err){
        await fs.writeFile(SettingsFilePath,JSON.stringify({}))
        return {}
    }
}
/**
 * Save API key to the settings file  
 * 
 */
export async function saveApiKey(apiKey){
    const SettingsFilePath = path.join(CONFIG_DIR,"settings.json")
    const settingsContent = await getSettingsFiles() 
    await fs.writeFile(SettingsFilePath,JSON.stringify({...settingsContent,apiKey}))
    console.log("API key saved successfully")
}

/**
 * Get API key from the setting file 
 */
export async function getAPiKey() {
    const settings = await getSettingsFiles()
    const apiKey = settings.apiKey || null
  if(!apiKey){
  return  {
  error:"Api Key not found in settings file " 
    }
  
  }

  try{
    const response = await axios.get("https://api.groq.com/openai/v1/models",{
        headers:{
            "Authorization":`Bearer ${apiKey}`
        }
    })
    return {
        apiKey
    }
  } catch(err) {
    console.log("Error message:", err.message)
    console.log("Status:", err.response?.status)
    console.log("Response:", err.response?.data)

    return {
        error: "Invalid API key"
    }
}
    
  }
