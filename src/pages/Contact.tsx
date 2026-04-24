import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Mail,
  MapPin,
  Linkedin,
  Instagram,
  Twitter,
  Facebook,
  Send,
  CheckCircle2,
} from "lucide-react";
import { supabase } from "../lib/supabase";

export default function Contact() {
  const [formState, setFormState] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Contact Form Submission',
    message: ''
  });
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");

    if (!supabase) {
        setErrorMessage("Database connection not found.");
        setFormState("error");
        setTimeout(() => setFormState("idle"), 5000);
        return;
    }

    try {
        const { error } = await supabase.from('contact_messages').insert([{
            name: formData.name,
            email: formData.email,
            subject: formData.subject,
            message: formData.message
        }]);

        if (error) throw error;

        setFormState("success");
        setFormData({ name: '', email: '', subject: 'Contact Form Submission', message: '' });
        setTimeout(() => setFormState("idle"), 3000);
    } catch (err: any) {
        console.error("Error submitting form:", err);
        setErrorMessage(err.message || "Failed to submit message.");
        setFormState("error");
        setTimeout(() => setFormState("idle"), 5000);
    }
  };

  return (
    <div className="pt-20 pb-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-display font-semibold mb-4 text-white">
          Get in Touch
        </h1>
        <p className="text-slate-400 font-light max-w-2xl mx-auto">
          Have questions about the chapter or want to collaborate?{" "}
          <br className="hidden md:block" />
          Drop us a line and we'll get back to you.
        </p>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8 lg:gap-16">
        {/* Contact Info Pane */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="md:col-span-2 space-y-8"
        >
          <div className="glass-card p-8 aspect-square flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-display font-medium text-white mb-8">
                Contact Info
              </h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-cyan/10 flex items-center justify-center flex-shrink-0 text-brand-cyan">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-white mb-1">
                      Email
                    </h3>
                    <a
                      href="mailto:ieeegrssuemksc@gmail.com"
                      className="text-slate-400 hover:text-brand-cyan transition-colors font-light text-sm"
                    >
                      ieeegrssuemksc@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand-green/10 flex items-center justify-center flex-shrink-0 text-brand-green">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-white mb-1">
                      Location
                    </h3>
                    <p className="text-slate-400 font-light text-sm leading-relaxed">
                      University of Engineering & Management (UEM)
                      <br />
                      New Town, Kolkata
                      <br />
                      West Bengal, India
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-white/10">
              <h3 className="text-sm font-medium text-white mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a
                  href="https://www.linkedin.com/in/ieee-grss-uemk-student-chapters-417aba351/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-300 hover:text-brand-cyan hover:bg-white/5 transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://www.instagram.com/ieeegrss_uemksc/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-300 hover:text-brand-cyan hover:bg-white/5 transition-all"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://x.com/ieeegrssuemksb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-300 hover:text-brand-cyan hover:bg-white/5 transition-all"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href="https://www.facebook.com/people/UemkAdmin-Grss-Sbc/pfbid02msDqc6iQcxRbbAKqC38z3bNZfH7FAWFqmMmt6RDZCxNehTn9aRJWBJ49oBH3DUDpl/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-300 hover:text-brand-cyan hover:bg-white/5 transition-all"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Form Pane */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="md:col-span-3"
        >
          <div className="glass p-8 md:p-12 rounded-3xl h-full relative overflow-hidden">
            <h2 className="text-2xl font-display font-medium text-white mb-8">
              Send a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="text-xs uppercase tracking-wider font-semibold text-slate-400"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-brand-cyan transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-xs uppercase tracking-wider font-semibold text-slate-400"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-brand-cyan transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="message"
                  className="text-xs uppercase tracking-wider font-semibold text-slate-400"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-brand-cyan transition-colors resize-none"
                  placeholder="How can we help?"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={formState !== "idle"}
                className="w-full sm:w-auto px-8 py-4 bg-brand-cyan text-brand-blue font-semibold rounded-xl hover:bg-brand-cyan/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-2 min-w-[160px]"
              >
                {formState === "idle" && (
                  <>
                    Send Message
                    <Send className="w-4 h-4 ml-1" />
                  </>
                )}
                {formState === "submitting" && (
                  <div className="w-5 h-5 border-2 border-brand-blue/30 border-t-brand-blue rounded-full animate-spin" />
                )}
                {formState === "success" && (
                  <>
                    Sent! <CheckCircle2 className="w-4 h-4 ml-1" />
                  </>
                )}
                {formState === "error" && (
                  <span>Ready to retry</span>
                )}
              </button>
              
              {formState === "error" && (
                  <p className="text-red-400 text-sm mt-4 text-center">{errorMessage}</p>
              )}
            </form>

            {/* Background design element */}
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-brand-green/20 blur-[80px] rounded-full pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
