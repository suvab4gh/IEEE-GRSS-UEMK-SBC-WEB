import { motion } from "motion/react";
import type { FormEvent } from "react";
import { supabase } from "../lib/supabase";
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

// Save a copy for the Admin "Messages" tab, then let the normal email submit go on.
async function handleSubmit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();
  const form = e.currentTarget;
  const data = new FormData(form);
  const { error } = await supabase.from("contact_messages").insert([{
    name: String(data.get("name") ?? ""),
    email: String(data.get("email") ?? ""),
    subject: "Website contact form",
    message: String(data.get("message") ?? ""),
  }]);
  if (error) console.error("Could not save message to Supabase:", error); // email still goes out
  form.submit();
}

export default function Contact() {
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

            <form action="https://formsubmit.co/ieeegrssuemksc@gmail.com" method="POST" onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <input type="hidden" name="_subject" value="New contact from your website!" />
              <input type="hidden" name="_next" value={window.location.origin + "/contact?success=true"} />
              <input type="hidden" name="_captcha" value="false" />
              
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
                    name="name"
                    required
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
                    name="email"
                    required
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
                  name="message"
                  required
                  rows={5}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-brand-cyan transition-colors resize-none"
                  placeholder="How can we help?"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-4 bg-brand-cyan text-brand-blue font-semibold rounded-xl hover:bg-brand-cyan/90 transition-colors flex items-center justify-center gap-2 min-w-[160px]"
              >
                Send Message
                <Send className="w-4 h-4 ml-1" />
              </button>
              
              {window.location.search.includes('success=true') && (
                  <p className="text-brand-green text-sm mt-4 text-center flex items-center justify-center gap-1">
                      Sent! <CheckCircle2 className="w-4 h-4 ml-1" />
                  </p>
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
