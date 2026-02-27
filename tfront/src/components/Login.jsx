import React, { useState } from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'

export default function Login() {

  const [visible, setVisible] = useState('Register');
  const [logindata, setLogindata] = useState({});
  const [registerdata, setRegisterdata] = useState({});
  const [otp, setOtp] = useState({});
  const navigate = useNavigate();


  const loginchange = (e) => {
    setLogindata ({...logindata, [e.target.name]:e.target.value})
  }
  
  const registerchange = (e) => {
    setRegisterdata ({...registerdata, [e.target.name]:e.target.value})
  }

  const otpchange = (e) => {
    setOtp({email: logindata.email, [e.target.name]: e.target.value});
  }

  const registersubmit = async (e) =>{
  e.preventDefault();
  const registerRes = await axios.post("http://localhost:5000/api/register",registerdata);
  setRegisterdata({});
  }
  
  const loginsubmit = async (e) => {
    e.preventDefault();
    const loginRes = await axios.post("http://localhost:5000/api/login",logindata);
    if (loginRes.data.message == "OTP sent to email!") {
        setVisible('OTP')
        } else {
            alert("Wrong credentials");
        }
  }

  const otpsubmit = async (e) => {
    e.preventDefault();
    const otpRes = await axios.post("http://localhost:5000/api/verifyotp",otp);
    if (otpRes.data.token) {
            localStorage.setItem('userDetails',otpRes.data.token);
            console.log("Stored value:", localStorage.getItem('userDetails'));
            let data = otpRes.data.token.split('.')
            let userr = JSON.parse(window.atob(data[1]))
            if (userr.role === 'admin') {
                navigate('/admin')
            } else {
                navigate('/user')
            }
        } else {
            alert("OTP Mismatched !!");
        }
  }
  return (
    <div className="relative bg-no-repeat w-full h-screen bg-[url('/image/login-page.avif')] bg-cover bg-center flex justify-center items-center ">
      <div className="bg-black/30 absolute inset-0 "></div>

      <div className=" max-w-220 mx-auto">
        <div className="relative z-10 flex  ">
          <button className={`text-[20px] w-full   rounded-tl-lg p-3 cursor-pointer ${visible === 'Register' ? 'bg-[#30649d] text-white' : 'bg-white/50 text-[#30649d]'}`} onClick={() => setVisible('Register')}>Register</button>
          <button className={`text-[20px] w-full   rounded-tr-lg  p-3 cursor-pointer ${visible === 'Login' ? 'bg-[#30649d] text-white' : 'bg-white/50 text-[#30649d]'}`} onClick={() => setVisible('Login')}>Login</button>
        </div>
        {
          (visible === 'Login' || visible === 'OTP' )&& (
            <div className="h-fit shadow-2xl rounded-bl-2xl rounded-br-2xl p-10 bg-white/50 backdrop-blur-[1px] ">

              <form onSubmit={loginsubmit} className="flex flex-col space-y-5" >
                <input type="email" placeholder='E-mail' name='email'value={logindata.email ?? ""} onChange={loginchange} className="w-[300px] placeholder-[#074f9c] p-3 text-black  border-white border-b-2 focus:outline-none " required />
                <input type="password" placeholder='Password' name='password' value={logindata.password ?? ""} onChange={loginchange} minLength={8} className=" placeholder-[#074f9c] p-3  text-black  border-white  border-b-2 focus:outline-none" required />
                <div className="flex justify-center items-center">
                  <button type="submit" className=" mt-5 bg-[#074f9c] text-[18px] text-white px-7 py-2 rounded-lg active:bg-[#30649d] cursor-pointer "> Login </button>
                </div>
              </form>


              {visible === 'OTP' && 
                        <div className="pt-5">
                            <form onSubmit={otpsubmit}  className="space-y-5">
                                <input type="text" placeholder='Enter otp' name='otp' value={otp.otp ?? ""} onChange={otpchange} className="w-75 placeholder-[#074f9c] p-3  text-black  border-white  border-b-2 focus:outline-none"required />
                                <div className="flex justify-center items-center">
                                    <button type="submit" className=" mt-5 bg-[#074f9c] text-[18px] text-white px-7 py-2 rounded-lg active:bg-[#30649d] cursor-pointer "> Submit OTP </button>
                                </div>
                            </form>
                        </div>
              }

            </div>
          )}
        {
          visible === 'Register' && (
            <div className="h-fit shadow-2xl rounded-bl-2xl rounded-br-2xl p-10 bg-white/50 backdrop-blur-[1px] ">

              <form onSubmit={registersubmit} className="flex flex-col space-y-5" >
                <input type="text" placeholder='Name' name='name'value={registerdata.name ?? ""} onChange={registerchange} className="w-[300px] placeholder-[#074f9c] p-3 text-black  border-white border-b-2 focus:outline-none " required />
                <input type="tel" placeholder='Mobile Number' name='mobile_number'value={registerdata.mobile_number ?? ""} onChange={registerchange}  className="w-[300px] placeholder-[#074f9c] p-3 text-black  border-white border-b-2 focus:outline-none " required />
                <input type="email" placeholder='E-mail' name='email'value={registerdata.email ?? ""} onChange={registerchange} className="w-[300px] placeholder-[#074f9c] p-3 text-black  border-white border-b-2 focus:outline-none " required />
                <input type="password" placeholder='Password' name='password'value={registerdata.password ?? ""} onChange={registerchange} minLength={8} className=" placeholder-[#074f9c] p-3  text-black  border-white  border-b-2 focus:outline-none" required />
                <div className="flex justify-center items-center">
                  <button type="submit" className=" mt-5 bg-[#074f9c] text-[18px] text-white px-7 py-2 rounded-lg active:bg-[#30649d] cursor-pointer "> Register </button>
                </div>
              </form>

            </div>
          )}

      </div>

    </div>
  )
}
