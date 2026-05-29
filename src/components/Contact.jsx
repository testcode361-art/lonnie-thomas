// src/components/Contact.jsx
import { authorData } from "../data";
import { useState } from "react";

export default function Contact() {
  const [formStatus, setFormStatus] = useState("");
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus("Message sent! (Demo mode - email not configured)");
    setTimeout(() => setFormStatus(""), 3000);
  };
  
  return (
    <section id="contact" className="py-20 bg-near-black">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="bg-deep-space/50 rounded-2xl p-8 backdrop-blur-sm">
              <h3 className="text-2xl font-semibold mb-6 text-electric-blue">Connect with Lonnie</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-cosmic-purple rounded-full flex items-center justify-center">
                    <span className="text-fiery-orange">✉️</span>
                  </div>
                  <a href={`mailto:${authorData.email}`} className="text-soft-white/80 hover:text-electric-blue transition">
                    {authorData.email}
                  </a>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-cosmic-purple rounded-full flex items-center justify-center">
                    <span className="text-fiery-orange">📞</span>
                  </div>
                  <span className="text-soft-white/80">{authorData.phone}</span>
                </div>
              </div>
              
              <div className="mt-8 pt-6 border-t border-forest-green">
                <p className="text-soft-white/60 text-sm">
                  For speaking engagements, book signings, or just to share how Kareem's journey inspired you — Lonnie would love to hear from you.
                </p>
              </div>
            </div>
            
            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="bg-deep-space/30 rounded-2xl p-8 backdrop-blur-sm">
              <div className="mb-4">
                <label className="block text-soft-white/80 mb-2">Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-lg bg-near-black border border-forest-green focus:border-electric-blue outline-none text-soft-white" />
              </div>
              <div className="mb-4">
                <label className="block text-soft-white/80 mb-2">Email</label>
                <input type="email" className="w-full px-4 py-3 rounded-lg bg-near-black border border-forest-green focus:border-electric-blue outline-none text-soft-white" />
              </div>
              <div className="mb-6">
                <label className="block text-soft-white/80 mb-2">Message</label>
                <textarea rows="4" className="w-full px-4 py-3 rounded-lg bg-near-black border border-forest-green focus:border-electric-blue outline-none text-soft-white"></textarea>
              </div>
              <button type="submit" className="w-full px-6 py-3 bg-fiery-orange text-white rounded-full font-semibold hover:scale-105 transition btn-glow">
                Send Message
              </button>
              {formStatus && <p className="mt-3 text-center text-neon-green text-sm">{formStatus}</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}