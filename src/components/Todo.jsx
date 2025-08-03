import React from 'react'
import { useState } from 'react'

function Todo({todo,index,delTodo}) {

    const[del,setDel] = useState(false)


  return (
    <div className = "bg-white text-black p-5 h-25  text-2xl w-150 flex flex-row justify-between items-center border rounded-lg m-3 gap-4">
        <p>{todo}</p>
        <div>
            <input type="checkbox"/>
            <button onClick = {()=>delTodo(index)} className = "bg-red-700 text-black p-2 border rounded-lg ml-5">Delete</button>
        </div>
    </div>
  )
}

export default Todo