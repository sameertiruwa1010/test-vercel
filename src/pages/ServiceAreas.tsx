import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";

const areas = [
  { name: "Toronto", desc: "Downtown, North York, Scarborough, Etobicoke, and all Toronto neighborhoods." },
  { name: "Mississauga", desc: "Port Credit, Streetsville, Meadowvale, Erin Mills, and all Mississauga areas." },
  { name: "Brampton", desc: "Heart Lake, Bramalea, Mount Pleasant, and all Brampton communities." },
  { name: "Oakville", desc: "Old Oakville, Glen Abbey, River Oaks, and surrounding neighborhoods." },
  { name: "Oshawa", desc: "Central Oshawa, Windfields, Northwood, and all Oshawa areas." },
  { name: "Markham", desc: "Unionville, Markham Village, Cornell, and all Markham communities." },
  { name: "Vaughan", desc: "Woodbridge, Maple, Kleinburg, and all Vaughan neighborhoods." },
  { name: "Richmond Hill", desc: "Oak Ridges, Bayview Hill, Mill Pond, and surrounding areas." },
  { name: "Ajax", desc: "Ajax and Pickering communities throughout Durham Region." },
  { name: "Burlington", desc: "Downtown Burlington, Alton Village, and surrounding Halton neighborhoods." },
];

const ServiceAreas = () => (
  <Layout>
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <AnimatedSection>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Service Areas</span>
            <h1 className="font-heading text-3xl md:text-4xl font-bold mt-3 mb-4">
              Serving the Greater Toronto Area
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              We provide professional renovation and construction services across the GTA and surrounding regions.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {areas.map((area, i) => (
            <AnimatedSection key={area.name} delay={i * 0.05} direction="scale">
              <div className="bg-card rounded-xl p-6 shadow-card border border-border/50 h-full">
                <div className="flex items-center gap-3 mb-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  <h2 className="font-heading font-semibold text-lg">{area.name}</h2>
                </div>
                <p className="text-sm text-muted-foreground">{area.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Map */}
        <AnimatedSection>
          <div className="rounded-xl overflow-hidden shadow-card border border-border/50">
            <iframe
              title="MANCHESTER GROUP Service Area"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d369095.06498498425!2d-79.94671049999999!3d43.7181557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4cb90d7c63ba5%3A0x323555502ab4c477!2sToronto%2C%20ON!5e0!3m2!1sen!2sca!4v1700000000000"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </AnimatedSection>

        <AnimatedSection>
          <div className="text-center mt-16">
            <h2 className="font-heading text-2xl font-bold mb-4">Don't see your area?</h2>
            <p className="text-muted-foreground mb-6">We may still be able to help! Contact us to discuss your project location.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact">
                <Button className="bg-primary text-primary-foreground hover:bg-accent gap-2">
                  Contact Us <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href="tel:6478318485">
                <Button variant="outline" className="gap-2">
                  <Phone className="h-4 w-4" /> 647-831-8485
                </Button>
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  </Layout>
);

export default ServiceAreas;
