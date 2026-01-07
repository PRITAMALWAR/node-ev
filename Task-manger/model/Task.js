


const mongoose  = require("mongoose")


const taskSehema = new  mongoose.Schema({

    title :{
        type:String,
    },

    description :{
        type: String,
    },

    status:{
        type:String,
        enum:["panding","in-process","complete"],
        default:"panding"
    },
    priority:{
        type:String,
        enum:["high","mid","low"],
        default:"mid"
    },
    dueDate:{
        type:Date
    },

    tags:{
        type:String
    }
     

   

} ,{timestamps:true})


module.exports = mongoose.model("Task", taskSehema)