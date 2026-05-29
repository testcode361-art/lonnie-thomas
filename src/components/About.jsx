// src/components/About.jsx
import { authorData } from "../data";

export default function About() {
  return (
    <section id="about" className="py-20 bg-dark-green-black/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center">
            About <span className="text-gradient">The Author</span>
          </h2>
          <div className="bg-deep-space/50 backdrop-blur-sm rounded-2xl p-8 border-l-4 border-neon-green">
            <div className="prose prose-invert prose-lg max-w-none">
              {authorData.about.split('\n\n').map((paragraph, idx) => (
                <p key={idx} className="mb-4 text-soft-white/90 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-forest-green">
              <p className="text-neon-green italic">— Lonnie E. Thomas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}