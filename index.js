const express = require('express');
const app = express();
const path=require('path');
const Chat=require("./models/chat.js");

app.set('views',path.join(__dirname,"views"));
app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname,"public")));

app.use(express.urlencoded ({extended:true}));



const mongoose = require('mongoose');

main()
.then(()=>{
  console.log("connection sucesful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');


}


app.get('/chat',async(req,res)=>{
  let chat=await Chat.find();
  console.log(chat);
  res.render("index.ejs",{chat});


});

app.post('/chat',(req,res)=>{
  let {from,to,msg}=req.body;
  let newchat= new Chat({
    from:from,
    to:to,
    msg:msg,
    create_at:new Date
  });
  newchat.save().then(res=> console.log("chat was saved"));
  res.redirect("/chat");
});


app.get('/chat/:id/edit',async(req,res)=>{
  let {id}=req.params;
  let chat=await Chat.findById(id);
  res.render("edit.ejs",{chat});
});


app.get('/chat/new',(req,res)=>{
  res.render("new.ejs");
});

app.get('/', (req, res) => {
  res.send('Hello from Express!');
});



app.listen(8080, () => {
  console.log('Express server running on http://localhost:8080/chat');
});
