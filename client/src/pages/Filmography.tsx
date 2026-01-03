import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import posterImg from "@assets/generated_images/cinematic_film_poster_abstract_sci-fi.png";

gsap.registerPlugin(ScrollTrigger);

const films = [
  { id: 1, title: "The Void Between", year: "2025", genre: "Sci-Fi", director: "Elena Kovic" },
  { id: 2, title: "Echoes of Silence", year: "2024", genre: "Drama", director: "Marcus Thorne" },
  { id: 3, title: "Neon Horizon", year: "2024", genre: "Cyberpunk", director: "Sarah Jenkins" },
  { id: 4, title: "The Last Archive", year: "2023", genre: "Thriller", director: "David Chen" },
  { id: 5, title: "Velvet Night", year: "2023", genre: "Noir", director: "Elena Kovic" },
  { id: 6, title: "Aether", year: "2022", genre: "Fantasy", director: "James Wilson" },
];

export function Filmography() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".film-card",
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".film-grid",
            start: "top 80%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="pt-32 pb-20 px-6 md:px-12 max-w-[1920px] mx-auto min-h-screen">
      <div className="mb-24">
        <h1 className="text-6xl md:text-9xl font-display text-white mb-6">FILMOGRAPHY</h1>
        <p className="text-muted-foreground text-xl max-w-2xl font-light">
          A collection of our proudest moments captured in light and shadow.
        </p>
      </div>

      <div className="film-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        {films.map((film) => (
          <div key={film.id} className="film-card group cursor-pointer">
            <div className="aspect-[2/3] overflow-hidden bg-neutral-900 relative mb-6">
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex items-center justify-center">
                 <span className="text-white border border-white/30 px-6 py-2 uppercase tracking-widest text-xs backdrop-blur-md hover:bg-white hover:text-black transition-all">
                   View Project
                 </span>
              </div>
              <img 
                src={posterImg} 
                alt={film.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100 grayscale group-hover:grayscale-0"
              />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-display text-white mb-1 group-hover:text-primary transition-colors">{film.title}</h3>
                <p className="text-sm text-muted-foreground font-mono">{film.director}</p>
              </div>
              <div className="text-right">
                <span className="block text-xs font-bold text-white mb-1">{film.year}</span>
                <span className="block text-[10px] uppercase tracking-wider text-muted-foreground border border-white/10 px-2 py-1 rounded-full">
                  {film.genre}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
