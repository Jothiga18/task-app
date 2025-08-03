import React from 'react'
import TodoContainer from './TodoContainer'
import { useState } from 'react'


function Input() {

const [input,setInput]  = useState('')

const [Todos,setTodos] = useState([])


function writeTodo(e){
    setInput(e.target.value)
}
function getTodos(){
    if(input!=''){
        setTodos((prevTodos)=>[...prevTodos,input])
        setInput('')
    }
}

function delTodo(todoindex){
  setTodos((prevTodos)=>prevTodos.filter((_,index)=> index!=todoindex));
}

  return (
    <div className = "flex flex-col justify-center items-center gap-5">
        <h1 className = "text-white text-6xl font-bold text-center p-3 m-2">To Do List</h1>
        <input type="text" className = "rounded p-3 w-120 text-black bg-white text-2xl" value = {input} onChange = {writeTodo} placeholder='Enter you To-Do'/>
        <button className = "bg-red-700 rounded-full text-black p-5 w-20 text-2xl m-5" onClick = {getTodos}>+</button>
        <TodoContainer  Todos = {Todos}  delTodo = {delTodo}/>
    </div>
  )
}

export default Input