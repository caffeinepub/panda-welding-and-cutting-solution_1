import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useGetActiveGalleryItems } from "../hooks/useQueries";

const PLACEHOLDER_IMAGES = [
  {
    src: "/assets/generated/gallery-placeholder-1.dim_800x600.jpg",
    caption: "Arc Welding in Progress",
  },
  {
    src: "/assets/generated/gallery-placeholder-2.dim_800x600.jpg",
    caption: "MIG Welding Process",
  },
  {
    src: "/assets/generated/gallery-placeholder-3.dim_800x600.jpg",
    caption: "Steel Gate Fabrication",
  },
  {
    src: "/assets/generated/gallery-placeholder-4.dim_800x600.jpg",
    caption: "TIG Precision Welding",
  },
  {
    src: "/assets/generated/gallery-placeholder-5.dim_800x600.jpg",
    caption: "Plasma Cutting Service",
  },
  {
    src: "/assets/generated/gallery-placeholder-6.dim_800x600.jpg",
    caption: "Finished Metalwork",
  },
];

interface GalleryImage {
  src: string;
  caption: string;
}

export default function GallerySection() {
  const { data: galleryItems, isLoading } = useGetActiveGalleryItems();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const isPlaceholder = (blobId: string) =>
    !blobId || blobId.startsWith("placeholder") || blobId === "";

  const images: GalleryImage[] =
    galleryItems && galleryItems.length > 0
      ? galleryItems
          .filter((item) => !isPlaceholder(item.blobId))
          .sort((a, b) => Number(a.order) - Number(b.order))
          .map((item) => ({
            src: `https://storage.caffeine.ai/blob/${item.blobId}`,
            caption: item.caption,
          }))
      : PLACEHOLDER_IMAGES;

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () =>
    setLightboxIndex((i) =>
      i !== null ? (i - 1 + images.length) % images.length : 0,
    );
  const nextImage = () =>
    setLightboxIndex((i) => (i !== null ? (i + 1) % images.length : 0));

  return (
    <section id="gallery" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-steel-mid" />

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
              Our Work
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
            OUR <span className="text-yellow">GALLERY</span>
          </motion.h2>
        </div>

        {/* Gallery grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {["a", "b", "c", "d", "e", "f"].map((id) => (
              <div
                key={`gal-load-${id}`}
                className="aspect-[4/3] bg-steel-surface animate-pulse rounded-sm"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {images.map((img, index) => (
              <motion.button
                key={`gallery-${img.src}-${index}`}
                type="button"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                onClick={() => openLightbox(index)}
                className="group relative aspect-[4/3] overflow-hidden rounded-sm border border-white/10 hover:border-yellow/50 transition-all duration-300"
              >
                <img
                  src={img.src}
                  alt={img.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center gap-2">
                    <ZoomIn className="w-8 h-8 text-yellow" />
                    <span className="text-white text-sm font-display font-600 uppercase tracking-wider px-2 text-center">
                      {img.caption}
                    </span>
                  </div>
                </div>
                {/* Yellow corner accent */}
                <div className="absolute top-2 right-2 w-6 h-6 border-t border-r border-yellow/0 group-hover:border-yellow/60 transition-all duration-300" />
              </motion.button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            {/* Close */}
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-4 right-4 p-2 text-white/70 hover:text-yellow transition-colors"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Nav prev */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-4 p-3 text-white/70 hover:text-yellow transition-colors"
            >
              <ChevronLeft className="w-10 h-10" />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl max-h-[80vh] w-full"
            >
              <img
                src={images[lightboxIndex].src}
                alt={images[lightboxIndex].caption}
                className="w-full h-full object-contain rounded-sm"
              />
              <div className="mt-4 text-center">
                <p className="text-white/80 font-display font-600 uppercase tracking-wider text-sm">
                  {images[lightboxIndex].caption}
                </p>
                <p className="text-white/30 font-mono text-xs mt-1">
                  {lightboxIndex + 1} / {images.length}
                </p>
              </div>
            </motion.div>

            {/* Nav next */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-4 p-3 text-white/70 hover:text-yellow transition-colors"
            >
              <ChevronRight className="w-10 h-10" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
