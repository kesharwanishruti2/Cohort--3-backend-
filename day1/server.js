let http = require("http");
let server = http.createServer((req,res)=>{
    console.log("Maine tumharai batta sun li hai ")
    res.end("ok mene tumhari bata sun li hai")
})
server.listen(3000,()=>{
    console.log("server is running on port 3000 ")
})
