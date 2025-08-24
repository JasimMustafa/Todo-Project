import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import AddTodo from './components/addtodo/AddTodo.jsx'
import AllTodos from './components/allTodos/AllTodos.jsx'
import DeleteTodo from './components/deletetodo/DeleteTodo.jsx'
import UpdateTodo from './components/updatetodo/UpdateTodo.jsx'

import {store} from './app/store.js'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
const router=createBrowserRouter([
  {
    path:'/',
    element:<App />,
    children:[
      {
        path:"addTodo",
        element:<AddTodo />
      },
      {
        path:'showTodos',
        element:<AllTodos />
      },
      {
        path:'/deleteTodo',
        element:<DeleteTodo />
      },
      {
        path:'/updateTodo',
        element:<UpdateTodo />
      }
    ]

  }
])
createRoot(document.getElementById('root')).render(
  <Provider store={store}>

   <RouterProvider router={router} />
  </Provider>
)
