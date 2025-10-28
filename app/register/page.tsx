"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Ben10Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();
    if (res.ok) {
      setMessage("Registro completado, héroe galáctico!");
      setTimeout(() => {
        window.location.href = "/";
      }, 1500);
    } else {
      setMessage(data.error || "Falla en la activación del Omnitrix.");
    }
  };

  return (
    <div className="relative flex justify-center items-center min-h-screen overflow-hidden bg-black">
      {/* 🔹 Fondo con energía verde */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-[#004d00] to-black opacity-90"></div>

        {/* Aros de energía tipo Omnitrix */}
        <motion.div
          className="absolute top-1/2 left-1/2 w-[700px] h-[700px] rounded-full blur-3xl bg-gradient-to-tr from-green-500 via-emerald-400 to-lime-600 opacity-40 -translate-x-1/2 -translate-y-1/2"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.7, 0.3] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        ></motion.div>

        {/* Partículas luminosas */}
        <motion.div
          className="absolute w-full h-full"
          animate={{ opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 8, repeat: Infinity }}
        >
          <div className="absolute w-2 h-2 bg-lime-400 rounded-full blur-md top-1/4 left-1/3 animate-pulse"></div>
          <div className="absolute w-1.5 h-1.5 bg-emerald-300 rounded-full blur-sm top-2/3 left-2/4 animate-ping"></div>
          <div className="absolute w-2 h-2 bg-green-300 rounded-full blur-md top-3/4 left-1/4 animate-pulse"></div>
        </motion.div>
      </div>

      {/* 🟢 Logo decorativo del Omnitrix */}
      <motion.img
        src="https://upload.wikimedia.org/wikipedia/commons/3/3d/Ben_10_Omnitrix.png"
        alt="Omnitrix Logo"
        className="absolute top-12 w-20 opacity-70 drop-shadow-[0_0_20px_#00ff7f]"
        animate={{ rotate: [0, 360] }}
        transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
      />

      {/* 🧬 Formulario principal */}
      <motion.form
        onSubmit={handleRegister}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10 bg-white/10 backdrop-blur-lg border border-green-500/30 p-8 rounded-2xl shadow-[0_0_25px_rgba(34,197,94,0.4)] w-80 sm:w-96"
      >
        <h2 className="text-3xl font-extrabold text-center mb-6 text-green-400 tracking-widest drop-shadow-[0_0_5px_#22c55e]">
          REGISTER
        </h2>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Your name, Alien"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 border border-green-500/40 rounded-lg bg-black/40 text-green-100 placeholder-green-400 focus:outline-none focus:ring-2 focus:ring-green-400 transition-all"
            required
          />
          <input
            type="email"
            placeholder="Interplanetary mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border border-green-500/40 rounded-lg bg-black/40 text-green-100 placeholder-green-400 focus:outline-none focus:ring-2 focus:ring-green-400 transition-all"
            required
          />
          <input
            type="password"
            placeholder="Activation key"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-green-500/40 rounded-lg bg-black/40 text-green-100 placeholder-green-400 focus:outline-none focus:ring-2 focus:ring-green-400 transition-all"
            required
          />
        </div>

        <motion.button
          whileHover={{
            scale: 1.05,
            boxShadow: "0 0 25px #00ff7f",
          }}
          whileTap={{ scale: 0.95 }}
          className="w-full mt-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold p-3 rounded-lg uppercase tracking-wide shadow-md hover:shadow-green-400/50 transition-all"
        >
          Activar Omnitrix
        </motion.button>

        {message && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-sm mt-3 text-green-400 font-semibold"
          >
            {message}
          </motion.p>
        )}

        <p className="text-center mt-4 text-sm text-green-300">
          Already you have account?{" "}
          <a href="/" className="text-lime-400 font-bold hover:underline">
            Login
          </a>
        </p>
      </motion.form>

      {/* ⚡ Texto final futurista */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 0.6, y: 0 }}
        transition={{ duration: 2 }}
        className="absolute bottom-6 text-center w-full text-green-400 tracking-[0.25em] text-xs font-semibold"
      >
        OMNITRIX SYSTEM © 2025 – PROTECTING THE MULTIVERSE
      </motion.p>
    </div>
  );
}
