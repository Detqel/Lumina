export function Footer() {
  return (
    <footer className="bg-black text-muted-foreground py-20 px-6 md:px-12 border-t border-white/10">
      <div className="max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <h3 className="text-2xl font-display text-foreground tracking-widest uppercase">Lumina</h3>
          <p className="text-sm font-light leading-relaxed max-w-xs">
            Crafting immersive cinematic experiences that resonate across the globe.
            Award-winning storytelling at scale.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest text-foreground mb-6">Explore</h4>
          <ul className="space-y-3 text-sm font-light">
            <li><a href="/about" className="hover:text-primary transition-colors">The Studio</a></li>
            <li><a href="/filmography" className="hover:text-primary transition-colors">Films</a></li>
            <li><a href="/directors" className="hover:text-primary transition-colors">Talent</a></li>
            <li><a href="/awards" className="hover:text-primary transition-colors">Awards</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest text-foreground mb-6">Social</h4>
          <ul className="space-y-3 text-sm font-light">
            <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Twitter</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Vimeo</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">LinkedIn</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest text-foreground mb-6">Contact</h4>
          <p className="text-sm font-light mb-2">hello@luminastudios.com</p>
          <p className="text-sm font-light">+1 (555) 000-0000</p>
          <div className="mt-6">
             <a href="/contact" className="inline-block border border-white/20 px-6 py-2 text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300">
               Get in Touch
             </a>
          </div>
        </div>
      </div>
      
      <div className="max-w-[1920px] mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs font-light opacity-50">
        <p>&copy; 2026 Lumina Studios. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-foreground">Privacy Policy</a>
          <a href="#" className="hover:text-foreground">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
