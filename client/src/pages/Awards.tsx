import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import awardImg from "@assets/generated_images/cinematic_film_awards_trophy_abstract.png";

gsap.registerPlugin(ScrollTrigger);

const awards = [
  { year: "2025", festival: "Cannes Film Festival", award: "Palme d'Or", film: "The Void Between" },
  { year: "2025", festival: "Sundance", award: "Grand Jury Prize", film: "The Void Between" },
  { year: "2024", festival: "Venice Film Festival", award: "Golden Lion", film: "Echoes of Silence" },
  { year: "2024", festival: "Academy Awards", award: "Best Cinematography", film: "Echoes of Silence" },
  { year: "2023", festival: "Berlin International Film Festival", award: "Golden Bear", film: "Velvet Night" },
  { year: "2023", festival: "BAFTA", award: "Best Director", film: "Velvet Night" },
  { year: "2022", festival: "Toronto International Film Festival", award: "People's Choice", film: "Aether" },
];

export function Awards() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".award-item",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".awards-list",
            start: "top 80%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="pt-32 pb-20 px-6 md:px-12 max-w-[1920px] mx-auto min-h-screen">
       <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-24">
         <div>
            <h1 className="text-6xl md:text-9xl font-display text-white mb-6">AWARDS</h1>
            <p className="text-muted-foreground text-xl max-w-lg font-light">
              Recognition for excellence in cinematic storytelling and technical achievement.
            </p>
         </div>
         <div className="relative h-[400px] md:h-auto overflow-hidden rounded-sm">
             <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10" />
             <img src={awardImg} alt="Awards Trophy" className="w-full h-full object-cover opacity-80" />
         </div>
       </div>

       <div className="awards-list border-t border-white/10">
         {awards.map((item, index) => (
           <div key={index} className="award-item grid grid-cols-1 md:grid-cols-12 py-8 border-b border-white/10 hover:bg-white/5 transition-colors group">
             <div className="md:col-span-2 text-muted-foreground font-mono text-sm">{item.year}</div>
             <div className="md:col-span-4 text-white font-bold uppercase tracking-wider text-lg mb-2 md:mb-0">{item.festival}</div>
             <div className="md:col-span-3 text-primary font-serif italic text-xl mb-1 md:mb-0">{item.award}</div>
             <div className="md:col-span-3 text-right text-muted-foreground font-light group-hover:text-white transition-colors">{item.film}</div>
           </div>
         ))}
       </div>

       <div className="mt-24 text-center">
         <h3 className="text-2xl font-serif text-white mb-8">Press Coverage</h3>
         <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Simple Text Logos for Press */}
            <span className="text-2xl font-display tracking-widest">VARIETY</span>
            <span className="text-2xl font-display tracking-widest">The Hollywood Reporter</span>
            <span className="text-2xl font-display tracking-widest">INDIEWIRE</span>
            <span className="text-2xl font-display tracking-widest">DEADLINE</span>
         </div>
       </div>
    </div>
  );
}
