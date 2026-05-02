import logo from "@/assets/packetvision-logo.png";

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5 mb-4">
            <img src={logo} alt="PacketVision" className="h-8 w-8 object-contain" />
            <span className="font-display text-lg font-bold">
              Packet<span className="text-primary">Vision</span>
            </span>
          </div>
          <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
            Develop Today. Deploy Tomorrow. Grow Beyond. — A boutique software
            studio building web, mobile, and growth infrastructure for ambitious teams.
          </p>
        </div>
        <div>
          <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">Explore</div>
          <ul className="space-y-2 text-sm">
            <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
            <li><a href="#tech" className="hover:text-primary transition-colors">Tech Stack</a></li>
            <li><a href="#team" className="hover:text-primary transition-colors">Team</a></li>
            <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
          </ul>
        </div>
        <div>
          <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">Get in touch</div>
          <ul className="space-y-2 text-sm">
            <li>hello@packetvision.dev</li>
            <li>+91 00000 00000</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground font-mono">
          <span>© {new Date().getFullYear()} PacketVision. All rights reserved.</span>
          <div className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-brand-green animate-pulse" />
            <span className="uppercase tracking-widest">Systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
