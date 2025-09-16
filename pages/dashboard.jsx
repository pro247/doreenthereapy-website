// pages/dashboard.jsx
"use client";

import React from "react";
import { useUser } from "../contexts/UserContext";
import Link from "next/link";

export default function Dashboard() {
  const { user, logout } = useUser() || {};

  if (!user) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="mb-4">You are not logged in.</p>
          <Link href="/login">
            <a className="text-blue-600 underline">Go to login</a>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded shadow text-center">
        <h1 className="text-2xl font-bold">Welcome, {user.username}</h1>
        <p className="mt-2">This is your dashboard.</p>
        <button
          onClick={() => logout()}
          className="mt-6 bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>
    </main>
  );
}
