import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { socialLinks } from "@/components/Contact";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border" role="contentinfo">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.a
            href="#home"
            className="flex items-center gap-2 font-display text-xl font-semibold text-foreground"
            whileHover={{ scale: 1.02 }}
          >
            <img
              src="/favicon.svg"
              alt="Shreejan Prajapati logo"
              className="w-7 h-7 object-contain rounded-md"
            />
            <span>
              Shreejan<span className="text-primary">.</span>
            </span>
          </motion.a>

          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <motion.a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                aria-label={social.name}
                className="w-9 h-9 bg-card border border-border rounded-lg flex items-center justify-center hover:bg-primary hover:border-primary hover:text-primary-foreground transition-all"
              >
                <social.icon className="w-4 h-4" />
              </motion.a>
            ))}
          </div>

          <div className="flex flex-col items-center gap-2 text-sm text-muted-foreground">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
              <a
                href="mailto:newapasa7@gmail.com"
                className="flex items-center gap-1 hover:text-primary transition-colors"
              >
                <Mail className="w-3 h-3" />
                newapasa7@gmail.com
              </a>
              <a
                href="mailto:newapasaofficial@gmail.com"
                className="flex items-center gap-1 hover:text-primary transition-colors"
              >
                <Mail className="w-3 h-3" />
                newapasaofficial@gmail.com
              </a>
            </div>
            <span>© {year} Shreejan Prajapati</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
