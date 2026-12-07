import {Server} from "socket.io"







// iska paramerter mai humase  aka function pass hoga 
export default function initializeSocket(httpServer){
    const io = new Server(httpServer)
    io.on("connection",(socket)=>{
        console.log("A user connected:",socket.id)

    socket.on("elon",(msg)=>{
        console.log(msg)
        io.emit("musk")
    })
    socket.on("disconnect",()=>{
        console.log("A user connected:",socket.id)
    })
    })
}