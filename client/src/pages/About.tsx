import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate text blocks on scroll
      const textBlocks = document.querySelectorAll(".animate-text");
      textBlocks.forEach((block) => {
        gsap.fromTo(
          block,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: block,
              start: "top 85%",
            },
          }
        );
      });
      
      // Animate image reveal
      gsap.fromTo(".about-image-reveal",
        { scale: 1.1, opacity: 0.5 },
        { 
          scale: 1, 
          opacity: 1, 
          duration: 1.5, 
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".about-image-reveal",
            start: "top 80%",
            end: "bottom top",
            scrub: true
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="pt-32 pb-20 px-6 md:px-12 max-w-[1920px] mx-auto min-h-screen">
      
      {/* Header */}
      <div className="mb-24 md:mb-40">
        <h1 className="text-6xl md:text-9xl font-display text-white mb-8 animate-text mix-blend-difference">
          THE STUDIO
        </h1>
        <div className="w-full h-[1px] bg-white/20 animate-text" />
      </div>

      {/* Content Section 1 */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-32">
        <div className="md:col-span-4 animate-text">
          <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase block mb-4">Origins</span>
          <h2 className="text-3xl md:text-4xl font-serif text-white">
            Born from a passion for the unseen.
          </h2>
        </div>
        <div className="md:col-span-8 md:pl-12">
          <p className="text-muted-foreground text-lg md:text-xl font-light leading-relaxed mb-8 animate-text">
            Lumina Studios was established with a singular vision: to produce cinema that transcends entertainment and becomes experience. We believe that true storytelling lies in the shadows, in the silence between dialogue, and in the meticulous composition of every frame.
          </p>
          <p className="text-muted-foreground text-lg md:text-xl font-light leading-relaxed animate-text">
            From our humble beginnings in independent short films to our current status as a global production house, our commitment to artistic integrity has never wavered. We don't just make movies; we craft legacies.
          </p>
        </div>
      </div>

      {/* Image Breaker */}
      <div className="w-full h-[60vh] bg-neutral-900 mb-32 overflow-hidden relative about-image-reveal">
         <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent z-10" />
         {/* Using a solid color fallback if image fails, but ideally this is an image */}
         <div className="w-full h-full bg-neutral-800 flex items-center justify-center">
            <span className="text-white/10 font-display text-9xl">LUMINA</span>
         </div>
      </div>

      {/* Content Section 2 */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
        <div className="md:col-span-4 animate-text order-2 md:order-1">
           <div className="bg-neutral-900/50 p-8 border border-white/5 backdrop-blur-sm">
              <h3 className="text-xl font-serif text-white mb-4">Our Core Values</h3>
              <ul className="space-y-4 text-sm font-light text-muted-foreground">
                <li className="flex items-center"><ArrowRight className="w-4 h-4 text-primary mr-2" /> Uncompromising Vision</li>
                <li className="flex items-center"><ArrowRight className="w-4 h-4 text-primary mr-2" /> Technical Mastery</li>
                <li className="flex items-center"><ArrowRight className="w-4 h-4 text-primary mr-2" /> Emotional Resonance</li>
                <li className="flex items-center"><ArrowRight className="w-4 h-4 text-primary mr-2" /> Global Perspective</li>
              </ul>
           </div>
        </div>
        <div className="md:col-span-8 animate-text order-1 md:order-2">
          <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase block mb-4">Philosophy</span>
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-8">
            The Art of Immersion
          </h2>
          <p className="text-muted-foreground text-lg font-light leading-relaxed">
            We approach every project as a unique universe waiting to be discovered. Our production process is deeply collaborative, merging the raw energy of independent filmmaking with the polish and scale of major studio productions. We invest heavily in pre-production, visual development, and sound design to ensure that by the time cameras roll, the world we are capturing feels fully realized.
          </p>
        </div>
      </div>
    </div>
  );
}
