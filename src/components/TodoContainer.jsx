import React from 'react'
import Todo from './Todo'

function TodoContainer({Todos , delTodo}) {
  return (
    <div className = "flex flex-col justify-center items-center">
        {Todos.map((todo,index)=>{
          return(
            <Todo todo = {todo} index = {index} delTodo = {delTodo}/>
          )
        })}
    </div>
  )
}

export default TodoContainer