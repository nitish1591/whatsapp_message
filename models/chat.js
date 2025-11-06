const mongoose=require("mongoose");
const chatSchme=new mongoose.Schema(
    {
        from:{
            type:String,
            require:true
        },
        to:{
            type:String,
             require:true
        },
        msg:{
            type:String
        },
        create_at:{
            type:Date,
             require:true
        }

    }
);

const Chat=mongoose.model("Chat",chatSchme);
module.exports= Chat;
