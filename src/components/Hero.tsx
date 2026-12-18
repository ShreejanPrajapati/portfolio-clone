import { motion } from "framer-motion";
import { Code2, Video, Handshake, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const roles = [
  {
    icon: Code2,
    title: "Frontend Developer",
    description: "WordPress & React specialist",
  },
  {
    icon: Video,
    title: "Content Creator",
    description: "Cultural documentaries & storytelling",
  },
  {
    icon: Handshake,
    title: "Media Partner",
    description: "Brand collaborations & events",
  },
];

export function Hero() {
  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      id="home"
      role="banner"
      className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden"
    >
      <div className="absolute inset-0 cultural-pattern opacity-30" />

      <motion.div
        animate={{ x: [0, 100, 50, 0], y: [0, -50, 100, 0], scale: [1, 1.2, 0.9, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-radial from-primary/20 via-primary/5 to-transparent rounded-full blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -80, 40, 0], y: [0, 80, -40, 0], scale: [1, 0.8, 1.1, 1] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-radial from-accent/15 via-accent/5 to-transparent rounded-full blur-3xl"
      />
      <motion.div
        animate={{ x: [0, 60, -30, 0], y: [0, -70, 50, 0], scale: [1, 1.3, 0.85, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 w-64 h-64 bg-gradient-radial from-primary/10 via-transparent to-transparent rounded-full blur-2xl"
      />

      {[...Array(6)].map((_, idx) => (
        <motion.div
          key={idx}
          animate={{ y: [-20, 20, -20], x: [-10, 10, -10], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 4 + idx * 0.5, repeat: Infinity, ease: "easeInOut", delay: idx * 0.3 }}
          className="absolute w-2 h-2 bg-primary/40 rounded-full"
          style={{ top: `${20 + idx * 12}%`, left: `${10 + idx * 15}%` }}
        />
      ))}

      {[...Array(6)].map((_, idx) => (
        <motion.div
          key={`right-${idx}`}
          animate={{ y: [20, -20, 20], x: [10, -10, 10], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 5 + idx * 0.4, repeat: Infinity, ease: "easeInOut", delay: idx * 0.4 }}
          className="absolute w-1.5 h-1.5 bg-accent/50 rounded-full"
          style={{ top: `${25 + idx * 10}%`, right: `${8 + idx * 12}%` }}
        />
      ))}

      <div className="absolute inset-0 overflow-hidden opacity-[0.03]">
        <motion.div
          animate={{ x: [0, 50, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px),
                              linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6"
          >
            <span className="inline-block px-4 py-1.5 bg-secondary rounded-full text-sm font-medium text-muted-foreground">
              नमस्ते | Welcome
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6"
          >
            Shreejan <span className="text-gradient">Prajapati</span>
            <span className="block text-2xl md:text-3xl lg:text-4xl font-medium text-muted-foreground mt-4">
              Developer &amp; Content Creator
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12"
          >
            Crafting digital experiences through code and storytelling. A developer, creator, and cultural researcher from Nepal.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid md:grid-cols-3 gap-4 md:gap-6 mb-12"
          >
            {roles.map((role, idx) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + idx * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="p-6 bg-card/80 backdrop-blur-sm rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 mx-auto group-hover:bg-primary/20 transition-colors">
                  <role.icon className="w-6 h-6 text-primary" />
                </div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-2">
                  {role.title}
                </h2>
                <p className="text-sm text-muted-foreground">{role.description}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              size="lg"
              onClick={() => scrollTo("#projects")}
              className="bg-gradient-hero text-primary-foreground hover:opacity-90 transition-opacity gap-2 px-8"
            >
              View My Work
              <ArrowDown className="w-4 h-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollTo("#contact")}
              className="gap-2 px-8"
            >
              Get in Touch
            </Button>
          </motion.div>
        </div>
      </div>
    </header>
  );
}
