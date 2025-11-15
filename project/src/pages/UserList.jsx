
import React from "react";
import { Link } from "react-router-dom";
import users from "../Data/UserData";

export default function UserList() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Users</h2>
      <ul className="space-y-3">
        {users.map(u => (
          <li key={u.id} className="p-3 bg-white rounded shadow flex justify-between items-center">
            <div>
              <div className="font-semibold">{u.name}</div>
              <div className="text-sm text-gray-600">{u.email}</div>
            </div>
            <Link to={`/UserList/${u.id}`} className="px-3 py-1 rounded bg-blue-500 text-white">View</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
