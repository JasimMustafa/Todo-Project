import React from 'react'
import { useSelector } from 'react-redux'
export default function AllTodos() {
   const todos=useSelector(state=>state.todos.todos)   
  return (
     <div className='flex min-h-screen justify-center items-center  w-full max-w-md  rounded  mx-auto'>
           <div className='w-full bg-white p-2 rounded'>
            <h2 className='text-center bg-gray-100 p-3 rounded font-bold'>All Todos</h2>
           <ul>
             {todos.map((todo)=>(
               <li
               className='mt-4 flex justify-between items-center  mb-4 bg-zinc-800 px-4 py-2 rounded'
               key={todo.id}
               >
                 <div className='text-white'>
                   {todo.text}
                 </div>
               </li>
             ))}
           </ul>
           </div>
       </div>
  )
}
