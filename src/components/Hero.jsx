// src/components/Hero.jsx
import { authorData } from "../data";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 gradient-primary opacity-90 -z-10"></div>
      
      {/* Animated orb effects */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-fiery-orange/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-electric-blue/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      
      <div className="container mx-auto px-6 py-20 text-center z-10">
        {/* Profile Image */}
        <div className="flex justify-center mb-8">
          <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-fiery-orange shadow-lg">
            {authorData.profileImage !== "/profile.png" ? (
              <img src={authorData.profileImage} alt={authorData.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-deep-space to-cosmic-purple flex items-center justify-center">
                <span className="text-5xl font-bold text-soft-white">LT</span>
              </div>
            )}
          </div>
        </div>
        
        {/* Author Name */}
        <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-fiery-orange to-electric-blue bg-clip-text text-transparent">
          {authorData.name}
        </h1>
        
        {/* Tagline */}
        <p className="text-xl md:text-2xl text-soft-white/80 max-w-2xl mx-auto">
          Author • Inventor • Storyteller in the Tradition of the African Griot
        </p>
        
        {/* CTA Buttons */}
        <div className="mt-8 flex gap-4 justify-center flex-wrap">
          <a 
            href="#books" 
            className="px-8 py-3 bg-fiery-orange text-white rounded-full font-semibold transition-all hover:scale-105 btn-glow"
          >
            Explore the Book
          </a>
          <a 
            href="#about" 
            className="px-8 py-3 border border-electric-blue text-electric-blue rounded-full font-semibold hover:bg-electric-blue/10 transition-all"
          >
            Learn More
          </a>
        </div>

        {/* Launch & Go-Live Portal Button */}
        <div className="mt-12 flex justify-center">
          <a
            href="https://buy.stripe.com/7sY5kEdVm6vNfRU8Ey2kw07"
            target="_blank"
            rel="noopener noreferrer"
            className="
              bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500
              text-black text-xl md:text-2xl font-bold py-4 px-8 md:py-6 md:px-12 rounded-full
              shadow-2xl
              transform transition-all duration-300
              hover:scale-105 hover:shadow-yellow-400/50
              animate-pulse
              inline-flex items-center gap-2
            "
          >
            🚀 Launch & Go-Live Portal
          </a>
        </div>
      </div>
    </section>
  );
}