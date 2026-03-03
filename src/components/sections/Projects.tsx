"use client";

import { useState, MouseEvent } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import SectionHeading from "@/components/ui/SectionHeading";

interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  topics: string[];
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function ProjectCard({ repo }: { repo: GitHubRepo }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 15;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -15;
    setTilt({ x: y, y: x });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <motion.div
      variants={cardVariants}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.15s ease-out",
      }}
      className="glass rounded-2xl p-6 glow-border hover:bg-bg-card-hover group"
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-semibold text-text-primary group-hover:text-accent transition-colors">
          {repo.name.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
        </h3>
        <div className="flex gap-2">
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-secondary hover:text-accent transition-colors"
          >
            <FaGithub size={18} />
          </a>
          {repo.homepage && (
            <a
              href={repo.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-secondary hover:text-accent transition-colors"
            >
              <FaExternalLinkAlt size={16} />
            </a>
          )}
        </div>
      </div>

      <p className="text-text-secondary text-sm mb-4 line-clamp-2">
        {repo.description || "No description available"}
      </p>

      <div className="flex flex-wrap gap-2 mt-auto">
        {repo.language && (
          <span className="px-2 py-1 text-xs rounded-full bg-accent/10 text-accent border border-accent/20">
            {repo.language}
          </span>
        )}
        {repo.topics?.slice(0, 3).map((topic) => (
          <span
            key={topic}
            className="px-2 py-1 text-xs rounded-full bg-bg-card text-text-secondary border border-border"
          >
            {topic}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  const fetchRepos = async () => {
    if (loaded) return;
    try {
      const res = await fetch(
        "https://api.github.com/users/andrewsort/repos?sort=updated&per_page=6"
      );
      if (!res.ok) throw new Error("Failed to fetch");
      const data: GitHubRepo[] = await res.json();
      setRepos(data.filter((r) => !r.name.includes(".github")));
      setLoaded(true);
    } catch {
      setError(true);
      setLoaded(true);
    }
  };

  return (
    <section id="projects" className="py-24 px-6 bg-bg-secondary overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="Projects"
          subtitle="Recent work from GitHub"
        />

        <motion.div
          onViewportEnter={fetchRepos}
          viewport={{ once: true, margin: "-200px" }}
        >
          {!loaded ? (
            <div className="text-center text-text-secondary py-12">
              <div className="inline-block w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
              <p className="mt-3">Loading projects...</p>
            </div>
          ) : error ? (
            <div className="text-center text-text-secondary py-12">
              <p>Unable to load projects. Visit my{" "}
                <a
                  href="https://github.com/andrewsort"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  GitHub
                </a>{" "}
                directly.
              </p>
            </div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {repos.map((repo) => (
                <ProjectCard key={repo.name} repo={repo} />
              ))}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
