import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from '../components/Login'
import Admin from '../components/admin'
import User from '../components/user'
export default function Approuter() {
  return (
   <>
   <BrowserRouter>
                <Routes>
                    <Route path='/' element={<Login />} />
                    <Route path='/admin' element={<Admin />}  />
                    <Route path='/user' element={<User />}  />
                </Routes>
            </BrowserRouter>
   </>
  )
}
