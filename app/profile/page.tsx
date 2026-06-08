"use client";

import { useEffect, useState } from "react";

type User = {
  name: string;
  email: string;
  role: string;
};

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  // ✅ Fetch Profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("/api/profile");
        const data = await res.json();

        if (data.success) {
          setUser(data.user);
          setName(data.user.name);
          setEmail(data.user.email);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // ✅ Update Profile
  const handleUpdate = async () => {
    if (!name || !email) {
      alert("All fields required");
      return;
    }

    try {
      setUpdating(true);

      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email }),
      });

      const data = await res.json();

      if (data.success) {
        alert("Profile updated ✅");
        setUser(data.user);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Update failed");
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <p className="text-center mt-10 text-lg">Loading profile...</p>
    );
  }

  if (!user) {
    return (
      <p className="text-center mt-10 text-lg">User not found</p>
    );
  }

  return (
    
  <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 py-8 px-4">
    <div className="max-w-4xl mx-auto">

      {/* CARD */}
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

        {/* TOP HEADER */}
        <div className="bg-yellow-500 h-32 sm:h-40 relative">

          {/* AVATAR */}
          <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white shadow-lg flex items-center justify-center text-3xl font-bold text-yellow-600">
              {user.name?.charAt(0)}
            </div>
          </div>
        </div>

        {/* CONTENT */}
        <div className="pt-16 pb-8 px-4 sm:px-8">

          {/* TITLE */}
          <h1 className="text-center text-2xl sm:text-3xl font-bold text-gray-800">
            My Profile 👤
          </h1>

          <p className="text-center text-gray-500 text-sm mt-1">
            Manage your personal information
          </p>

          {/* FORM */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* NAME */}
            <div className="col-span-1">
              <label className="text-sm text-gray-600 font-medium">
                Full Name
              </label>
              <input
                type="text"
                className="mt-1 w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-yellow-500 outline-none transition"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* EMAIL */}
            <div className="col-span-1">
              <label className="text-sm text-gray-600 font-medium">
                Email Address
              </label>
              <input
                type="email"
                className="mt-1 w-full border border-gray-300 p-3 rounded-xl focus:ring-2 focus:ring-yellow-500 outline-none transition"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* ROLE */}
            <div className="col-span-1 md:col-span-2">
              <label className="text-sm text-gray-600 font-medium">
                Account Role
              </label>
              <input
                type="text"
                value={user.role}
                disabled
                className="mt-1 w-full border border-gray-200 p-3 rounded-xl bg-gray-100 text-gray-500"
              />
            </div>

          </div>

          {/* BUTTON */}
          <div className="mt-8 flex justify-center">
            <button
              onClick={handleUpdate}
              disabled={updating}
              className={`px-8 py-3 rounded-xl font-semibold text-white shadow-md transition 
                ${
                  updating
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-yellow-600 hover:bg-yellow-700"
                }`}
            >
              {updating ? "Updating..." : "Update Profile"}
            </button>
          </div>

        </div>
      </div>

    </div>
  </div>
);
  
}