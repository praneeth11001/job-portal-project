import { Search, MapPin } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => (
  <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
    <img src={heroBg} alt="Professional team in modern office" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
    <div className="absolute inset-0 bg-foreground/60" />

    <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
      <span className="inline-flex items-center gap-2 bg-primary/80 text-primary-foreground text-sm font-medium px-4 py-1.5 rounded-full mb-6">
        🌴 Your Career Paradise Awaits
      </span>

      <h1 className="text-4xl md:text-6xl font-extrabold text-primary-foreground leading-tight mb-4">
        Find Your <span className="text-accent">Dream Job</span> With Us
      </h1>

      <p className="text-primary-foreground/80 text-base md:text-lg max-w-xl mx-auto mb-8">
        Explore thousands of career opportunities across the globe with Shnoor International LLC — where talent meets opportunity.
      </p>

      <div className="bg-card rounded-xl p-2 flex flex-col md:flex-row gap-2 max-w-2xl mx-auto shadow-xl">
        <div className="flex items-center gap-2 flex-1 px-4 py-3 bg-secondary rounded-lg">
          <Search size={18} className="text-muted-foreground" />
          <input type="text" placeholder="Job title or keyword..." className="bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground w-full" />
        </div>
        <div className="flex items-center gap-2 flex-1 px-4 py-3 bg-secondary rounded-lg">
          <MapPin size={18} className="text-muted-foreground" />
          <input type="text" placeholder="Location..." className="bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground w-full" />
        </div>
        <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity whitespace-nowrap">
          Search
        </button>
      </div>
    </div>
  </section>
);

export default HeroSection;
