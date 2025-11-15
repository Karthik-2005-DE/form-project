import React, { useState } from "react";
import { Outlet, Link } from "react-router-dom";
import usersData from "../Data/UserData";   // Correct import

function Navbar() {
  const [data, setData] = useState(usersData);

  return (
    <div>
      <div className="flex bg-green-400 items-center justify-between px-6 shadow-2xl py-4">
        <h1 className="text-xl text-white font-bold">Form App</h1>

        <nav>
          <ul className="flex space-x-6 text-white font-semibold">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/About">About</Link></li>
            <li><Link to="/Form">Form</Link></li>
            <li><Link to="/UserList">User List</Link></li>
          </ul>
        </nav>
      </div>

      {/* Pass data to all pages */}
      <Outlet context={{ data, setData }} />
    </div>
  );
}

export default Navbar;
