import mongoose from "mongoose";


const todoSchema = new mongoose.Schema({
    title:{
        type:String,
        require:true
    },
    description:{
        type:String,
        require:true
    },
    userId:{
         type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    }
})
export default mongoose.model("todo",todoSchema)








