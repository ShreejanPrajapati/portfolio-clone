import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Github, Star, GitFork, FolderGit2 } from "lucide-react";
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
  fork: boolean;
  topics?: string[];
}

export function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedLanguage, setSelectedLanguage] = useState("All");
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch(
      "https://api.github.com/users/ShreejanPrajapati/repos?sort=pushed&per_page=100",
      { cache: "no-store" }
    )
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch GitHub repositories");
        return res.json();
      })
      .then((data) => {
        if (active && Array.isArray(data)) {
          setRepos(data.filter((r: GitHubRepo) => !r.fork));
        }
      })
      .catch((err) => {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Unable to load repositories"
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const languages = useMemo(() => {
    const langs = Array.from(
      new Set(repos.map((r) => r.language).filter((l): l is string => Boolean(l)))
    );
    return ["All", ...langs];
  }, [repos]);

  const filteredRepos = useMemo(() => {
    if (selectedLanguage === "All") return repos;
    return repos.filter((r) => r.language === selectedLanguage);
  }, [repos, selectedLanguage]);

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
              GitHub Projects
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Open-source repositories and web applications from{" "}
              <a
                href="https://github.com/ShreejanPrajapati"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                github.com/ShreejanPrajapati
              </a>
              .
            </p>
          </motion.div>

          {!loading && !error && languages.length > 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-wrap justify-center gap-2 mb-12"
            >
              {languages.map((lang) => (
                <Button
                  key={lang}
                  variant={selectedLanguage === lang ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedLanguage(lang)}
                  className={
                    selectedLanguage === lang
                      ? "bg-gradient-hero text-primary-foreground"
                      : ""
                  }
                >
                  {lang}
                </Button>
              ))}
            </motion.div>
          )}

          {loading && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="h-48 rounded-2xl bg-card border border-border animate-pulse"
                />
              ))}
            </div>
          )}

          {error && !loading && (
            <div className="text-center py-16">
              <Github className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground mb-4">{error}</p>
              <Button variant="outline" asChild>
                <a
                  href="https://github.com/ShreejanPrajapati"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View GitHub Profile
                </a>
              </Button>
            </div>
          )}

          {!loading && !error && (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRepos.slice(0, 6).map((repo, idx) => (
                  <motion.div
                    key={repo.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.1 + idx * 0.05 }}
                    className="group bg-card rounded-2xl p-6 border border-border hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                            <FolderGit2 className="w-5 h-5 text-primary" />
                          </div>
                          <h3 className="font-display text-xl font-semibold text-foreground truncate">
                            {repo.name}
                          </h3>
                        </div>
                        {repo.language && (
                          <span className="px-2.5 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-medium shrink-0">
                            {repo.language}
                          </span>
                        )}
                      </div>

                      <p className="text-muted-foreground text-sm mb-4 leading-relaxed line-clamp-3">
                        {repo.description ||
                          "Open-source project by Shreejan Prajapati."}
                      </p>

                      {repo.topics && repo.topics.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {repo.topics.slice(0, 4).map((topic) => (
                            <span
                              key={topic}
                              className="px-2 py-0.5 bg-secondary text-secondary-foreground rounded text-xs"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      )}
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

                      <div className="flex items-center gap-1">
                        {repo.homepage && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="gap-1.5"
                            asChild
                          >
                            <a
                              href={repo.homepage}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink className="w-4 h-4" />
                              Live Demo
                            </a>
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          className="gap-1.5"
                          asChild
                        >
                          <a
                            href={repo.html_url}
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

              <div className="text-center mt-12">
                <Button variant="outline" size="lg" className="gap-2" asChild>
                  <a
                    href="https://github.com/ShreejanPrajapati"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="w-5 h-5" />
                    View More
                  </a>
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
