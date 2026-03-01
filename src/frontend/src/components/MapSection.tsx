import { MapPin } from "lucide-react";
import { motion } from "motion/react";

interface MapSectionProps {
  mapEmbedUrl: string;
}

export default function MapSection({ mapEmbedUrl }: MapSectionProps) {
  const defaultMapUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3578.2!2d73.0!3d26.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDE4JzAwLjAiTiA3M8KwMDAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890";

  const embedUrl = mapEmbedUrl || defaultMapUrl;

  return (
    <section className="py-0 relative overflow-hidden">
      <div className="relative">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto"
        >
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-yellow" />
            <span className="font-display font-700 uppercase tracking-wider text-white/80">
              Find Us
            </span>
            <span className="h-px w-8 bg-yellow/30" />
            <span className="text-white/40 text-sm font-body">
              Near Ranimangal Hospital, Sangariya Bypass, Jodhpur
            </span>
          </div>
        </motion.div>

        {/* Map */}
        {mapEmbedUrl ? (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full h-[400px] relative border-t border-b border-yellow/20"
          >
            <iframe
              src={embedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Panda Welding Location"
            />
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-4 sm:mx-6 lg:mx-8 mb-8 max-w-7xl mx-auto"
          >
            <div className="border border-yellow/20 bg-steel-surface rounded-sm p-12 text-center max-w-2xl mx-auto">
              <MapPin className="w-12 h-12 text-yellow/40 mx-auto mb-4" />
              <h3 className="font-display font-700 text-lg uppercase tracking-wider text-white/60 mb-2">
                Map Coming Soon
              </h3>
              <p className="text-white/40 text-sm font-body">
                Near Ranimangal Hospital, Main Sangariya Bypass, Shanti Nagar,
                Salawas Road, Jodhpur
              </p>
              <p className="text-yellow/40 text-xs font-mono mt-4 uppercase tracking-wider">
                Admin: Update map embed URL in dashboard
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
