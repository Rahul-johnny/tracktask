import mongoose from "mongoose";

const Taskschema = new mongoose.Schema({
    task_name: String,
    description:String,
    guidelines:String,
    employee:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "register"
    },
    date:Date
})
    const Task = mongoose.model('task',Taskschema)
export default Task