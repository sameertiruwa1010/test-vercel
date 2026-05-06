import { Link } from "react-router-dom";
import { Star, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";

const reviews = [
  { name: "Sarah M.", location: "Toronto", rating: 5, text: "MANCHESTER GROUP transformed our basement into a beautiful legal apartment. Professional, on-time, and within budget. Highly recommend!", service: "Legal Basement" },
  { name: "James K.", location: "Mississauga", rating: 5, text: "Outstanding kitchen renovation! The team was incredibly detail-oriented and the quality of work exceeded our expectations. Our kitchen is now the heart of our home.", service: "Kitchen Renovation" },
  { name: "Priya S.", location: "Brampton", rating: 5, text: "We had our entire main floor renovated. The team handled everything from permits to final cleanup. Couldn't be happier with the results.", service: "General Renovation" },
  { name: "Michael R.", location: "Oakville", rating: 5, text: "The bathroom renovation was flawless. Walk-in shower, heated floors, and beautiful tile work. The team was respectful of our home and cleaned up every day.", service: "Bathroom Renovation" },
  { name: "Linda T.", location: "Vaughan", rating: 5, text: "We needed a separate entrance for our basement apartment. The team handled everything including permits and inspections. Very professional.", service: "Separate Entrance" },
  { name: "David W.", location: "Markham", rating: 5, text: "Great experience from start to finish. The hardwood floors look amazing and were installed quickly. Would definitely use them again.", service: "Flooring" },
  { name: "Aisha N.", location: "Richmond Hill", rating: 5, text: "Hired them for a house addition. The integration with our existing home was seamless. It looks like it was always part of the original design.", service: "House Additions" },
  { name: "Robert C.", location: "Oshawa", rating: 5, text: "Built us a beautiful cedar deck and privacy fence. Quality materials and expert craftsmanship. Our backyard is now our favorite room.", service: "Fence & Deck" },
  { name: "Jennifer L.", location: "Ajax", rating: 5, text: "The painting crew was fast, clean, and the colors look perfect. They even helped us choose the right shades. Very professional team.", service: "Painting" },
];

const Testimonials = () => (
  <Layout>
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <AnimatedSection>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Testimonials</span>
            <h1 className="font-heading text-3xl md:text-4xl font-bold mt-3 mb-4">What Our Clients Say</h1>
            <p className="text-muted-foreground">Real reviews from real homeowners across the Greater Toronto Area.</p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <AnimatedSection key={r.name} delay={i * 0.06} direction="scale">
              <div className="bg-card rounded-xl p-6 shadow-card border border-border/50 h-full flex flex-col">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: r.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed flex-1">"{r.text}"</p>
                <div className="mt-4 pt-4 border-t border-border/50 flex items-center justify-between">
                  <div>
                    <div className="font-heading font-semibold text-sm">{r.name}</div>
                    <div className="text-xs text-muted-foreground">{r.location}</div>
                  </div>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full font-medium">{r.service}</span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection>
          <div className="text-center mt-16">
            <Link to="/contact">
              <Button className="bg-primary text-primary-foreground hover:bg-accent gap-2">
                Start Your Project <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  </Layout>
);

export default Testimonials;
