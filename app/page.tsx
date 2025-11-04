"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Ben10Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (res.ok) {
      localStorage.setItem("token", data.token);
      window.location.href = "/dashboard";
    } else {
      setMessage(data.error || "Access Denied – DNA not recognized");
    }
  };

  return (
    <div className="relative flex justify-center items-center min-h-screen overflow-hidden bg-black">
      {/* --- FONDO GALÁCTICO BEN 10 --- */}
      <div className="absolute inset-0">
        {/* Neblina verde */}
        <div className="absolute inset-0 bg-gradient-to-b from-black via-green-950 to-black opacity-90"></div>

        {/* Núcleo del Omnitrix */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.2, 0.8, 0.2], rotate: 360 }}
          transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 w-[700px] h-[700px] rounded-full blur-3xl bg-gradient-to-tr from-green-500 via-lime-600 to-emerald-800 -translate-x-1/2 -translate-y-1/2 opacity-40"
        ></motion.div>

        {/* Ondas energéticas */}
        <motion.div
          className="absolute top-1/2 left-1/2 w-[900px] h-[900px] border border-green-500/20 rounded-full"
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.7, 0.3] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          style={{ transform: "translate(-50%, -50%)" }}
        ></motion.div>

        {/* Partículas */}
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-green-400 rounded-full blur-sm"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{ opacity: [0.3, 0.9, 0.3], scale: [0.5, 1.5, 0.5] }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          ></motion.div>
        ))}
      </div>

      {/* --- FORMULARIO --- */}
      <motion.form
        onSubmit={handleLogin}
        initial={{ opacity: 0, scale: 0.8, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-10 bg-black/30 backdrop-blur-xl border border-green-500/30 p-8 rounded-2xl shadow-[0_0_40px_rgba(34,197,94,0.4)] w-80 sm:w-96"
      >
        <motion.h2
          className="text-3xl font-extrabold text-center text-green-400 mb-6 tracking-widest"
          animate={{ textShadow: ["0 0 5px #22c55e", "0 0 20px #22c55e"] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          OMNITRIX LOGIN
        </motion.h2>

        {/* Inputs */}
        <div className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 bg-black/50 border border-green-500/30 text-green-200 placeholder-green-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition-all"
            required
          />
          <input
            type="password"
            placeholder="Access Code"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 bg-black/50 border border-green-500/30 text-green-200 placeholder-green-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition-all"
            required
          />
        </div>

        {/* Botón de acceso */}
        <motion.button
          whileHover={{
            scale: 1.1,
            boxShadow: "0 0 25px rgba(34,197,94,0.8)",
          }}
          whileTap={{ scale: 0.95 }}
          className="w-full mt-6 bg-gradient-to-r from-green-600 to-lime-500 text-black font-bold p-3 rounded-lg uppercase tracking-wide shadow-lg hover:shadow-green-500/50 transition-all"
        >
          Activate Omnitrix
        </motion.button>

        {/* Mensaje de error */}
        {message && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-red-400 text-center text-sm mt-3"
          >
            {message}
          </motion.p>
        )}

        {/* Enlace de registro */}
        <div className="text-center mt-4">
          <a
            href="/register"
            className="text-sm text-green-300 hover:text-green-400 transition"
          >
            Create New Profile
          </a>
        </div>
      </motion.form>

      {/* --- DETALLES FUTURISTAS --- */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 0.4, y: 0 }}
        transition={{ duration: 2 }}
        className="absolute bottom-6 text-center w-full text-green-500/60 tracking-[0.25em] text-xs"
      >
        OMNITRIX SYSTEM © 2025 – PROTECTING THE MULTIVERSE
      </motion.p>

      {/* Anillo giratorio detrás */}
      <motion.div
        className="absolute top-1/2 left-1/2 border-4 border-green-600/40 rounded-full w-[400px] h-[400px]"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{ transform: "translate(-50%, -50%)" }}
      ></motion.div>
    </div>
  );
}
