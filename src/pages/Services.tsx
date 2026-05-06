import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { services } from "@/lib/services-data";

const Services = () => (
  <Layout>
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <AnimatedSection>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Our Services</span>
            <h1 className="font-heading text-3xl md:text-4xl font-bold mt-3 mb-4">
              Professional Renovation & Construction
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              Explore our full range of renovation and construction services available across the Greater Toronto Area.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <AnimatedSection key={service.slug} delay={i * 0.06} direction="scale">
              <Link to={`/services/${service.slug}`} className="group block h-full">
                <div className="rounded-xl overflow-hidden bg-card shadow-card hover:shadow-elevated transition-all duration-300 border border-border/50 h-full flex flex-col">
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
                  <div className="p-5 flex-1 flex flex-col">
                    <h2 className="font-heading font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                      {service.shortTitle}
                    </h2>
                    <p className="text-sm text-muted-foreground flex-1">{service.description}</p>
                    <span className="inline-flex items-center gap-1 text-primary text-sm font-medium mt-4 group-hover:gap-2 transition-all">
                      Learn More <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Services;
