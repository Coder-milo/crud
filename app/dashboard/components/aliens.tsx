"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function AliensPanel() {
  const [aliens, setAliens] = useState<any[]>([]);

  useEffect(() => {
    const fetchAliens = async () => {
      try {
        const res = await fetch("/api/aliens");
        const data = await res.json();
        console.log("datos recibidos", data)
        setAliens(data);
      } catch (error) {
        console.error("Error al obtener los aliens:", error);
      }
    };
    fetchAliens();
  }, []);

  return (
    <div className="bg-gray-900 p-4 rounded-2xl shadow-lg border border-green-700 overflow-y-auto h-[80vh]">
      <h2 className="text-green-400 text-2xl font-bold mb-4 text-center">
        Aliens de Ben 10
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
        {aliens.slice(0, 12).map((alien) => (
          <motion.div
            key={alien.name}
            className="bg-gray-800 p-3 rounded-xl flex items-center gap-3 border border-green-700 hover:bg-green-900/20 transition-all hover:scale-[1.02]"
            whileHover={{ scale: 1.03 }}
          >
            <img
              src={alien.image}
              alt={alien.name}
              className="w-16 h-16 object-contain rounded-full border-2 border-green-500"
            />
            <div className="flex-1">
              <h3 className="text-white font-semibold">{alien.name}</h3>
              <p className="text-gray-400 text-sm italic">{alien.alias}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
