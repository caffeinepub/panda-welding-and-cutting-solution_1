import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";

interface HeroSectionProps {
  heroTitle: string;
  heroSubtitle: string;
  heroTagline: string;
}

export default function HeroSection({
  heroTitle,
  heroSubtitle,
  heroTagline,
}: HeroSectionProps) {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollDown = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-banner.dim_1600x900.jpg"
          alt="Panda Welding Workshop"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Dark overlays for readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/40" />
      </div>

      {/* Steel texture overlay */}
      <div className="absolute inset-0 steel-texture opacity-30" />

      {/* Yellow accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-yellow yellow-glow hidden lg:block" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <span className="h-px w-8 bg-yellow" />
            <span className="text-yellow font-mono text-xs uppercase tracking-[0.3em] font-600">
              Industrial Welding Experts
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="font-display font-900 text-5xl sm:text-6xl lg:text-8xl uppercase leading-none tracking-tight mb-2"
          >
            <span className="text-white">{heroTitle}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="font-display font-900 text-5xl sm:text-6xl lg:text-8xl uppercase leading-none tracking-tight mb-6"
          >
            <span className="text-yellow">{heroSubtitle}</span>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="text-white/70 text-base sm:text-lg font-body mb-8 max-w-xl leading-relaxed"
          >
            {heroTagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap gap-4"
          >
            <button
              type="button"
              onClick={scrollToContact}
              className="px-8 py-4 bg-yellow text-steel-deep font-display font-700 uppercase tracking-wider text-base rounded-sm hover:shadow-yellow hover:-translate-y-0.5 transition-all duration-300"
            >
              Get a Quote
            </button>
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("services")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="px-8 py-4 border border-yellow/60 text-yellow font-display font-700 uppercase tracking-wider text-base rounded-sm hover:bg-yellow/10 hover:border-yellow transition-all duration-300"
            >
              Our Services
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-16 flex flex-wrap gap-8"
          >
            {[
              { value: "10+", label: "Years Experience" },
              { value: "500+", label: "Projects Done" },
              { value: "100%", label: "Quality Assured" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-display font-900 text-3xl text-yellow leading-none">
                  {stat.value}
                </span>
                <span className="text-white/50 text-xs uppercase tracking-widest mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        type="button"
        onClick={scrollDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 hover:text-yellow transition-colors"
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </motion.button>
    </section>
  );
}
