import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed w-full top-0 z-50 px-6 lg:px-16 py-4 
      bg-[rgba(255,255,255,0.05)] backdrop-blur-md border border-[rgba(255,255,255,0.1)] rounded-xl">
      
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="text-3xl font-extrabold tracking-tight">
          <span className="px-1 py-1 rounded-lg text-white">Brand</span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 text-gray-300">
          <a className="hover:text-white transition cursor-pointer">Home</a>
          <a className="hover:text-white transition cursor-pointer">Features</a>
          <a className="hover:text-white transition cursor-pointer">Pricing</a>
          <a className="hover:text-white transition cursor-pointer">Contact</a>
          <button className="ml-4 px-4 py-2 rounded-lg bg-primary text-black font-semibold hover:scale-105 transition cursor-pointer">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <div
          className="md:hidden text-gray-300 text-3xl cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? "✕" : "☰"}
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="md:hidden flex flex-col gap-4 px-6 pb-6 text-gray-300 bg-[rgba(0,0,0,0.6)] backdrop-blur-md rounded-b-xl mt-3"
          >
            <a className="hover:text-white transition cursor-pointer">Home</a>
            <a className="hover:text-white transition cursor-pointer">Features</a>
            <a className="hover:text-white transition cursor-pointer">Pricing</a>
            <a className="hover:text-white transition cursor-pointer">Contact</a>
            <button className="px-4 py-2 rounded-lg bg-primary text-black font-semibold hover:scale-105 transition cursor-pointer">
              Get Started
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-animated overflow-hidden pt-20">
      <div className="absolute inset-0 -z-10 opacity-50"></div>

      {/* subtle floating dots */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <svg className="w-full h-full" preserveAspectRatio="none">
          <defs>
            <radialGradient id="g" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00ADB5" stopOpacity="0.08" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#g)" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-6 lg:px-0 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold hero-title glow leading-tight">
              Build beautiful interfaces
              <br />
              <span className="text-primary">Fast. Accessible. Elegant.</span>
            </h1>

            <p className="text-gray-300 max-w-xl">
              A modern starter landing page built with React, Tailwind CSS and Framer Motion. Minimal, dark and focused on conversions.
            </p>

            <div className="flex gap-4">
              <motion.button whileHover={{ scale: 1.04 }} className="px-6 py-3 rounded-xl bg-primary text-black font-semibold">
                Get Started
              </motion.button>
              <motion.a whileHover={{ scale: 1.03 }} className="px-6 py-3 rounded-xl border border-[rgba(255,255,255,0.06)] text-gray-200 flex items-center transition cursor-pointer">
                Learn More
              </motion.a>
            </div>

            <div className="mt-6 flex gap-4">
              <div className="glass-card flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[rgba(0,173,181,0.12)] flex items-center justify-center">🚀</div>
                <div>
                  <div className="text-sm text-gray-300">Performance</div>
                  <div className="text-sm text-gray-200 font-semibold">Blazing fast</div>
                </div>
              </div>

              <div className="glass-card flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[rgba(255,255,255,0.03)] flex items-center justify-center">✨</div>
                <div>
                  <div className="text-sm text-gray-300">Design</div>
                  <div className="text-sm text-gray-200 font-semibold">Dark & elegant</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="w-full"
          >
            <div className="glass-card">
              <div className="w-full h-64 md:h-80 rounded-xl bg-gradient-to-br from-[rgba(0,173,181,0.06)] to-[rgba(255,0,170,0.03)] flex items-center justify-center">
                <div className="text-center">
                  <div className="text-sm text-gray-300">Preview</div>
                  <div className="text-2xl font-bold text-white">Product screenshot</div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-4">
                <div className="p-3 rounded-lg bg-[rgba(255,255,255,0.02)]">Feature 1</div>
                <div className="p-3 rounded-lg bg-[rgba(255,255,255,0.02)]">Feature 2</div>
                <div className="p-3 rounded-lg bg-[rgba(255,255,255,0.02)]">Feature 3</div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Features Section */}
        <section className="mt-20">
          <h2 className="text-3xl font-bold">Why choose us</h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div whileHover={{ y: -6 }} className="glass-card">
              <div className="text-xl font-semibold">Fast</div>
              <p className="text-gray-300 mt-2 text-sm">Optimized for speed and performance.</p>
            </motion.div>
            <motion.div whileHover={{ y: -6 }} className="glass-card">
              <div className="text-xl font-semibold">Responsive</div>
              <p className="text-gray-300 mt-2 text-sm">Looks great on any device.</p>
            </motion.div>
            <motion.div whileHover={{ y: -6 }} className="glass-card">
              <div className="text-xl font-semibold">Accessible</div>
              <p className="text-gray-300 mt-2 text-sm">Built with accessibility in mind.</p>
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-20 py-12 px-6 rounded-2xl bg-[linear-gradient(90deg,rgba(0,173,181,0.03),transparent)]">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="text-xl font-bold">Ready to ship your next project?</div>
              <div className="text-gray-300">Get started with the components and styles you need.</div>
            </div>
            <div>
              <button className="px-6 py-3 rounded-xl bg-primary text-black font-semibold">Start Free</button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-20 pb-20 text-gray-400">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div>© {new Date().getFullYear()} Brand. All rights reserved.</div>
            <div className="mt-4 md:mt-0">Made with ❤</div>
          </div>
        </footer>

      </div>
    </section>
  )
}

export default function App() {
  return (
    <div>
      <Nav />
      <Hero />
    </div>
  )
}
