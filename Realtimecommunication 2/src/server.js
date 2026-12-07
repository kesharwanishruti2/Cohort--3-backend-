import app from "./app/app.js"
import {createServer} from "node:http"
import initializeSocket from "./sockets/socket.server.js"

const httpServer = new createServer(app )
initializeSocket(httpServer)

httpServer.listen(5000,()=>{
    console.log("server is running on port 3000")
})