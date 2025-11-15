
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import users from "../Data/UserData";

export default function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = users.find(u => String(u.id) === String(id));

  if (!user) {
    return (
      <div>
        <h2 className="text-xl font-semibold mb-4">User not found</h2>
        <button onClick={() => navigate("/UserList")} className="px-3 py-2 bg-gray-700 text-white rounded">Back to Users</button>
      </div>
    );
  }

  return (
    <div className="max-w-xl">
      <h2 className="text-2xl font-bold mb-3">{user.name}</h2>
      <p className="mb-2"><strong>Email:</strong> {user.email}</p>
      <p className="mb-2"><strong>Phone:</strong> {user.phone}</p>
      <p className="mb-4"><strong>About:</strong> {user.bio}</p>

      <div className="flex gap-2">
        <button onClick={() => navigate("/UserList")} className="px-3 py-2 bg-gray-800 text-white rounded">Go Back</button>
      </div>
    </div>
  );
}
