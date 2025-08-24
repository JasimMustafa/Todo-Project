import { useState } from "react";
import "./App.css";
import Sidebar from "./components/sidebar/Sidebar";
import { Outlet } from "react-router-dom";

function App() {
  return (
    <div
      className="w-full h-screen  bg-cover bg-no-repeat"
      style={{
        backgroundImage: `url(https://images.pexels.com/photos/3299/postit-scrabble-to-do.jpg)`,
      }}
    >
      <div className="flex">
        <div>
          
          <Sidebar />

        </div>
        <div className="w-full">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default App;
