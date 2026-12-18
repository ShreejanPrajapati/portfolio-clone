import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const devSkills = [
  { name: "WordPress", level: 95 },
  { name: "React", level: 85 },
  { name: "JavaScript (ES6+)", level: 90 },
  { name: "HTML5 / CSS3", level: 95 },
  { name: "Tailwind CSS", level: 88 },
  { name: "PHP", level: 80 },
];

const contentSkills = [
  { name: "Research & Scripting", level: 90 },
  { name: "Video Production", level: 85 },
  { name: "Documentary Filmmaking", level: 88 },
  { name: "Brand Storytelling", level: 85 },
  { name: "Event Coverage", level: 90 },
  { name: "Cultural Documentation", level: 95 },
];

const extraTools = [
  "Git",
  "ACF",
  "Premiere Pro",
  "DaVinci Resolve",
  "Photoshop",
  "Figma",
  "SEO",
  "Performance Optimization",
];

function SkillBar({
  name,
  level,
  delay,
}: {
  name: string;
  level: number;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="text-xs text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 0.8, delay, ease: "easeOut" }}
          className="h-full bg-gradient-hero rounded-full"
        />
      </div>
    </div>
  );
}

export function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div ref={ref} className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              Expertise
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
              Skills &amp; Capabilities
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A unique blend of technical development expertise and creative content production skills.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <span className="text-primary font-bold">&lt;/&gt;</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-foreground">
                  Development
                </h3>
              </div>
              <div className="space-y-6">
                {devSkills.map((skill, idx) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={0.3 + idx * 0.1}
                  />
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                  <span className="text-accent font-bold">🎬</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-foreground">
                  Content Creation
                </h3>
              </div>
              <div className="space-y-6">
                {contentSkills.map((skill, idx) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={0.5 + idx * 0.1}
                  />
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-16 text-center"
          >
            <p className="text-sm text-muted-foreground mb-4">
              Also experienced with
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {extraTools.map((tool) => (
                <span
                  key={tool}
                  className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full text-sm font-medium"
                >
                  {tool}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
