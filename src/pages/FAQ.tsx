import { ChevronDown, HelpCircle } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";

const faqs = [
  {
    question: "How long does a typical renovation project take?",
    answer: "Project timelines vary depending on the scope and complexity. A kitchen renovation typically takes 2-4 weeks, while a full basement conversion can take 4-8 weeks. We'll provide a detailed timeline during your consultation and keep you updated throughout the process."
  },
  {
    question: "Do you provide free estimates and consultations?",
    answer: "Yes! We offer free, no-obligation consultations and detailed project estimates. Our team will visit your property, assess your needs, and provide a comprehensive quote with transparent pricing."
  },
  {
    question: "Are you licensed and insured?",
    answer: "Absolutely. MANCHESTER GROUP is fully licensed and insured. We carry comprehensive liability insurance and workers' compensation coverage to protect both our clients and our team."
  },
  {
    question: "Do you handle permits and inspections?",
    answer: "Yes, we handle all permit applications, engineering requirements, and final inspections. This ensures your project is fully compliant with Ontario Building Code and local regulations."
  },
  {
    question: "What areas do you serve?",
    answer: "We serve the entire Greater Toronto Area including Toronto, Mississauga, Brampton, Oakville, Oshawa, Markham, Vaughan, and Richmond Hill. Contact us to confirm service availability in your specific location."
  },
  {
    question: "Do you offer warranties on your work?",
    answer: "Yes, we provide comprehensive warranties on all workmanship and materials. Our standard warranty covers defects in workmanship for 2 years, with extended coverage available for certain services."
  },
  {
    question: "How do you handle payment and financing?",
    answer: "We accept various payment methods and can help arrange financing options if needed. Our payment schedule is structured to align with project milestones, ensuring fair and transparent billing throughout the renovation process."
  },
  {
    question: "What if I need to make changes during the project?",
    answer: "We understand that changes may be necessary. We'll work with you to accommodate reasonable modifications while managing costs and timelines. Major changes may require updated permits or additional fees."
  },
  {
    question: "Do you work with other contractors or trades?",
    answer: "Yes, we coordinate seamlessly with other licensed professionals including electricians, plumbers, HVAC specialists, and architects. We can also recommend trusted partners for specialized work."
  },
  {
    question: "What should I prepare before my renovation starts?",
    answer: "Clear the work area of furniture and valuables, arrange temporary accommodations if needed, and ensure access to utilities. We'll provide a detailed preparation checklist during your consultation."
  }
];

const FAQ = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 lg:py-28 bg-card">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <AnimatedSection>
            <div className="flex justify-center mb-6">
              <HelpCircle className="h-16 w-16 text-primary" />
            </div>
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Frequently Asked Questions</span>
            <h1 className="font-heading text-3xl md:text-4xl font-bold mt-3 mb-4">
              Everything You Need to Know
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Get answers to common questions about our renovation services, process, and policies.
              Can't find what you're looking for? Contact us directly.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AnimatedSection key={index} delay={index * 0.05}>
                  <AccordionItem value={`item-${index}`} className="bg-card rounded-xl border border-border/50 shadow-soft">
                    <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                      <span className="font-heading font-semibold text-lg">{faq.question}</span>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-4">
                      <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                    </AccordionContent>
                  </AccordionItem>
                </AnimatedSection>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-28 bg-hero-gradient">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Still Have Questions?
            </h2>
            <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">
              Our team is here to help. Get in touch for personalized answers to your renovation questions.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="tel:6478318485">
                <Button size="lg" variant="secondary" className="gap-2">
                  <HelpCircle className="h-4 w-4" /> Call Us Now
                </Button>
              </a>
              <a href="mailto:info@perfectshomes.ca">
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 gap-2">
                  Email Us
                </Button>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default FAQ;