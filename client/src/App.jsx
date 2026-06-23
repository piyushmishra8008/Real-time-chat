
import { Routes,Route } from 'react-router-dom'
import './App.css'
import Home from './pages/home/Home'
import Login from './pages/authentication/Login'
import Register from './pages/authentication/Register'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import {fetchUsers} from './store/user/userthunk'
import {login} from './store/user/userSlice'
function App() {
 const dispatch=useDispatch()
 useEffect(()=>{
  dispatch(fetchUsers())
  dispatch(login())
 },[])
  return (
    <>
    
  <Routes>
    <Route path='/' element={<Home />} />
    <Route path='/login' element={<Login />} />
    <Route path="/register" element={<Register />}
        />

  </Routes>

    </>
  )
}

export default App
