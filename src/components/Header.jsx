import React from 'react'

function Header({openModal}) {
  return (
    <div className = "flex flex-col gap-y-25 ">
        <div className = "text-center p-6 text-9xl mt-20 m-6">A better online To-do list app for work</div>
        <div className = "flex flex-row justify-center">
            <button onClick = {openModal} className = "bg-white text-black rounded-full p-5 m-3">Get Started</button>
            <button className = "bg-white text-black rounded-full p-5 m-3">Request For demo</button>
        </div>
    </div>
  )
}

export default Header