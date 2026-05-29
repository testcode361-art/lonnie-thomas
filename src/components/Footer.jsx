// src/components/Footer.jsx
import { authorData } from "../data";

export default function Footer() {
  return (
    <footer className="bg-dark-green-black border-t border-forest-green py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-gradient">{authorData.name}</h3>
            <p className="text-soft-white/50 text-sm">Storyteller • Griot • Inventor</p>
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="text-soft-white/60 hover:text-electric-blue transition">Twitter</a>
            <a href="#" className="text-soft-white/60 hover:text-electric-blue transition">Instagram</a>
            <a href="#" className="text-soft-white/60 hover:text-electric-blue transition">Goodreads</a>
          </div>
          
          <div className="text-soft-white/40 text-sm">
            © {new Date().getFullYear()} Lonnie Thomas. All rights reserved.
          </div>
        </div>
        
        <div className="mt-8 text-center text-soft-white/30 text-xs">
          <p>"Whatever the mind can conceive, it can also achieve." — Ken Norton</p>
        </div>
      </div>
    </footer>
  );
}