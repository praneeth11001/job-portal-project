import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const links = ["Jobs", "Categories", "About Us", "Contact"];

  return (
    <nav className="sticky top-0 z-50 bg-card border-b border-border">
      <div className="container flex items-center justify-between h-16">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
            S
          </div>
          <div className="leading-tight">
            <span className="font-bold text-foreground text-sm tracking-wide">SHNOOR</span>
            <br />
            <span className="text-muted-foreground text-xs tracking-widest">INTERNATIONAL LLC</span>
          </div>
        </div>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase().replace(" ", "-")}`} className="text-sm font-medium text-foreground hover:text-primary transition-colors">
              {l}
            </a>
          ))}
          <Link to="/login" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Login
          </Link>
          <Link to="/register" className="bg-primary text-primary-foreground px-5 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">
            Register
          </Link>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-border bg-card px-6 pb-4 space-y-3">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase().replace(" ", "-")}`} className="block text-sm font-medium text-foreground py-2">
              {l}
            </a>
          ))}
          <Link to="/login" className="block text-sm font-medium text-foreground py-2" onClick={() => setOpen(false)}>
            Login
          </Link>
          <Link to="/register" className="block w-full bg-primary text-primary-foreground px-5 py-2 rounded-lg text-sm font-semibold text-center" onClick={() => setOpen(false)}>
            Register
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
