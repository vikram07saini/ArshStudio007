"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      setError("Please enter both username and password");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin-login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ username, password }),
      });

      if (res.ok) {
        setTimeout(() => {
          router.replace("/admin/upload");
        }, 100);
      } else {
        const data = await res.json();
        setError(data.message || "Invalid credentials");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="bg-gradient-to-r from-gray-900 to-black p-8 text-center">
          <h1 className="text-3xl font-bold text-white">Admin Portal</h1>
          <p className="text-gray-300 text-sm mt-2">
            Secure access for administrators
          </p>
        </div>
        <div className="p-8">
          <form onSubmit={handleLogin} className="space-y-5">

            <div>
              <label className="text-gray-700 font-medium text-sm">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setError("");
                }}
                className="w-full mt-1 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-black outline-none"
                placeholder="Enter username"
                autoComplete="username"
              />
            </div>
            <div>
              <label className="text-gray-700 font-medium text-sm">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                className="w-full mt-1 px-4 py-3 border rounded-xl focus:ring-2 focus:ring-black outline-none"
                placeholder="Enter password"
                autoComplete="current-password"
              />
            </div>
            {error && (
              <div className="bg-red-100 border-l-4 border-red-500 p-3 rounded">
                <p className="text-red-700 text-sm font-semibold">
                  {error}
                </p>
              </div>
            )}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 rounded-xl bg-black text-white font-semibold hover:bg-gray-900 transition disabled:opacity-50"
            >
              {isLoading ? "Logging in..." : "Login"}
            </button>

          </form>
          <p className="text-xs text-gray-500 mt-6 text-center">
            Authorized personnel only. All access is monitored.
          </p>
        </div>
      </div>
    </div>
  );
}
