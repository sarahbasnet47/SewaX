import { useState } from "react";

function Profile() {
  const [user] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user") || "null");
    } catch {
      return null;
    }
  });

  if (!user) {
    return <p className="p-10">Please login to view your profile.</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow-md">
        <h1 className="mb-6 text-3xl font-bold text-[#245747]">My Profile</h1>

        <div className="space-y-5">
          <div>
            <p className="text-sm text-gray-500">Username</p>
            <p className="font-semibold text-gray-800">
              {user.username || user.name || "Not available"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Email</p>
            <p className="font-semibold text-gray-800">
              {user.email || "Not available"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Role</p>
            <p className="font-semibold capitalize text-gray-800">
              {user.role || "Not available"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
