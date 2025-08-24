import { createSlice,nanoid } from "@reduxjs/toolkit";

export const todoSlice=createSlice({
    name:'todo',
    initialState:{
        todos:[{
            id:1,
            text:"Hellow world"
        }]
    },
    reducers:{
        addTodo:(state,action)=>{
            const todo={
                id:nanoid(),
                text:action.payload
            }
            state.todos.push(todo);
        },
        removeTodo:(state,action)=>{
            state.todos=state.todos.filter((todo)=>(
                todo.id!=action.payload
            ))
        },
        updateTodo:(state,action)=>{
            const updatedTodo=action.payload;
            state.todos=state.todos.map((todo)=>(
                todo?.id===updatedTodo.id?{...todo,...updatedTodo}:todo
            ))
        },
    }
})
export const {addTodo,removeTodo,updateTodo}=todoSlice.actions;

export default todoSlice.reducer;