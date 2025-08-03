import React from 'react'
import Input from './Input'
import {Link} from 'react-router'

function Signin({closeSignin}) {


  return (
    <>
    <div className = "fixed bg-black/50 z-10 min-h-screen w-screen flex justify-center items-center top-0 right-0">
        <div className = "bg-white p-6">
            <div className = "flex flex-col justify-start items-start gap-2 p-2">
                <h2 className = "text-2xl font-bold text-black">Enter your Details!</h2>
                <p className = "text-black text-lg">Enter your Username</p>
                <input type="text" placeholder = "Enter your Name"
                className = "border border-gray-300 rounded-lg p-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 text-black" />
                <p className = "text-black text-lg">Enter your Password</p>
                <input type="password" placeholder="Enter your password" 
                className = "text-black p-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full" />
            </div>
            <div className = "flex flex-row justify-center items-center gap-3 m-2">
                <Link to = "/Input">
                <button className = "bg-blue-500 rounded text-white p-2 active:bg-blue-600" onClick = {closeSignin}>Log In</button>
                </Link>
                <button className = "bg-blue-500 rounded text-white p-2 active:bg-blue-600">Sign Up</button>
            </div>
        </div>
    </div>
    </>
  )
}

export default Signin