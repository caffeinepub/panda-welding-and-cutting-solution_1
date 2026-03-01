import { Skeleton } from "@/components/ui/skeleton";
import {
  CircuitBoard,
  Cpu,
  Crosshair,
  DoorOpen,
  Flame,
  Layers,
  Scissors,
  Settings,
  Shield,
  Star,
  Wrench,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useGetActiveServices } from "../hooks/useQueries";

const ICON_MAP: Record<string, React.ElementType> = {
  Zap,
  Cpu,
  Crosshair,
  Layers,
  DoorOpen,
  Scissors,
  Settings,
  Wrench,
  Flame,
  Shield,
  Star,
  CircuitBoard,
};

const DEFAULT_SERVICES = [
  {
    id: 1n,
    title: "Arc Welding",
    description:
      "Heavy-duty arc welding for structural steel, frameworks, and robust industrial assemblies with deep penetration welds.",
    iconName: "Zap",
    isActive: true,
  },
  {
    id: 2n,
    title: "MIG Welding",
    description:
      "Metal Inert Gas welding for clean, fast joins on mild steel, stainless, and aluminum components.",
    iconName: "Cpu",
    isActive: true,
  },
  {
    id: 3n,
    title: "TIG Welding",
    description:
      "Precision Tungsten Inert Gas welding for thin metals and critical joints requiring maximum quality and finish.",
    iconName: "Crosshair",
    isActive: true,
  },
  {
    id: 4n,
    title: "Steel Fabrication",
    description:
      "Custom steel fabrication for structures, platforms, staircases, industrial equipment, and architectural metalwork.",
    iconName: "Layers",
    isActive: true,
  },
  {
    id: 5n,
    title: "Gate & Grill Welding",
    description:
      "Decorative and security gates, window grills, railings, and fencing fabricated to your exact specifications.",
    iconName: "DoorOpen",
    isActive: true,
  },
  {
    id: 6n,
    title: "Cutting Services",
    description:
      "Precise plasma and gas cutting of steel plates, pipes, and profiles with clean edges and tight tolerances.",
    iconName: "Scissors",
    isActive: true,
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: {
    id: bigint;
    title: string;
    description: string;
    iconName: string;
    isActive: boolean;
  };
  index: number;
}) {
  const Icon = ICON_MAP[service.iconName] ?? Flame;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group relative p-6 border border-white/10 bg-steel-surface rounded-sm hover:border-yellow/60 hover:bg-steel-elevated transition-all duration-300 hover:shadow-yellow-sm"
    >
      {/* Yellow top accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow/0 to-transparent group-hover:via-yellow/60 transition-all duration-500" />

      <div className="mb-5">
        <div className="w-12 h-12 bg-yellow/10 border border-yellow/30 rounded-sm flex items-center justify-center group-hover:bg-yellow/20 group-hover:border-yellow/60 transition-all duration-300">
          <Icon className="w-6 h-6 text-yellow" />
        </div>
      </div>

      <h3 className="font-display font-700 text-lg uppercase tracking-wider text-white mb-3 group-hover:text-yellow transition-colors duration-300">
        {service.title}
      </h3>

      <p className="text-white/55 text-sm leading-relaxed font-body">
        {service.description}
      </p>

      {/* Number */}
      <div className="absolute top-4 right-4 font-mono text-xs text-white/15 group-hover:text-yellow/30 transition-colors">
        {String(index + 1).padStart(2, "0")}
      </div>
    </motion.div>
  );
}

export default function ServicesSection() {
  const { data: services, isLoading } = useGetActiveServices();

  const displayServices =
    services && services.length > 0 ? services : DEFAULT_SERVICES;

  return (
    <section id="services" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-background steel-texture" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <span className="h-px w-8 bg-yellow" />
            <span className="text-yellow font-mono text-xs uppercase tracking-[0.3em]">
              What We Do
            </span>
            <span className="h-px w-8 bg-yellow" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display font-900 text-4xl sm:text-5xl lg:text-6xl uppercase text-white"
          >
            OUR <span className="text-yellow">SERVICES</span>
          </motion.h2>
        </div>

        {/* Services grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {["a", "b", "c", "d", "e", "f"].map((id) => (
              <Skeleton
                key={`svc-sk-${id}`}
                className="h-48 bg-steel-surface"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayServices.map((service, index) => (
              <ServiceCard
                key={service.id.toString()}
                service={service}
                index={index}
              />
            ))}
          </div>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
