const express = require("express");
const app = express();
//yw middle war jo  except karta hai json data 
app.use(express.json())
let users = [];


//create
app.post("/create",(req,res)=>{
let body = req.body;

users.push(body)
    res.send("user sucessfully saved")
});

//Delete
app.delete("/delete/:id",(req,res)=>{
let {id} = req.params;
id = Number(id);
let userData = users.filter((val)=>val.id !== id);
console.log(userData)
users = userData;
 res.send(userData)

});

//update 
app.put("/update/:id",(req,res)=>{
    let {id} = req.params
    id = Number(id);
    let {name} = req.body

    let updatedUser = users.map((val)=>{
      return  val.id === id ?{...val,name}:val
    })
    users = updatedUser;
console.log("id:", id);
console.log("users:", users);
    res.send(updatedUser);
})

//get - Read
app.get("/", (req,res) => {
    res.send(users);
});

let port = 3000;

app.listen(port, () => {
    console.log(`server is Running on port ${port}`);
});