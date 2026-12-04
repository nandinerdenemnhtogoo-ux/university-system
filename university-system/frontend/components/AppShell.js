"use client";
import { useUser } from "../context/UserContext";
import Header from "./Header";
import Sidebar from "./Sidebar";

export default function AppShell({ children }) {
  const { user } = useUser();
  return (
    <>
      <Header />
      <div className={user ? "shell" : "shell no-sidebar"}>
        {user && <Sidebar />}
        <main className="content">{children}</main>
      </div>
    </>
  );
}