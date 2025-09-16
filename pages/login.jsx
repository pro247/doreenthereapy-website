// pages/login.jsx
"use client";

import { useState, useEffect } from "react";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/solid";
import { useRouter } from "next/router";
import { useUser } from "../contexts/UserContext";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [greeting, setGreeting] = useState("Welcome");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const userContext = useUser();
  const router = useRouter();

  // Safety: if context is not present, show message
  if (!userContext) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading context... please refresh the page</p>
      </div>
    );
  }

  const { login } = userContext;

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    const success = login(username, password);
    if (success) {
      router.push("/dashboard");
    } else {
      alert("Login failed — try again!");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-4">{greeting}, please log in</h1>
      <form
        onSubmit={handleLogin}
        className="flex flex-col gap-4 w-80 bg-white p-6 rounded-xl shadow-md"
      >
        <input
          type="text"
          placeholder="Username"
          className="border p-2 rounded"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="border p-2 rounded w-full"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-2 top-2 text-gray-500"
            aria-label="Toggle password visibility"
          >
            {showPassword ? (
              <EyeSlashIcon className="h-5 w-5" />
            ) : (
              <EyeIcon className="h-5 w-5" />
            )}
          </button>
        </div>

        <button
          type="submit"
          className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Login
        </button>
      </form>
    </div>
  );
}
