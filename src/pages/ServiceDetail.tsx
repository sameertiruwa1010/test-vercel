import { useParams, Link, Navigate } from "react-router-dom";
import { ArrowRight, CheckCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { services } from "@/lib/services-data";

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  if (!service) return <Navigate to="/services" replace />;

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={service.image} alt={service.title} className="w-full h-full object-cover" width={800} height={600} />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
        </div>
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <AnimatedSection>
            <div className="max-w-2xl">
              <Link to="/services" className="text-background/60 text-sm hover:text-background transition-colors mb-4 inline-block">
                ← Back to Services
              </Link>
              <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-background mb-4">
                {service.shortTitle}
              </h1>
              <p className="text-background/70 text-lg leading-relaxed mb-8">{service.longDescription}</p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact">
                  <Button size="lg" className="bg-primary text-primary-foreground hover:bg-accent gap-2">
                    Get Free Quote <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <a href="tel:6478318485">
                  <Button size="lg" variant="outline" className="border-background/30 text-background hover:bg-background/10 gap-2">
                    <Phone className="h-4 w-4" /> Call Now
                  </Button>
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <AnimatedSection direction="left">
              <h2 className="font-heading text-2xl md:text-3xl font-bold mb-8">Key Benefits</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {service.benefits.map((b) => (
                  <div key={b} className="flex items-start gap-3 p-4 rounded-lg bg-card border border-border/50">
                    <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">{b}</span>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <h2 className="font-heading text-2xl md:text-3xl font-bold mb-8">Our Process</h2>
              <div className="space-y-6">
                {service.process.map((p) => (
                  <div key={p.step} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold text-sm">
                      {p.step}
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold mb-1">{p.title}</h3>
                      <p className="text-sm text-muted-foreground">{p.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 bg-hero-gradient">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="font-heading text-3xl font-bold text-primary-foreground mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">
              Contact us today for a free consultation and quote on your {service.shortTitle.toLowerCase()} project.
            </p>
            <Link to="/contact">
              <Button size="lg" variant="secondary" className="gap-2">
                Request a Quote <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default ServiceDetail;
