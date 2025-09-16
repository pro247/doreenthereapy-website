"use client";

import { UserProvider } from "../contexts/UserContext";

export default function ClientLayout({ children }) {
  return <UserProvider>{children}</UserProvider>;
}
