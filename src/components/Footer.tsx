import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo.jpeg";

const Footer = () => (
  <footer className="bg-foreground text-background/80">
    <div className="container mx-auto px-4 py-16 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <Link to="/" className="flex items-center gap-2 mb-4">
            <img src={logo} alt="MANCHESTER GROUP" className="h-10 w-10 brightness-200" width={40} height={40} />
            <div>
              <span className="font-heading text-lg font-bold text-background">MANCHESTER GROUP</span>
              {/* <span className="block text-xs text-background/60 -mt-1">Development</span> */}
            </div>
          </Link>
          <p className="text-sm text-background/60 leading-relaxed">
            Professional renovation & construction services across the Greater Toronto Area. Licensed, insured, and committed to excellence.
          </p>
        </div>

        <div>
          <h3 className="font-heading font-semibold text-background mb-4">Services</h3>
          <ul className="space-y-2">
            {["Legal Basement", "Kitchen Renovation", "Bathroom Renovation", "Flooring", "Framing & Drywall", "Painting"].map((s) => (
              <li key={s}>
                <Link to="/services" className="text-sm text-background/60 hover:text-background transition-colors">{s}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading font-semibold text-background mb-4">Company</h3>
          <ul className="space-y-2">
            {[
              { label: "About Us", path: "/about" },
              { label: "Portfolio", path: "/portfolio" },
              { label: "Testimonials", path: "/testimonials" },
              { label: "Service Areas", path: "/service-areas" },
              { label: "Blog", path: "/blog" },
              { label: "Contact", path: "/contact" },
            ].map((item) => (
              <li key={item.path}>
                <Link to={item.path} className="text-sm text-background/60 hover:text-background transition-colors">{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading font-semibold text-background mb-4">Contact</h3>
          <div className="space-y-3">
            <a href="tel:6478318485" className="flex items-center gap-3 text-sm text-background/60 hover:text-background transition-colors">
              <Phone className="h-4 w-4 shrink-0" /> 647-831-8485
            </a>
            <a href="mailto:info@manchestergroup.ca" className="flex items-center gap-3 text-sm text-background/60 hover:text-background transition-colors">
              <Mail className="h-4 w-4 shrink-0" /> info@manchestergroup.ca
            </a>
            <div className="flex items-start gap-3 text-sm text-background/60">
              <MapPin className="h-4 w-4 shrink-0 mt-0.5" /> Greater Toronto Area, Ontario, Canada
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-background/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-background/40">© {new Date().getFullYear()} MANCHESTER GROUP. All rights reserved.</p>
        <div className="flex gap-6">
          <Link to="/contact" className="text-sm text-background/40 hover:text-background transition-colors">Privacy Policy</Link>
          <Link to="/contact" className="text-sm text-background/40 hover:text-background transition-colors">Terms of Service</Link>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
