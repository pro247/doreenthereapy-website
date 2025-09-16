// app/providers.tsx (client) — actual file content
"use client";

import React from "react";
import { UserProvider } from "../contexts/UserContext";

export default function Providers({ children }: { children: React.ReactNode }) {
  return <UserProvider>{children}</UserProvider>;
}
