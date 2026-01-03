import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import directorImg from "@assets/generated_images/cinematic_portrait_of_film_director.png";

gsap.registerPlugin(ScrollTrigger);

const directors = [
  { 
    id: 1, 
    name: "Elena Kovic", 
    role: "Director / Writer",
    bio: "Known for her atmospheric lighting and psychological depth, Elena has won the Palme d'Or twice."
  },
  { 
    id: 2, 
    name: "Marcus Thorne", 
    role: "Cinematographer",
    bio: "A master of visual storytelling, Marcus brings a painterly quality to every frame he captures."
  },
  { 
    id: 3, 
    name: "Sarah Jenkins", 
    role: "Executive Producer",
    bio: "The driving force behind Lumina's boldest projects, Sarah ensures creative vision meets execution."
  },
  { 
    id: 4, 
    name: "David Chen", 
    role: "Sound Designer",
    bio: "David believes sound is 50% of the experience, crafting immersive sonic landscapes."
  },
];

export function Directors() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const rows = document.querySelectorAll(".director-row");
      rows.forEach((row, i) => {
        gsap.fromTo(
          row,
          { x: i % 2 === 0 ? -50 : 50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 85%",
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="pt-32 pb-20 px-6 md:px-12 max-w-[1920px] mx-auto min-h-screen">
      <div className="mb-24">
        <h1 className="text-6xl md:text-9xl font-display text-white mb-6">TALENT</h1>
        <p className="text-muted-foreground text-xl max-w-2xl font-light">
          The visionaries behind the lens.
        </p>
      </div>

      <div className="space-y-24 md:space-y-32">
        {directors.map((person, index) => (
          <div key={person.id} className={`director-row flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}>
            <div className="w-full md:w-5/12 aspect-[4/5] bg-neutral-900 relative overflow-hidden group">
               <div className="absolute inset-0 bg-primary/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity z-10" />
               <img 
                 src={directorImg} 
                 alt={person.name} 
                 className="w-full h-full object-cover grayscale contrast-125 transition-transform duration-700 group-hover:scale-105"
               />
            </div>
            <div className="w-full md:w-7/12">
               <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase block mb-2">{person.role}</span>
               <h2 className="text-5xl md:text-7xl font-serif text-white mb-6">{person.name}</h2>
               <p className="text-muted-foreground text-lg md:text-xl font-light max-w-lg leading-relaxed">
                 {person.bio}
               </p>
               <button className="mt-8 text-white text-sm uppercase tracking-[0.2em] border-b border-white pb-1 hover:text-primary hover:border-primary transition-colors">
                 Full Profile
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
