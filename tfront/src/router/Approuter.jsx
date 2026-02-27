import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from '../components/Login'
import Admin from '../components/Admin'
import User from '../components/user'
import ProtectedRoute from '../ProtectedRoute'

export default function Approuter() {
  return (
   <>
   <BrowserRouter>
                <Routes>
                    <Route path='/' element={<Login />} />
                    <Route path='/admin' element={ <ProtectedRoute Roles={['admin']}> <Admin /> </ProtectedRoute>}  />
                    <Route path='/user' element={<ProtectedRoute Roles={['admin','employee']}><User /></ProtectedRoute>}  />
                </Routes>
            </BrowserRouter>
   </>
  )
}
