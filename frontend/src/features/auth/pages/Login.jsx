import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router'
import { useNavigate } from 'react-router'
import {Navigate} from "react-router"
import useAuth from "../hook/useAuth"
import {useSelector} from "react-redux"

const login = () => {
    const navigate = useNavigate()
    const [email, setemail] = useState('')
    const [password, setpassword] = useState('')
    const {user, loading} = useSelector((state) => state.auth);

    const {handleLogin} = useAuth();

    async function handleSubmit(e) {
        e.preventDefault();

        const payload = {
            email,
            password
        }

        await handleLogin(payload)

        navigate("/")
    }

    if (!loading && user) {
        return <Navigate to="/" replace />
    }

  return (
      <div className='h-screen width-screen flex justify-center items-center bg-linear-to-br from-black to-blue-900 p-5'>
          <form className='flex flex-col gap-7 bg-blue-900 px-15 py-20 rounded-md shadow-xl/20 max-sm:mx-8 max-sm:h-100 ' action="" onSubmit={handleSubmit}>
              <h1 className='text-3xl font-semibold '>Login</h1>
              <input className=
                  'h-10 bg-white w-3xs px-5 py-2 rounded-md border-none outline-none' type="email" name="" placeholder='enter your email' onInput={(e) => {
                      setemail(e.target.value)
                  }} />
              <input className='h-10 bg-white w-3xs px-5 py-2 rounded-md border-none outline-none' type="password" name="" id="" placeholder='enter your password' onInput={(e) => {
                      setpassword(e.target.value)
                  }} />
              <button className='bg-black text-white py-2 rounded-sm active:scale-95 cursor-pointer' type="submit">Login</button>
              <p className='text-center text-gray-300'>Don't have an account? <Link to="/register" className='text-black no-underline hover:underline'>Register</Link></p>
          </form>
    </div>
  )
}

export default login