import React from 'react'

function Button() {
  return (
    <div className = "flex flex-row justify-center">
        <div className = "flex flex-row m-8 justify-center bg-white text-black rounded-full w-3xs h-auto p-5 gap-3">
        <button className = "active:bg-rose-700 rounded-full p-2">Add items</button>
        <button className = "active:bg-rose-700 rounded-full p-2">Display Items</button>
        </div>
    </div>
  )
}

export default Button