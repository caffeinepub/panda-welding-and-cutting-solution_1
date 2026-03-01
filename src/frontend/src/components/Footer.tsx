import { Flame, Mail, MapPin, Phone } from "lucide-react";

interface FooterProps {
  phone1: string;
  phone2: string;
  email: string;
  address: string;
  gstin: string;
  pan: string;
  udyam: string;
  footerText: string;
}

export default function Footer({
  phone1,
  phone2,
  email,
  address,
  gstin,
  pan,
  udyam,
  footerText,
}: FooterProps) {
  const hostname = encodeURIComponent(window.location.hostname);

  return (
    <footer className="bg-steel-deep border-t border-yellow/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-yellow rounded-sm flex items-center justify-center">
                <Flame className="w-5 h-5 text-steel-deep" />
              </div>
              <div>
                <div className="font-display font-900 text-base uppercase tracking-widest text-yellow">
                  PANDA
                </div>
                <div className="font-display font-600 text-[10px] uppercase tracking-widest text-white/50">
                  WELDING & CUTTING SOLUTION
                </div>
              </div>
            </div>
            <p className="text-white/40 text-sm font-body leading-relaxed max-w-xs">
              Professional welding and cutting solutions in Jodhpur. Expert
              craftsmanship for all your metalwork needs.
            </p>

            {/* Registration */}
            <div className="mt-6 space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-white/30 font-mono text-[10px] uppercase w-14">
                  GSTIN
                </span>
                <span className="text-white/50 font-mono text-xs">{gstin}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-white/30 font-mono text-[10px] uppercase w-14">
                  PAN
                </span>
                <span className="text-white/50 font-mono text-xs">{pan}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-white/30 font-mono text-[10px] uppercase w-14">
                  Udyam
                </span>
                <span className="text-white/50 font-mono text-xs">{udyam}</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-700 text-sm uppercase tracking-widest text-yellow mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "#home" },
                { label: "About Us", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "Gallery", href: "#gallery" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <button
                    type="button"
                    onClick={() => {
                      document
                        .querySelector(link.href)
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-white/50 hover:text-yellow text-sm font-body transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-4 h-px bg-white/20 group-hover:bg-yellow group-hover:w-6 transition-all duration-300" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="font-display font-700 text-sm uppercase tracking-widest text-yellow mb-6">
              Contact
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-yellow flex-shrink-0 mt-0.5" />
                <span className="text-white/50 text-sm font-body leading-relaxed">
                  {address}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-yellow flex-shrink-0" />
                <div className="text-white/50 text-sm font-body">
                  <a
                    href={`tel:${phone1}`}
                    className="hover:text-yellow transition-colors"
                  >
                    {phone1}
                  </a>
                  {phone2 && (
                    <>
                      {" "}
                      /{" "}
                      <a
                        href={`tel:${phone2}`}
                        className="hover:text-yellow transition-colors"
                      >
                        {phone2}
                      </a>
                    </>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-yellow flex-shrink-0" />
                <a
                  href={`mailto:${email}`}
                  className="text-white/50 text-sm font-body hover:text-yellow transition-colors break-all"
                >
                  {email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs font-body text-center sm:text-left">
            {footerText}
          </p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/20 text-xs font-body hover:text-white/40 transition-colors"
          >
            Built with ♥ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
