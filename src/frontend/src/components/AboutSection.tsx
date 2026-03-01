import { Award, Shield, Users, Zap } from "lucide-react";
import { motion } from "motion/react";

interface AboutSectionProps {
  aboutTitle: string;
  aboutText: string;
}

const highlights = [
  { icon: Zap, label: "Expert Craftsmanship" },
  { icon: Shield, label: "Safety First" },
  { icon: Award, label: "Certified Quality" },
  { icon: Users, label: "Client Focused" },
];

export default function AboutSection({
  aboutTitle,
  aboutText,
}: AboutSectionProps) {
  return (
    <section id="about" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-steel-mid steel-texture" />

      {/* Decorative yellow element */}
      <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-yellow/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text side */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="h-px w-8 bg-yellow" />
              <span className="text-yellow font-mono text-xs uppercase tracking-[0.3em]">
                Who We Are
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-900 text-4xl sm:text-5xl lg:text-6xl uppercase text-white mb-6 leading-tight"
            >
              {aboutTitle}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-white/70 text-lg leading-relaxed mb-10 font-body"
            >
              {aboutText}
            </motion.p>

            {/* Highlights grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-2 gap-4"
            >
              {highlights.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 p-3 rounded-sm border border-yellow/20 bg-yellow/5 hover:border-yellow/50 hover:bg-yellow/10 transition-all duration-300"
                >
                  <Icon className="w-5 h-5 text-yellow flex-shrink-0" />
                  <span className="text-white/80 text-sm font-display font-600 uppercase tracking-wider">
                    {label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Graphic side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Main graphic box */}
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Outer frame */}
              <div className="absolute inset-0 border-2 border-yellow/30 rounded-sm" />
              <div className="absolute inset-3 border border-yellow/15 rounded-sm" />

              {/* Center content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                <div className="w-20 h-20 bg-yellow rounded-sm flex items-center justify-center mb-6 yellow-glow">
                  <svg
                    viewBox="0 0 60 60"
                    className="w-12 h-12 text-steel-deep fill-current"
                    aria-label="Welding logo icon"
                    role="img"
                  >
                    <title>Welding logo icon</title>
                    <path d="M5 55L25 5L35 25L45 10L55 55H45L35 35L25 50L15 35L5 55Z" />
                  </svg>
                </div>

                <div className="text-center">
                  <div className="font-display font-900 text-5xl text-yellow mb-1">
                    PANDA
                  </div>
                  <div className="font-display font-700 text-sm uppercase tracking-[0.4em] text-white/60 mb-6">
                    WELDING & CUTTING
                  </div>
                  <div className="h-px w-16 bg-yellow/50 mx-auto mb-6" />
                  <div className="text-white/50 text-xs font-mono uppercase tracking-wider">
                    Est. Jodhpur, Rajasthan
                  </div>
                </div>
              </div>

              {/* Corner accents */}
              {[
                { cls: "top-0 left-0 border-t-2 border-l-2", id: "tl" },
                { cls: "top-0 right-0 border-t-2 border-r-2", id: "tr" },
                { cls: "bottom-0 left-0 border-b-2 border-l-2", id: "bl" },
                { cls: "bottom-0 right-0 border-b-2 border-r-2", id: "br" },
              ].map(({ cls, id }) => (
                <div
                  key={id}
                  className={`absolute w-8 h-8 border-yellow ${cls}`}
                  style={{ margin: "-1px" }}
                />
              ))}
            </div>

            {/* Registration badge */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                repeat: Number.POSITIVE_INFINITY,
                duration: 4,
                ease: "easeInOut",
              }}
              className="absolute -bottom-4 -right-4 bg-steel-elevated border border-yellow/40 rounded-sm p-4 text-center shadow-industrial"
            >
              <div className="font-mono text-xs text-yellow/80 uppercase tracking-widest mb-1">
                Udyam Registered
              </div>
              <div className="font-mono text-[10px] text-white/50">
                RJ-22-0083942
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
