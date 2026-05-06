import { Link } from "react-router-dom";
import { ArrowRight, Shield, Award, Clock, CheckCircle, Star, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { services } from "@/lib/services-data";
import heroImg from "@/assets/hero-kitchen.jpg";
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";

const testimonials = [
  { name: "Sarah M.", location: "Toronto", rating: 5, text: "MANCHESTER GROUP transformed our basement into a beautiful legal apartment. Professional, on-time, and within budget. Highly recommend!" },
  { name: "James K.", location: "Mississauga", rating: 5, text: "Outstanding kitchen renovation! The team was incredibly detail-oriented and the quality of work exceeded our expectations." },
  { name: "Priya S.", location: "Brampton", rating: 5, text: "We had our entire main floor renovated. The team handled everything from permits to final cleanup. Couldn't be happier with the results." },
];

const areas = ["Toronto", "Mississauga", "Brampton", "Oakville", "Oshawa", "Markham", "Vaughan", "Richmond Hill"];

const Index = () => (
  <Layout>
    {/* Hero */}
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImg} alt="Modern kitchen renovation by MANCHESTER GROUP" className="w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/30" />
      </div>
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-2xl">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary-foreground text-sm font-medium mb-6 border border-primary/30">
              Licensed & Insured — Serving the GTA
            </span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold text-background leading-tight mb-6">
              Building Your <span className="text-gradient">Perfect Home</span>
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="text-lg text-background/70 mb-8 max-w-xl leading-relaxed">
              Professional renovation and construction services across the Greater Toronto Area. From legal basements to complete home transformations — built to code, built to last.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.3}>
            <div className="flex flex-wrap gap-4">
              <Link to="/quote-request">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-accent gap-2">
                  Get Free Quote <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-background/30 text-background bg-background/10 hover:bg-background/20 gap-2">
                  <Phone className="h-4 w-4" /> Call Now
                </Button>
              </Link>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.4}>
            <div className="flex flex-wrap gap-6 mt-10">
              {[
                { icon: Shield, label: "Licensed & Insured" },
                { icon: Award, label: "15+ Years Experience" },
                { icon: Clock, label: "On-Time Delivery" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-background/60 text-sm">
                  <Icon className="h-4 w-4 text-primary" /> {label}
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* Services Preview */}
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <AnimatedSection>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Our Services</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mt-3 mb-4">
              Complete Renovation Solutions
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              From basements to rooftops, we deliver professional renovation and construction services tailored to your needs.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.slice(0, 6).map((service, i) => (
            <AnimatedSection key={service.slug} delay={i * 0.08} direction="scale">
              <Link to={`/services/${service.slug}`} className="group block">
                <div className="rounded-xl overflow-hidden bg-card shadow-card hover:shadow-elevated transition-all duration-300 border border-border/50">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.shortTitle}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      width={800}
                      height={600}
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading font-semibold text-lg mb-2 group-hover:text-primary transition-colors">{service.shortTitle}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{service.description}</p>
                    <span className="inline-flex items-center gap-1 text-primary text-sm font-medium mt-3 group-hover:gap-2 transition-all">
                      Learn More <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection>
          <div className="text-center mt-12">
            <Link to="/services">
              <Button variant="outline" size="lg" className="gap-2">
                View All Services <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Why Choose Us */}
    <section className="py-20 lg:py-28 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection direction="left">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Why Choose Us</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mt-3 mb-6">
              Quality Craftsmanship You Can Trust
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              With over 15 years of experience in the GTA construction industry, we've built our reputation on delivering exceptional results, transparent communication, and projects that stand the test of time.
            </p>
            <div className="space-y-4">
              {[
                "Fully licensed and insured professionals",
                "Ontario Building Code compliant construction",
                "Transparent pricing with no hidden costs",
                "Dedicated project manager for every job",
                "Warranty on all workmanship",
                "Clean, respectful job sites",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground/80">{item}</span>
                </div>
              ))}
            </div>
            <Link to="/about" className="mt-8 inline-block">
              <Button className="bg-primary text-primary-foreground hover:bg-accent gap-2">
                About Our Company <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl overflow-hidden shadow-card">
                <img src={portfolio1} alt="Project showcase" className="w-full h-48 object-cover" loading="lazy" width={800} height={600} />
              </div>
              <div className="rounded-xl overflow-hidden shadow-card mt-8">
                <img src={portfolio2} alt="Project showcase" className="w-full h-48 object-cover" loading="lazy" width={800} height={600} />
              </div>
              <div className="col-span-2 grid grid-cols-3 gap-4">
                {[
                  { num: "500+", label: "Projects Completed" },
                  { num: "15+", label: "Years Experience" },
                  { num: "100%", label: "Client Satisfaction" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-background rounded-xl p-4 text-center shadow-soft">
                    <div className="font-heading text-2xl font-bold text-primary">{stat.num}</div>
                    <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <AnimatedSection>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Testimonials</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mt-3 mb-4">What Our Clients Say</h2>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <AnimatedSection key={t.name} delay={i * 0.1} direction="scale">
              <div className="bg-card rounded-xl p-6 shadow-card border border-border/50 h-full flex flex-col">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm text-foreground/80 leading-relaxed flex-1">"{t.text}"</p>
                <div className="mt-4 pt-4 border-t border-border/50">
                  <div className="font-heading font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.location}</div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Service Areas */}
    <section className="py-20 lg:py-28 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        <AnimatedSection>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Service Areas</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mt-3 mb-4">Serving the Greater Toronto Area</h2>
          </div>
        </AnimatedSection>
        <AnimatedSection>
          <div className="flex flex-wrap justify-center gap-3">
            {areas.map((area) => (
              <div key={area} className="flex items-center gap-2 bg-background rounded-full px-5 py-2.5 shadow-soft border border-border/50">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">{area}</span>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20 lg:py-28 bg-hero-gradient">
      <div className="container mx-auto px-4 lg:px-8 text-center">
        <AnimatedSection>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">
            Get a free, no-obligation quote for your renovation project. Our team is ready to bring your vision to life.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button size="lg" variant="secondary" className="gap-2">
                Get Free Quote <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <a href="tel:6478318485">
              <Button size="lg" variant="outline" className="border-background/30 text-background bg-background/10 hover:bg-background/20 gap-2">
                <Phone className="h-4 w-4" /> 647-831-8485
              </Button>
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  </Layout>
);

export default Index;
