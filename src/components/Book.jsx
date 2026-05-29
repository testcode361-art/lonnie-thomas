// src/components/Book.jsx
import { bookData } from "../data";

export default function Book() {
  return (
    <section id="books" className="py-20 gradient-primary">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          Featured <span className="text-gradient">Book</span>
        </h2>
        
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Book Cover */}
            <div className="flex justify-center">
              <div className="relative group">
                <div className="absolute -inset-4 bg-fiery-orange/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all"></div>
                {bookData.coverImage !== "/machine.jpg" ? (
                  <img 
                    src={bookData.coverImage} 
                    alt={bookData.title}
                    className="relative rounded-2xl shadow-2xl w-full max-w-md object-cover"
                  />
                ) : (
                  <div className="relative w-80 h-96 bg-gradient-to-br from-cosmic-purple to-deep-space rounded-2xl shadow-2xl flex flex-col items-center justify-center p-6 text-center border border-fiery-orange/30">
                    <div className="text-5xl mb-4">⏰</div>
                    <h3 className="text-2xl font-bold text-soft-white mb-2">{bookData.title}</h3>
                    <p className="text-electric-blue text-sm">{bookData.subtitle}</p>
                    <div className="mt-6 text-xs text-soft-white/50">Cover Art Placeholder</div>
                  </div>
                )}
              </div>
            </div>
            
            {/* Book Details */}
            <div>
              <h3 className="text-3xl font-bold text-soft-white mb-2">{bookData.title}</h3>
              <p className="text-electric-blue text-xl mb-4">{bookData.subtitle}</p>
              
              <div className="mb-6">
                <h4 className="text-fiery-orange font-semibold mb-2">Key Highlights</h4>
                <ul className="grid grid-cols-1 gap-2">
                  {bookData.keyPoints.map((point, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-soft-white/80">
                      <span className="text-neon-green">✦</span> {point}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="mb-8">
                <p className="text-soft-white/80 leading-relaxed whitespace-pre-line">
                  {bookData.description.substring(0, 400)}...
                </p>
              </div>
              
              <button className="px-8 py-3 bg-fiery-orange text-white rounded-full font-semibold transition-all hover:scale-105 btn-glow">
                Pre-order Now
              </button>
            </div>
          </div>
          
          {/* Full Description */}
          <div className="mt-16 bg-near-black/50 rounded-2xl p-8 backdrop-blur-sm">
            <h4 className="text-2xl font-semibold mb-4 text-electric-blue">Story Preview</h4>
            <p className="text-soft-white/80 leading-relaxed whitespace-pre-line">
              {bookData.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}