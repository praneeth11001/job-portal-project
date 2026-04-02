const Footer = () => (
  <footer id="contact" className="bg-foreground text-primary-foreground/70 pt-16 pb-8">
    <div className="container">
      <div className="grid md:grid-cols-4 gap-10 mb-12">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-sm">S</div>
            <span className="font-bold text-primary-foreground text-sm">SHNOOR</span>
          </div>
          <p className="text-sm leading-relaxed">
            Bridging talent with global opportunities. Your trusted partner in international recruitment.
          </p>
        </div>

        {[
          { title: "For Candidates", links: ["Browse Jobs", "Career Resources", "Resume Tips"] },
          { title: "For Employers", links: ["Post a Job", "Browse Candidates", "Pricing Plans"] },
          { title: "Company", links: ["About Us", "Contact", "Privacy Policy", "Terms of Service"] },
        ].map(({ title, links }) => (
          <div key={title}>
            <h4 className="font-bold text-primary-foreground text-sm mb-4">{title}</h4>
            <ul className="space-y-2">
              {links.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm hover:text-primary-foreground transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-primary-foreground/10 pt-6 text-center text-xs">
        © {new Date().getFullYear()} Shnoor International LLC. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
