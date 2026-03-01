import { Image, Info } from "lucide-react";

export default function HeroImageTab() {
  return (
    <div>
      <div className="mb-6">
        <h2 className="font-display font-700 text-xl uppercase tracking-wider text-white mb-1">
          Hero Image
        </h2>
        <p className="text-white/40 text-sm font-body">
          Manage the hero banner background image.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Current image preview */}
        <div className="border border-white/15 bg-steel-surface rounded-sm overflow-hidden">
          <div className="relative aspect-video">
            <img
              src="/assets/generated/hero-banner.dim_1600x900.jpg"
              alt="Current hero banner"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 flex items-end p-4">
              <div>
                <div className="font-mono text-yellow text-xs uppercase tracking-widest mb-1">
                  Current Hero Image
                </div>
                <div className="text-white/50 text-xs font-body">
                  /assets/generated/hero-banner.dim_1600x900.jpg
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="space-y-4">
          <div className="border border-yellow/20 bg-yellow/5 rounded-sm p-5">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-yellow flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display font-700 text-sm uppercase tracking-wider text-yellow mb-2">
                  How to Update Hero Image
                </h3>
                <ol className="space-y-2 text-white/60 text-sm font-body">
                  <li className="flex gap-2">
                    <span className="text-yellow font-mono text-xs mt-0.5 flex-shrink-0">
                      01
                    </span>
                    <span>
                      Go to the{" "}
                      <strong className="text-white/80">Gallery</strong> tab and
                      upload your desired hero image.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-yellow font-mono text-xs mt-0.5 flex-shrink-0">
                      02
                    </span>
                    <span>
                      Note the blob ID of the uploaded image from the gallery
                      list.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-yellow font-mono text-xs mt-0.5 flex-shrink-0">
                      03
                    </span>
                    <span>
                      Contact your developer to update the hero background with
                      the new blob ID in the frontend code.
                    </span>
                  </li>
                </ol>
              </div>
            </div>
          </div>

          <div className="border border-white/10 bg-steel-surface rounded-sm p-5">
            <div className="flex items-start gap-3">
              <Image className="w-5 h-5 text-white/30 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display font-700 text-sm uppercase tracking-wider text-white/60 mb-2">
                  Image Guidelines
                </h3>
                <ul className="space-y-1.5 text-white/40 text-xs font-body">
                  <li>• Recommended size: 1600 × 900 pixels (16:9 ratio)</li>
                  <li>• Format: JPG or WebP for best performance</li>
                  <li>• Dark or industrial themes work best</li>
                  <li>• Ensure important subjects are on the left/center</li>
                  <li>• File size: Keep under 500KB for fast loading</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border border-white/10 bg-steel-surface rounded-sm p-5">
            <h3 className="font-display font-700 text-sm uppercase tracking-wider text-white/60 mb-3">
              Text Overlay
            </h3>
            <p className="text-white/40 text-xs font-body leading-relaxed">
              The hero title, subtitle, and tagline are editable from the{" "}
              <strong className="text-yellow/60">Site Content</strong> tab.
              These text elements appear as an overlay on top of the hero image.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
