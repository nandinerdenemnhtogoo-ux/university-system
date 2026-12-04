"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "../context/UserContext";
import UserInfo from "./UserInfo";

export default function Header() {
  const { user, logout } = useUser();
  const router = useRouter();
  return (
    <header className="app-header">
      <Link href={user ? "/" : "/login"} className="brand">
        <span className="brand-logo">🎓</span>
        <span>Их сургуулийн систем</span>
      </Link>
      <span className="spacer" />
      <Link href="/about-courses" className="top-link">Тухай</Link>
      {user ? (
        <>
          <UserInfo />
          <button className="btn btn-ghost btn-sm" onClick={() => { logout(); router.push("/login"); }}>
            Гарах
          </button>
        </>
      ) : (
        <>
          <Link className="btn btn-ghost btn-sm" href="/login">Нэвтрэх</Link>
          <Link className="btn btn-primary btn-sm" href="/register">Бүртгүүлэх</Link>
        </>
      )}
    </header>
  );
}