import React, { useState } from 'react'
import { FaUserCircle, FaEye, FaEyeSlash } from "react-icons/fa"
import { Link } from 'react-router-dom'

const Register = () => {

  const [showPassword, setShowPassword] = useState(false)
  const [userdata,setuserdata]=useState({
    email:"",
    username:"",
    password:""

  })
  const handleregisterchange=(e)=>{
    setuserdata({
      ...userdata,
      [e.target.name]:e.target.value
    })
  }
console.log(userdata)
  return (
    <div className="min-h-screen flex justify-center items-center">

      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-[28rem] border p-6">

        <div className="flex flex-col gap-4">

          <div className="flex justify-between items-center">

            <legend className="fieldset-legend text-3xl">
              Register User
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
            name="email"
            onChange={handleregisterchange}
          />

          <label className="label">
            Username
          </label>

          <input
            type="text"
            className="input w-full rounded-lg"
            placeholder="Username"
            name='username'
            onChange={handleregisterchange}
          />

          <label className="label">
            Password
          </label>

          <div className="relative">

            <input
              type={showPassword ? "text" : "password"}
              className="input w-full rounded-lg"
              placeholder="Password"
              name="password"
              onChange={handleregisterchange}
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
            Register
          </button>

          <p className="text-center">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-500">
              Login
            </Link>
          </p>

        </div>

      </fieldset>

    </div>
  )
}

export default Register