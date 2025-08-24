import React, { useState } from 'react'
import { useSelector , useDispatch } from 'react-redux'
import { PencilSquareIcon, CheckIcon } from '@heroicons/react/24/solid'
import { updateTodo } from '../../features/todo/todoSlice';

function UpdateTodo() {
    const dispatch=useDispatch();
    const todos=useSelector((state)=>state.todos.todos);
    const [ids,setId]=useState(null);
    const [value,setValue]=useState("");
    const update=(id,text)=>{
        if(value.trim()===''){
            return;
        }
        const todo={
            id,
            text
        }
        dispatch(updateTodo(todo));

    }
    const setStarting=(id,text)=>{
        setId(id),
        setValue(text)
    }
  return (
    <div className='min-h-screen w-full  max-w-md flex justify-center items-center mx-auto px-4'>
        <div className='w-full bg-white p-6 rounded shadow-lg'>
            <h2 className='text-center font-bold text-2xl text-gray-700 mb-6'>Update Todo</h2>
            {todos.length===0?(
                <div className='bg-gray-100 rounded p-6 '> 
                <p className='font-bold'>No Todo to update</p>
                </div>
            ):(
                todos.map((todo,index)=>(
                    <div 
                    key={index}
                    className='flex justify-between items-center bg-gray-100 p-3  mb-3 rounded'>
                        {
                            ids===index?(
                                <input 
                                type="text"
                                value={value}
                                className='w-full mr-3 p-2 focus:outline-none focus:border-blue-600 rounded border border-blue-400'
                                onChange={(e)=>setValue(e.target.value)}
                                />

                            ):(
                                <span className='text-gray-700'>{todo.text}</span>
                            )
                        }
                    {
                        ids===index?(
                            <button
                            className='text-white bg-green-500 hover:bg-green-600 p-2 rounded-md'
                            onClick={()=>(
                                setId(null),
                                update(todo.id,value)
                            )}
                            >
                                <CheckIcon 
                                className='w-5 h-5'
                                />
                            </button>
                        ):(
                            <button
                            onClick={()=>setStarting(index,todo.text)}
                            className='bg-blue-500 hover:bg-blue-600 text-white rounded p-2'
                            >
                                <PencilSquareIcon 
                                className='h-5 w-5'
                                />
                            </button>
                        )
                    }
                    </div>
                )))
            }
        </div>
    </div>
  )
}

export default UpdateTodo
