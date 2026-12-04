"use client";
import { useUser } from "../context/UserContext";
import { ROLE_MN } from "../lib/labels";

export default function UserInfo() {
  const { user } = useUser();
  if (!user) return <span className="muted small">Нэвтрээгүй байна</span>;
  return (
    <div className="user-chip">
      <div className="avatar">{user.username[0].toUpperCase()}</div>
      <div className="user-meta">
        <b>{user.username}</b>
        <span className={`badge badge-${user.role}`}>{ROLE_MN[user.role] || user.role}</span>
      </div>
    </div>
  );
}