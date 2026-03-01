import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Building2,
  CheckCircle,
  FileText,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface ContactSectionProps {
  address: string;
  phone1: string;
  phone2: string;
  email: string;
  gstin: string;
  pan: string;
  udyam: string;
}

export default function ContactSection({
  address,
  phone1,
  phone2,
  email,
  gstin,
  pan,
  udyam,
}: ContactSectionProps) {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    setSubmitted(true);
  };

  const contactDetails = [
    {
      icon: MapPin,
      label: "Address",
      value: address,
    },
    {
      icon: Phone,
      label: "Phone",
      value: `${phone1}${phone2 ? ` / ${phone2}` : ""}`,
    },
    {
      icon: Mail,
      label: "Email",
      value: email,
    },
    {
      icon: Building2,
      label: "GSTIN",
      value: gstin,
    },
    {
      icon: FileText,
      label: "PAN",
      value: pan,
    },
    {
      icon: FileText,
      label: "Udyam No.",
      value: udyam,
    },
  ];

  return (
    <section id="contact" className="py-24 lg:py-32 relative overflow-hidden">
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
              Reach Us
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
            GET IN <span className="text-yellow">TOUCH</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-display font-700 text-xl uppercase tracking-wider text-white mb-8">
              Contact Information
            </h3>
            <div className="space-y-5">
              {contactDetails.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-yellow/10 border border-yellow/30 rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="w-5 h-5 text-yellow" />
                  </div>
                  <div>
                    <div className="text-white/40 text-xs font-mono uppercase tracking-widest mb-1">
                      {label}
                    </div>
                    <div className="text-white/85 text-sm font-body leading-relaxed">
                      {value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Inquiry form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="w-16 h-16 bg-yellow/10 border border-yellow rounded-sm flex items-center justify-center mb-6 yellow-glow">
                  <CheckCircle className="w-8 h-8 text-yellow" />
                </div>
                <h3 className="font-display font-700 text-xl uppercase tracking-wider text-white mb-3">
                  Message Received!
                </h3>
                <p className="text-white/60 font-body max-w-xs">
                  Thank you for reaching out. We'll contact you on your provided
                  number shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", phone: "", message: "" });
                  }}
                  className="mt-6 text-yellow font-display text-sm uppercase tracking-wider hover:underline"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="font-display font-700 text-xl uppercase tracking-wider text-white mb-8">
                  Send an Inquiry
                </h3>

                <div className="space-y-2">
                  <Label className="text-white/60 font-mono text-xs uppercase tracking-widest">
                    Your Name *
                  </Label>
                  <Input
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, name: e.target.value }))
                    }
                    placeholder="Enter your name"
                    className="bg-steel-surface border-white/20 text-white placeholder:text-white/30 focus:border-yellow rounded-sm font-body"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/60 font-mono text-xs uppercase tracking-widest">
                    Phone Number *
                  </Label>
                  <Input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, phone: e.target.value }))
                    }
                    placeholder="Enter your phone number"
                    className="bg-steel-surface border-white/20 text-white placeholder:text-white/30 focus:border-yellow rounded-sm font-body"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-white/60 font-mono text-xs uppercase tracking-widest">
                    Message
                  </Label>
                  <Textarea
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                    placeholder="Describe your project or requirement..."
                    rows={4}
                    className="bg-steel-surface border-white/20 text-white placeholder:text-white/30 focus:border-yellow rounded-sm font-body resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-yellow text-steel-deep font-display font-700 uppercase tracking-wider text-sm rounded-sm hover:bg-yellow/90 hover:shadow-yellow transition-all duration-300 h-12"
                >
                  Send Inquiry
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 section-divider" />
    </section>
  );
}
