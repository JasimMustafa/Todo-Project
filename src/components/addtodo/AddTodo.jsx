import React, { useState } from 'react'
import {addTodo} from '../../features/todo/todoSlice'
import {useDispatch} from 'react-redux'

function AddTodo() {
    const [input,setInput]=useState('');
    const dispatch=useDispatch();
    const handleSubmit=(e)=>{
        e.preventDefault();
        dispatch(addTodo(input));
        setInput("");
    }
  return (
    <div
    className='flex justify-center items-center min-h-screen'
    >
        <form
        className='bg-white rounded shadow-md w-full max-w-md px-8 pt-6 pb-8'
        onSubmit={handleSubmit}
        >
            <h2 className='text-center font-medium mb-4 '>Add Your Personal Todo</h2>

            <input 
            type="text"
            value={input}
            onChange={(e)=>setInput(e.target.value)}
            placeholder='Enter a Todo'
            className=' w-full border border-gray-300 py-2 px-3 mb-4 focus:outline-none focus:border-blue-500 rounded'
            />
            

            <button
            type='submit'
            className='w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded'
            >
                Submit
            </button>
        </form>
    </div>
  )
}

export default AddTodo
