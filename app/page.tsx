"use client";
import { useEffect, useState } from "react";

interface Item {
  _id: string;
  name: string;
  description?: string;
  createdAt: string;
}

export default function HomePage() {
  const [items, setItems] = useState<Item[]>([]);
  const [form, setForm] = useState({ name: "", description: "" });

  // Obtener todos los items
  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    const res = await fetch("/api/items");
    const data = await res.json();
    setItems(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setForm({ name: "", description: "" });
    fetchItems();
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/items/${id}`, { method: "DELETE" });
    fetchItems();
  };

  return (
    <main style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h1>CRUD </h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Nombre"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Descripción"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <button type="submit">Agregar</button>
      </form>

      <ul>
        {items.map((item) => (
          <li key={item._id}>
            <b>{item.name}</b> — {item.description || "Sin descripción"}
            <button onClick={() => handleDelete(item._id)}></button>
          </li>
        ))}
      </ul>
    </main>
  );
}
