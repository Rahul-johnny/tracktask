import mongoose from "mongoose";

const Registerschema = new mongoose.Schema({
    name: String,
    mobile_number:Number,
    email:String,
    password:String,
    role: {
        type:String,
        default: 'employee'
    },
    otp:String
})
    const Register = mongoose.model('register',Registerschema)
export default Register