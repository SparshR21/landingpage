import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen flex flex-col justify-center items-center bg-gradient-to-b from-black via-gray-900 to-black text-white overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#00ADB5_0%,transparent_70%)] opacity-20"></div>

      {/* Animated Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl md:text-7xl font-extrabold text-center tracking-wide"
      >
        Welcome to <span className="text-primary">Your Brand</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1 }}
        className="mt-4 text-lg md:text-xl text-gray-300 text-center max-w-xl"
      >
        Build your future with next-gen solutions powered by innovation.
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="mt-8 flex gap-5"
      >
        <button className="px-6 py-3 rounded-xl bg-primary text-black font-bold shadow-lg hover:scale-105 transition-transform duration-300">
          Get Started
        </button>
        <button className="px-6 py-3 rounded-xl border border-gray-600 text-white hover:bg-gray-800 transition duration-300">
          Learn More
        </button>
      </motion.div>
    </section>
  );
}
