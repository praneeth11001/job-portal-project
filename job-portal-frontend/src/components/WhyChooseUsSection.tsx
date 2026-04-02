import { Globe, ShieldCheck, Zap, Users, CheckSquare } from "lucide-react";

const features = [
  { icon: Globe, title: "Global Reach", desc: "Connect with employers and talent from across the Middle East, Asia, and beyond." },
  { icon: ShieldCheck, title: "Verified Companies", desc: "Every employer on our platform is vetted to ensure a safe hiring experience." },
  { icon: Zap, title: "Fast Matching", desc: "Our smart algorithm matches your skills with the best-fit roles instantly." },
  { icon: Users, title: "Dedicated Support", desc: "Get personalized career guidance from our expert recruitment team." },
];

const promises = [
  "Transparent hiring process",
  "End-to-end recruitment support",
  "Industry-specific expertise",
  "Compliance with international standards",
];

const WhyChooseUsSection = () => (
  <section id="about-us" className="py-20 bg-background">
    <div className="container">
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <span className="text-accent font-bold text-sm tracking-widest uppercase">Why Choose Us</span>
          <h2 className="text-3xl md:text-4xl font-extrabold mt-2 mb-3">
            Building Careers,<br />
            <span className="text-primary">Connecting Futures</span>
          </h2>
          <p className="text-muted-foreground mb-10 max-w-lg">
            Shnoor International LLC is dedicated to bridging the gap between talent and opportunity. With years of experience in international recruitment, we help professionals find their ideal career path while assisting companies in building world-class teams.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-card border border-border rounded-xl p-5">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <Icon size={20} className="text-primary" />
                </div>
                <h4 className="font-bold text-sm text-foreground mb-1">{title}</h4>
                <p className="text-muted-foreground text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl p-8 md:p-10 text-primary-foreground" style={{ background: "var(--gradient-cta)" }}>
          <h3 className="text-2xl font-extrabold mb-4">Our Promise</h3>
          <p className="text-primary-foreground/80 mb-6">
            We are committed to providing transparent, efficient, and personalized recruitment services that connect the right talent with the right opportunity — every time.
          </p>
          <ul className="space-y-3">
            {promises.map((p) => (
              <li key={p} className="flex items-center gap-3 text-sm">
                <CheckSquare size={18} className="text-primary-foreground shrink-0" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

export default WhyChooseUsSection;
