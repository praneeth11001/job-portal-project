import { Code2, TrendingUp, Palette, Building2, Headphones, HardHat, Heart, GraduationCap } from "lucide-react";

const categories = [
  { name: "Technology", icon: Code2, color: "text-primary bg-primary/10" },
  { name: "Marketing", icon: TrendingUp, color: "text-accent bg-accent/10" },
  { name: "Design", icon: Palette, color: "text-rose-500 bg-rose-50" },
  { name: "Business", icon: Building2, color: "text-primary bg-primary/10" },
  { name: "Customer Service", icon: Headphones, color: "text-primary bg-primary/10" },
  { name: "Construction", icon: HardHat, color: "text-accent bg-accent/10" },
  { name: "Healthcare", icon: Heart, color: "text-rose-400 bg-rose-50" },
  { name: "Education", icon: GraduationCap, color: "text-sky-500 bg-sky-50" },
];

const CategoriesSection = () => (
  <section id="categories" className="py-20 bg-background">
    <div className="container text-center">
      <span className="text-accent font-bold text-sm tracking-widest uppercase">Browse By</span>
      <h2 className="text-3xl md:text-4xl font-extrabold mt-2 mb-3">
        Job <span className="text-primary">Categories</span>
      </h2>
      <p className="text-muted-foreground max-w-md mx-auto mb-12">
        We recruit across diverse industries. Explore the sectors we serve.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map(({ name, icon: Icon, color }) => (
          <div key={name} className="bg-card border border-border rounded-xl p-6 text-left hover:shadow-lg transition-shadow cursor-pointer group">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${color}`}>
              <Icon size={20} />
            </div>
            <span className="font-bold text-sm text-foreground">{name}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default CategoriesSection;
