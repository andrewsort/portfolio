"use client";

import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  FaGithub,
  FaLinkedin,
  FaCalendarAlt,
  FaEnvelope,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { SiCodeforces } from "react-icons/si";

const iconMap: Record<string, React.ComponentType<{ size?: number }>> = {
  FaGithub,
  FaLinkedin,
  FaXTwitter,
  SiCodeforces,
  FaCalendarAlt,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
};

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-bg-secondary">
      <div className="max-w-4xl mx-auto text-center">
        <SectionHeading
          title="Get in Touch"
          subtitle="Let's build something amazing together"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <a
            href={`mailto:${portfolioData.email}`}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-semibold no-underline transition-all duration-300 hover:scale-105"
            style={{
              background: "linear-gradient(to right, var(--accent-primary), var(--accent-secondary))",
              color: "var(--bg-primary)",
              textDecoration: "none",
            }}
          >
            <FaEnvelope />
            {portfolioData.email}
          </a>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex justify-center gap-4 flex-wrap"
        >
          {portfolioData.social.map((link) => {
            const Icon = iconMap[link.icon];
            return (
              <motion.a
                key={link.platform}
                variants={itemVariants}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass w-14 h-14 rounded-2xl flex items-center justify-center glow-border text-text-secondary hover:text-accent hover:scale-110 transition-all duration-300 group"
                title={link.platform}
              >
                {Icon && <Icon size={22} />}
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
