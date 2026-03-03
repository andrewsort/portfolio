"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import AnimatedText from "@/components/ui/AnimatedText";
import { FaChevronDown } from "react-icons/fa";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
});

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <HeroScene />

      {/* Content overlay */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-accent text-sm md:text-base font-mono tracking-widest uppercase mb-4"
          >
            Hello, I&apos;m
          </motion.p>

          <AnimatedText
            text={portfolioData.name}
            as="h1"
            className="text-5xl md:text-7xl lg:text-8xl font-bold glow-text leading-tight"
            delay={0.4}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.6 }}
            className="mt-6"
          >
            <span className="text-xl md:text-2xl text-text-secondary font-light">
              {portfolioData.title}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.6 }}
            className="mt-6 text-text-secondary max-w-xl mx-auto text-sm md:text-base leading-relaxed"
          >
            {portfolioData.summary.slice(0, 120)}...
          </motion.p>

          {/* Built with Claude Code badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.5 }}
            className="mt-6 flex justify-center"
          >
            <div
              className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl font-mono"
              style={{
                background: "rgba(217, 119, 87, 0.08)",
                border: "1px solid rgba(217, 119, 87, 0.2)",
              }}
            >
              <span className="text-sm text-text-secondary">Built with</span>
              <span
                className="text-lg md:text-xl font-bold tracking-tight"
                style={{ color: "#D97757" }}
              >
                Claude Code
              </span>
              <span className="text-sm text-text-secondary">+</span>
              <span
                className="text-lg md:text-xl font-bold tracking-tight"
                style={{
                  background: "linear-gradient(135deg, #D97757, #C4613C)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Superpowers
              </span>
            </div>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 0.4 }}
            className="mt-2 text-xs font-mono text-text-secondary text-center tracking-wide"
          >
            one prompt &middot; 10 minutes &middot; zero templates
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.0, duration: 0.6 }}
            className="mt-8 flex gap-4 justify-center"
          >
            <button
              onClick={() =>
                document
                  .querySelector("#contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-8 py-3 rounded-full font-semibold text-sm transition-all duration-300 hover:scale-105"
              style={{
                background: "linear-gradient(to right, var(--accent-primary), var(--accent-secondary))",
                color: "var(--bg-primary)",
              }}
            >
              Get in Touch
            </button>
            <button
              onClick={() =>
                document
                  .querySelector("#experience")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-8 py-3 rounded-full text-text-primary text-sm border border-glass-border hover:bg-glass transition-all duration-300 hover:scale-105"
            >
              View Work
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="text-text-secondary cursor-pointer"
          onClick={() =>
            document
              .querySelector("#about")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <FaChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
