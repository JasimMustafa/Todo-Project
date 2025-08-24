import React, { useState } from "react";
import { nanoid } from "@reduxjs/toolkit";
import { NavLink} from 'react-router-dom'
import "./sidebar.css";

const SideMenus = [
  {
    id: nanoid(),
    name: "Add Todo",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="size-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
        />
      </svg>
    ),
    to:'/addTodo'
  },
  {
    id: nanoid(),
    name: "Update Todo",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="size-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 0 0-3.7-3.7 48.678 48.678 0 0 0-7.324 0 4.006 4.006 0 0 0-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 0 0 3.7 3.7 48.656 48.656 0 0 0 7.324 0 4.006 4.006 0 0 0 3.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3-3 3"
        />
      </svg>
    ),
    to:'/updateTodo'
  },
  {
    id: nanoid(),
    name: "Delete Todo",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="size-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
        />
      </svg>
    ),
    to:'/deleteTodo'
  },
  {
    id: nanoid(),
    name: "Show Todo",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="size-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 0 1 0 3.75H5.625a1.875 1.875 0 0 1 0-3.75Z"
        />
      </svg>
    ),
    to:'/showTodos'
  },
];

export default function Sidebar() {
  const [Open, setOpen] = useState("true");
  const [Active, setActive] = useState(0);
  return (
    <aside
      className={`flex flex-col rounded-tr-lg rounded-br-lg bg-white min-h-screen shadow-lg p-3 transition-all duration-300
        ${Open ? "w-48" : "w-16"}`}
    >
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={() => setOpen(!Open)}
          className="hover:bg-gray-100 p-1.5 rounded-lg"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="h-6 w-6 text-gray-700"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </button>
        {Open && (
          <h1 className="font-bold text-lg whitespace-nowrap">
            <span className="text-black">Personal </span>
            <span className="text-gray-500">Todo</span>
          </h1>
        )}
      </div>
      <nav className="space-y-3 flex-1">
        {SideMenus.map((menu) => (
          <NavLink
          to={menu.to}
            key={menu.id}
            onClick={() => setActive(menu.id)}
            className={`flex items-center space-x-3 w-full rounded-lg transitions text-sm h-10
            ${
              Active == menu.id
                ? "bg-yellow-400 text-black font-medium shadow-md"
                : "hover:bg-gray-100 text-gray-700"
            }`}
          >
            <span
              className={`w-4 h-4 ${
                Active == menu.id ? "text-black" : "text-gray-500"
              }`}
            >
              {menu.icon}
            </span>
            {Open && <span className="ml-2">{menu.name}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
