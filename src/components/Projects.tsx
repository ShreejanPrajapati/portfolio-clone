import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Code2,
  Globe,
  Calendar,
  ExternalLink,
  Github,
  Star,
  GitFork,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics?: string[];
}

const featuredProjects = [
  {
    id: 1,
    title: "E-Commerce Theme",
    category: "WordPress",
    description:
      "Custom WooCommerce theme with optimized performance and mobile-first design.",
    tags: ["WordPress", "PHP", "WooCommerce", "Tailwind"],
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    icon: Globe,
    github: "https://github.com/newapasa",
  },
  {
    id: 2,
    title: "Portfolio Dashboard",
    category: "React",
    description:
      "Interactive React dashboard with data visualization and real-time updates.",
    tags: ["React", "TypeScript", "Recharts", "Tailwind"],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
    icon: Code2,
    github: "https://github.com/newapasa",
  },
  {
    id: 3,
    title: "Business Landing Page",
    category: "WordPress",
    description:
      "High-converting landing page with custom Gutenberg blocks and animations.",
    tags: ["WordPress", "ACF", "Gutenberg", "GSAP"],
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop",
    icon: Globe,
    github: "https://github.com/newapasa",
  },
  {
    id: 4,
    title: "Event Booking App",
    category: "React",
    description:
      "React application for event management with calendar integration.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
    icon: Calendar,
    github: "https://github.com/newapasa",
  },
];

const categories = ["All", "WordPress", "React", "GitHub"];

export function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [reposLoading, setReposLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("https://api.github.com/users/newapasa/repos?sort=updated&per_page=6")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (active && Array.isArray(data)) {
          setRepos(data);
        }
      })
      .catch(() => {
        // Silently fall back to featured projects if GitHub API is unreachable
      })
      .finally(() => {
        if (active) setReposLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered =
    selectedCategory === "All"
      ? featuredProjects
      : selectedCategory === "GitHub"
      ? []
      : featuredProjects.filter((p) => p.category === selectedCategory);

  const showGitHubRepos =
    selectedCategory === "All" || selectedCategory === "GitHub";

  return (
    <section id="projects" className="py-24 md:py-32 bg-gradient-subtle">
      <div className="container mx-auto px-6">
        <div ref={ref} className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Portfolio
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
              Development Projects
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A selection of WordPress themes, React applications, and open-source repositories from{" "}
              <a
                href="https://github.com/newapasa"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                @newapasa
              </a>
              .
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap justify-center gap-2 mb-12"
          >
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(cat)}
                className={
                  selectedCategory === cat
                    ? "bg-gradient-hero text-primary-foreground"
                    : ""
                }
              >
                {cat}
              </Button>
            ))}
          </motion.div>

          {filtered.length > 0 && (
            <div className="grid md:grid-cols-2 gap-8">
              {filtered.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                  className="group bg-card rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-all duration-300"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-card/90 backdrop-blur-sm rounded-full text-xs font-medium text-foreground">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <project.icon className="w-5 h-5 text-primary" />
                        </div>
                        <h3 className="font-display text-xl font-semibold text-foreground">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-secondary text-secondary-foreground rounded text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-3 pt-2 border-t border-border">
                      <Button variant="ghost" size="sm" className="gap-2">
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </Button>
                      <Button variant="ghost" size="sm" className="gap-2" asChild>
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github className="w-4 h-4" />
                          Source
                        </a>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {showGitHubRepos && (reposLoading || repos.length > 0) && (
            <div className={filtered.length > 0 ? "mt-16" : ""}>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Github className="w-5 h-5 text-primary" />
                  <h3 className="font-display text-2xl font-semibold text-foreground">
                    Latest on GitHub
                  </h3>
                </div>
                <Button variant="outline" size="sm" className="gap-2" asChild>
                  <a
                    href="https://github.com/newapasa"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="w-4 h-4" />
                    @newapasa
                  </a>
                </Button>
              </div>

              {reposLoading ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="h-44 rounded-xl bg-card border border-border animate-pulse"
                    />
                  ))}
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {repos.map((repo, idx) => (
                    <motion.div
                      key={repo.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.1 + idx * 0.05 }}
                      className="bg-card rounded-xl p-5 border border-border hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h4 className="font-display text-lg font-semibold text-foreground truncate">
                            {repo.name}
                          </h4>
                          {repo.language && (
                            <span className="px-2 py-0.5 bg-secondary text-secondary-foreground rounded text-xs shrink-0">
                              {repo.language}
                            </span>
                          )}
                        </div>
                        <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                          {repo.description ||
                            "Open-source project by Shreejan Prajapati."}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-border">
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Star className="w-3.5 h-3.5" />
                            {repo.stargazers_count}
                          </span>
                          <span className="flex items-center gap-1">
                            <GitFork className="w-3.5 h-3.5" />
                            {repo.forks_count}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          {repo.homepage && (
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-8 px-2 gap-1"
                              asChild
                            >
                              <a
                                href={repo.homepage}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                Live
                              </a>
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 px-2 gap-1"
                            asChild
                          >
                            <a
                              href={repo.html_url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Github className="w-3.5 h-3.5" />
                              Code
                            </a>
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
