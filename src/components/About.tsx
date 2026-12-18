import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, MapPin, Heart } from "lucide-react";
import profileImg from "@/assets/shreejan-prajapati.png";

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      aria-label="About Shreejan Prajapati"
      className="py-24 md:py-32 bg-gradient-subtle"
    >
      <div className="container mx-auto px-6">
        <div ref={ref} className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="relative group"
            >
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-secondary">
                <img
                  src={profileImg}
                  alt="Shreejan Prajapati"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8">
                  <div className="text-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="font-display text-2xl font-bold text-background">
                      Shreejan Prajapati
                    </h3>
                    <p className="text-sm text-background/80 mt-1">
                      Developer &amp; Creator
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-primary/20 rounded-2xl -z-10" />
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-accent/20 rounded-xl -z-10" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="text-primary font-medium text-sm uppercase tracking-wider">
                About Me
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-3 mb-6">
                Bridging Technology &amp; Culture
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  I'm a frontend developer and digital content creator based in Nepal. My journey began with WordPress theme development, where I discovered the power of crafting digital experiences that resonate with users.
                </p>
                <p>
                  Today, I specialize in building modern, responsive websites using WordPress custom themes and React. But my work extends beyond code, I'm deeply passionate about preserving and sharing Nepali culture through research-based documentaries and storytelling.
                </p>
                <p>
                  Whether it's developing a pixel-perfect interface or documenting ancient traditions through{" "}
                  <span className="text-primary font-medium">Newa Pasa</span>, I bring the same dedication to excellence and attention to detail.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
                <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border">
                  <GraduationCap className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Education</p>
                    <p className="text-sm font-medium text-foreground">BCA Student</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Location</p>
                    <p className="text-sm font-medium text-foreground">Nepal</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border">
                  <Heart className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Passion</p>
                    <p className="text-sm font-medium text-foreground">Culture</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
