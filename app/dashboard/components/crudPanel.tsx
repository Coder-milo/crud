"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

interface Item {
  _id: string;
  name: string;
  price: number;
  description?: string;
  createdAt: string;
}


export default function HomePage() {
  const [items, setItems] = useState<Item[]>([]);
  const [form, setForm] = useState({ name: "", description: "", price: "" });
  const [editingId, setEditingId] = useState<string | null>(null);
  const router = useRouter();

  // 🔐 Verificar sesión
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/");
    } else {
      fetchItems();
    }
  }, []);

  // 🔄 Obtener items
  const fetchItems = async () => {
    const res = await fetch("/api/productos");
    const data = await res.json();
    setItems(data);
  };

  // 🟢 Crear o actualizar item
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.price) return;

    const method = editingId ? "PUT" : "POST";
    const url = editingId ? `/api/productos/${editingId}` : "/api/productos";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        price: Number(form.price),
      }),
    });

    setForm({ name: "", description: "", price: "" });
    setEditingId(null);
    fetchItems();
  };

  // 🟡 Editar item
  const handleEdit = (item: Item) => {
    setForm({
      name: item.name,
      description: item.description || "",
      price: item.price?.toString() || "",
    });
    setEditingId(item._id);
  };

  // 🔴 Eliminar item
  const handleDelete = async (id: string) => {
    if (!confirm("¿Seguro que deseas eliminar este item?")) return;
    await fetch(`/api/productos/${id}`, { method: "DELETE" });
    fetchItems();
  };

  // 🚪 Cerrar sesión
  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/");
  };

  return (
    <main>
      <motion.div
        className="absolute w-[400px] h-[400px] bg-green-700/20 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="absolute w-[250px] h-[250px] bg-green-500/30 rounded-full blur-2xl right-10 bottom-10"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 7, repeat: Infinity }}
      />

      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="w-[90%] max-w-3xl bg-gray-900/80 backdrop-blur-lg border border-green-600/40 rounded-2xl p-8 shadow-[0_0_25px_rgba(34,197,94,0.4)] z-10"
      >
        
        <header className="flex justify-between items-center mb-8">
          <h1 className="flex items-center gap-3 text-3xl font-extrabold text-green-400 tracking-wide">
            <motion.img
            src="https://upload.wikimedia.org/wikipedia/commons/3/3d/Ben_10_Omnitrix.png"
            alt="Omnitrix"
            className="w-10 h-10 object-contain"
            animate={{ rotate: [0, 360] }}
            transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
            />
            Ben 10 Dashboard
          </h1>
          <button
            onClick={handleLogout}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 rounded-lg shadow-md transition-transform hover:scale-105"
          >
            Salir
          </button>
        </header>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6"
        >
          <input
            type="text"
            placeholder="Nombre"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
            className="bg-black/60 border border-green-500/40 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <input
            type="number"
            placeholder="Precio"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            required
            className="bg-black/60 border border-green-500/40 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <input
            type="text"
            placeholder="Descripción"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="bg-black/60 border border-green-500/40 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400"
          />

          <motion.button
            type="submit"
            whileTap={{ scale: 0.95 }}
            className={`col-span-1 sm:col-span-3 mt-3 ${
              editingId
                ? "bg-yellow-500 hover:bg-yellow-600"
                : "bg-green-600 hover:bg-green-700"
            } text-white font-semibold py-2 rounded-lg transition-all shadow-[0_0_15px_rgba(34,197,94,0.4)]`}
          >
            {editingId ? "Actualizar Item" : "Agregar Item"}
          </motion.button>
        </motion.form>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="space-y-3 max-h-[300px] overflow-y-auto pr-2"
        >
          {items.length === 0 ? (
            <p className="text-gray-400 text-center italic">
              No hay items todavía.
            </p>
          ) : (
            items.map((item) => (
              <motion.li
                key={item._id}
                whileHover={{ scale: 1.02 }}
                className="flex justify-between items-center bg-black/60 border border-green-500/30 rounded-lg px-4 py-2 hover:border-green-400 transition-all"
              >
                <div>
                  <b className="text-green-400">{item.name}</b> — <span className="text-white">${item.price}</span>

                  <br />
                  <span className="text-gray-400 text-sm">
                    {item.description || "Sin descripción"}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(item)}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-md text-sm transition-all"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(item._id)}
                    className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md text-sm transition-all"
                  >
                    Eliminar
                  </button>
                </div>
              </motion.li>
            ))
          )}
        </motion.ul>
      </motion.div>
    </main>
  );
}

