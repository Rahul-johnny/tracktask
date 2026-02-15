import mongoose from 'mongoose'

const cont = async() => {
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/tracktask")
        console.log("database successfuly connected")
    }
    catch(error){
        console.error(`connection err:${error.message}`)
    }
}
export default cont
   