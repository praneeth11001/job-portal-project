import { Briefcase, Search } from "lucide-react";

const JobListingsSection = () => (
  <section id="jobs" className="py-20 bg-secondary">
    <div className="container text-center">
      <span className="text-accent font-bold text-sm tracking-widest uppercase">Opportunities</span>
      <h2 className="text-3xl md:text-4xl font-extrabold mt-2 mb-3">
        Job <span className="text-primary">Listings</span>
      </h2>
      <p className="text-muted-foreground max-w-lg mx-auto mb-12">
        Job openings will appear here as employers post new positions. Check back soon!
      </p>

      <div className="bg-card rounded-2xl border border-border max-w-2xl mx-auto py-16 px-8">
        <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
          <Briefcase size={24} className="text-primary" />
        </div>
        <h3 className="font-bold text-lg text-foreground mb-2">No openings yet</h3>
        <p className="text-muted-foreground text-sm max-w-sm mx-auto mb-6">
          We're just getting started. Job listings will be posted here by employers soon. Stay tuned!
        </p>
        <button className="inline-flex items-center gap-2 border border-primary text-primary px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors">
          <Search size={16} />
          Notify me when jobs are posted
        </button>
      </div>
    </div>
  </section>
);

export default JobListingsSection;
