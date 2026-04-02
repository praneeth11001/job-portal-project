import { Send, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => (
  <section className="py-20 bg-secondary">
    <div className="container">
      <div className="rounded-2xl p-10 md:p-16 text-center text-primary-foreground" style={{ background: "var(--gradient-cta)" }}>
        <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
          Ready to Start Your Journey?
        </h2>
        <p className="text-primary-foreground/80 max-w-lg mx-auto mb-8">
          Join thousands of professionals who found their dream career through Shnoor International.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
          <div className="flex items-center gap-2 flex-1 bg-primary-foreground/20 backdrop-blur rounded-lg px-4 py-3">
            <Send size={16} className="text-primary-foreground/60" />
            <input type="email" placeholder="Enter your email..." className="bg-transparent outline-none text-sm text-primary-foreground placeholder:text-primary-foreground/50 w-full" />
          </div>
          <Link to="/register" className="bg-card text-foreground px-6 py-3 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2">
            Get Started <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  </section>
);

export default CTASection;
