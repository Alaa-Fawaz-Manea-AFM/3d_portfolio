"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const NotFound = () => {
  return (
    <section
      aria-labelledby="not-found-title"
      className="min-h-[80vh] w-full flex flex-col items-center justify-center relative overflow-hidden px-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-neon-purple/10 blur-[120px] rounded-full -z-10"
      />

      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: -36 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="select-none leading-none"
      >
        <span className="block text-[120px] sm:text-[180px] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20">
          404
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.55, ease: "easeOut" }}
        className="text-center mt-4 max-w-md"
      >
        <h1
          id="not-found-title"
          className="text-xl sm:text-2xl font-bold text-white mb-2"
        >
          Page Not Found
        </h1>
        <p className="text-secondary text-sm sm:text-base leading-relaxed mb-8">
          The page you are looking for may have been moved, renamed, or is no
          longer available.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.45, duration: 0.45, ease: "easeOut" }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        <Link
          href="/"
          className="group relative inline-flex items-center justify-center p-[1.5px] rounded-xl bg-gradient-to-br from-purple-600 to-pink-500 text-sm font-bold text-white shadow-[0_0_15px_rgba(145,94,255,0.3)] hover:shadow-[0_0_25px_rgba(145,94,255,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 transition-all duration-300"
        >
          <span className="px-6 py-3 rounded-[10.5px] bg-primary group-hover:bg-transparent transition-colors duration-200 font-mono tracking-wider">
            &lt; Return Home /&gt;
          </span>
        </Link>
      </motion.div>
    </section>
  );
};

export default NotFound;
