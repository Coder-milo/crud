"use client";
import CrudPanel from "./components/crudPanel";
import AliensPanel from "./components/aliens";
import { motion } from "framer-motion";


export default function DashboardPage() {
 


return (
    <main className="">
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6 bg-gray-950 min-h-screen">
          {/* Panel izquierdo - CRUD */}
          <section className="lg:col-span-2">
            <CrudPanel />
          </section>

          {/* Panel derecho - Aliens */}
          <aside>
            <AliensPanel />
          </aside>
        </div>
  
</main>
  );
}
