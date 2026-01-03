import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import heroBg from "@assets/generated_images/cinematic_dark_movie_studio_background.png";
import { ArrowDown } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const videoSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // Hero Entry Animation
    tl.fromTo(
      textRef.current?.children || [],
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.5,
        stagger: 0.2,
        ease: "power3.out",
        delay: 0.5,
      }
    );

    // Parallax Effect for Hero
    if (heroRef.current) {
      gsap.to(heroRef.current, {
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
        y: "30%",
        ease: "none",
      });
    }

    // Video Section Reveal
    if (videoSectionRef.current) {
       gsap.fromTo(videoSectionRef.current, 
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: videoSectionRef.current,
            start: "top 80%",
            end: "bottom top",
            toggleActions: "play none none reverse"
          }
        }
       );
    }
  }, []);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div 
          ref={heroRef}
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="absolute inset-0 bg-black/60 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-20" />
        </div>

        <div ref={textRef} className="relative z-30 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
          <h2 className="text-primary text-sm md:text-base font-bold tracking-[0.3em] uppercase mb-4 md:mb-6">
            Lumina Studios Presents
          </h2>
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-display font-medium text-white tracking-tight leading-[1.1] mb-8 mix-blend-overlay">
            STORIES THAT<br />ECHO FOREVER
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl font-light tracking-wide leading-relaxed mb-12">
            We craft immersive cinematic universes that challenge perception and ignite imagination.
          </p>
          <div className="flex gap-6">
            <button className="px-8 py-4 bg-white text-black font-bold text-xs tracking-[0.2em] uppercase hover:bg-primary hover:text-black transition-colors duration-300">
              Show Reel
            </button>
            <button className="px-8 py-4 border border-white/20 text-white font-bold text-xs tracking-[0.2em] uppercase hover:bg-white/10 transition-colors duration-300 backdrop-blur-sm">
              View Projects
            </button>
          </div>
        </div>
        
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-30 animate-bounce">
            <ArrowDown className="text-white/50 w-6 h-6" />
        </div>
      </section>

      {/* Intro / Statement Section */}
      <section className="py-24 md:py-40 px-6 md:px-12 bg-background relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
           <div>
             <span className="block text-primary text-xs font-bold tracking-[0.2em] uppercase mb-6">The Vision</span>
             <h2 className="text-4xl md:text-6xl font-serif text-white leading-tight mb-8">
               Artistry meets <br/><span className="italic text-muted-foreground">Technical Excellence</span>.
             </h2>
             <p className="text-muted-foreground text-lg font-light leading-relaxed mb-8">
               Founded on the belief that every frame matters, Lumina Studios pushes the boundaries of visual storytelling. From independent art-house films to large-scale blockbusters, we bring a distinct visual language to every project.
             </p>
             <a href="/about" className="inline-flex items-center text-white text-sm tracking-[0.2em] uppercase hover:text-primary transition-colors group">
               Read Our Story
               <span className="ml-2 w-8 h-[1px] bg-white group-hover:bg-primary transition-colors"></span>
             </a>
           </div>
           <div className="relative">
             <div className="aspect-[3/4] md:aspect-[4/5] bg-neutral-900 overflow-hidden relative group">
                {/* Placeholder for About Image - could generate another one later */}
                <div className="absolute inset-0 bg-neutral-800 animate-pulse" /> 
                <div className="absolute inset-0 border border-white/10 m-4 z-20" />
             </div>
           </div>
        </div>
      </section>

      {/* Featured Video Section (Placeholder) */}
      <section ref={videoSectionRef} className="py-20 px-6 md:px-12 bg-neutral-900/30">
        <div className="max-w-[1920px] mx-auto">
           <div className="flex justify-between items-end mb-12">
             <h3 className="text-3xl md:text-5xl font-display text-white">Latest Release</h3>
             <span className="text-xs font-mono text-primary">2025 • SCI-FI / DRAMA</span>
           </div>
           <div className="aspect-video w-full bg-black relative overflow-hidden group cursor-pointer">
              <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="w-20 h-20 rounded-full border border-white/30 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                   <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1" />
                </div>
              </div>
              <img 
                src={heroBg} 
                alt="Latest release thumbnail" 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700 scale-100 group-hover:scale-105 transform"
              />
           </div>
        </div>
      </section>
    </div>
  );
}
