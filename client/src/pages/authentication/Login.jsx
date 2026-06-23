import React, { useState } from 'react'
import { FaUserCircle, FaEye, FaEyeSlash } from "react-icons/fa"
import { Link } from 'react-router-dom'

const Login = () => {

  const [showPassword, setShowPassword] = useState(false)
  const [loginData,setloginData]=useState({
    email:"",
    password:""
  })
const hadleinputchange=(e)=>{
  setloginData({
    ...loginData,
    [e.target.name]:e.target.value
  })
}
console.log(loginData)
  return (
    <div className="min-h-screen flex justify-center items-center">

      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-[28rem] border p-6">

        <div className="flex flex-col gap-4">

          <div className="flex justify-between items-center">

            <legend className="fieldset-legend text-3xl">
              Login
            </legend>

            <FaUserCircle size={40} />

          </div>

          <label className="label">
            Email
          </label>

          <input
            type="email"
            className="input w-full rounded-lg"
            placeholder="Email"
            onChange={hadleinputchange}
            name="email"
          />

         

          <label className="label">
            Password
          </label>

          <div className="relative">

            <input
              type={showPassword ? "text" : "password"}
              className="input w-full rounded-lg"
              placeholder="Password"
              onChange={hadleinputchange}
              name="password"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>

          </div>

          <button className="btn btn-neutral mt-4 w-full">
            Login
          </button>

          <p className="text-center">
           Didn't have an account?{" "}
            <Link to="/Register" className="text-blue-500">
              Register
            </Link>
          </p>

        </div>

      </fieldset>

    </div>
  )
}

export default Login