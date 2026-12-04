"use client";
import { useState } from "react";

export default function Welcome() {
  const [name, setName] = useState("");
  return (
    <section className="card">
      <h2>👋 Welcome (Client Component)</h2>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Нэрээ оруулна уу" />
      <p>Сайн байна уу, <b>{name}</b></p>
    </section>
  );
}