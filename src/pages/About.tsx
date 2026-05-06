import { Link } from "react-router-dom";
import { ArrowRight, Shield, Users, Award, Target, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import teamImg from "@/assets/about-team.jpg";

const About = () => (
  <Layout>
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection direction="left">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">About Us</span>
            <h1 className="font-heading text-3xl md:text-4xl font-bold mt-3 mb-6">
              Building Excellence Since 2009
            </h1>
            <p className="text-muted-foreground leading-relaxed mb-4">
              MANCHESTER GROUP has been delivering premium renovation and construction services across the Greater Toronto Area for over 15 years. What started as a small team with a passion for quality craftsmanship has grown into one of the GTA's most trusted renovation companies.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              We believe every home deserves expert attention to detail, transparent communication, and construction that meets the highest standards of Ontario Building Code compliance.
            </p>
            <Link to="/contact">
              <Button className="bg-primary text-primary-foreground hover:bg-accent gap-2">
                Start Your Project <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </AnimatedSection>
          <AnimatedSection direction="right">
            <div className="rounded-2xl overflow-hidden shadow-elevated">
              <img src={teamImg} alt="MANCHESTER GROUP team" className="w-full h-auto" loading="lazy" width={1200} height={800} />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="py-20 lg:py-28 bg-card">
      <div className="container mx-auto px-4 lg:px-8">
        <AnimatedSection>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
          </div>
        </AnimatedSection>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Shield, title: "Integrity", desc: "Honest, transparent communication and fair pricing on every project." },
            { icon: Award, title: "Quality", desc: "We never cut corners. Every detail is executed with precision and care." },
            { icon: Users, title: "Teamwork", desc: "Our skilled tradespeople collaborate to deliver seamless results." },
            { icon: Target, title: "Excellence", desc: "We strive to exceed expectations on every single project." },
          ].map((v, i) => (
            <AnimatedSection key={v.title} delay={i * 0.1} direction="scale">
              <div className="bg-background rounded-xl p-6 shadow-card border border-border/50 text-center h-full">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary mb-4">
                  <v.icon className="h-6 w-6" />
                </div>
                <h3 className="font-heading font-semibold mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Trust Signals */}
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
        <AnimatedSection>
          <h2 className="font-heading text-3xl font-bold text-center mb-12">Why Homeowners Trust Us</h2>
        </AnimatedSection>
        <div className="space-y-4">
          {[
            "Fully licensed and insured for all renovation work in Ontario",
            "All projects meet Ontario Building Code requirements",
            "Dedicated project managers for clear communication",
            "Comprehensive warranties on all workmanship",
            "Clean, organized, and respectful job sites",
            "Transparent, detailed quotes with no hidden fees",
            "Strong relationships with local permit offices",
            "Professional team of skilled tradespeople",
          ].map((item, i) => (
            <AnimatedSection key={item} delay={i * 0.05}>
              <div className="flex items-start gap-3 p-4 rounded-lg bg-card border border-border/50">
                <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm">{item}</span>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default About;
