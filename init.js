const mongoose=require("mongoose");
const Chat=require("./models/chat.js");

main()
.then(()=>{
  console.log("connection sucesful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');


};



let allChat=[
    { from: "Aarav", to: "Ishaan", msg: "hello", create_at: new Date() },
  { from: "Meera", to: "Riya", msg: "how are you?", create_at: new Date() },
  { from: "Kabir", to: "Anaya", msg: "let's meet today", create_at: new Date() },
  { from: "Tanya", to: "Dev", msg: "did you get my email?", create_at: new Date() }
 
  

    
];

Chat.insertMany(allChat);