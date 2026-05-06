import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import { services } from "@/lib/services-data";
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";

const categories = ["All", "Basement", "Kitchen", "Bathroom", "Flooring", "Exterior"];

const projects = [
  { id: 1, title: "Modern Basement Suite", category: "Basement", image: services[0].image, desc: "Complete legal basement with separate entrance in Toronto." },
  { id: 2, title: "Luxury Kitchen Remodel", category: "Kitchen", image: services[1].image, desc: "Custom cabinetry and quartz countertops in Mississauga." },
  { id: 3, title: "Spa Bathroom", category: "Bathroom", image: services[2].image, desc: "Walk-in shower with marble tile in Brampton." },
  { id: 4, title: "Hardwood Installation", category: "Flooring", image: services[3].image, desc: "Engineered hardwood throughout a 2,500 sq ft home." },
  { id: 5, title: "Home Transformation", category: "Exterior", image: portfolio1, desc: "Complete interior and exterior renovation project." },
  { id: 6, title: "Curb Appeal Upgrade", category: "Exterior", image: portfolio2, desc: "New siding, windows, and landscaping in Oakville." },
  { id: 7, title: "Open Concept Kitchen", category: "Kitchen", image: services[1].image, desc: "Wall removal and modern kitchen design in Vaughan." },
  { id: 8, title: "Finished Basement", category: "Basement", image: services[0].image, desc: "Recreational space with wet bar in Richmond Hill." },
];

const beforeAfterProjects = [
  {
    id: 1,
    title: "Kitchen Transformation",
    description: "Complete kitchen renovation with modern appliances and custom cabinetry",
    beforeImage: services[1].image, // Using service image as placeholder
    afterImage: services[1].image,
  },
  {
    id: 2,
    title: "Basement Makeover",
    description: "From unfinished space to beautiful legal apartment",
    beforeImage: services[0].image,
    afterImage: services[0].image,
  },
  {
    id: 3,
    title: "Bathroom Renovation",
    description: "Modern spa-like bathroom with premium finishes",
    beforeImage: services[2].image,
    afterImage: services[2].image,
  },
];

const Portfolio = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <Layout>
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-primary text-sm font-semibold uppercase tracking-wider">Portfolio</span>
              <h1 className="font-heading text-3xl md:text-4xl font-bold mt-3 mb-4">Our Featured Projects</h1>
              <p className="text-muted-foreground">A showcase of our finest renovation and construction work across the GTA.</p>
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setActive(c)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    active === c ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <AnimatedSection key={p.id} delay={i * 0.06} direction="scale">
                <div className="group rounded-xl overflow-hidden bg-card shadow-card border border-border/50">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" width={800} height={600} />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-medium text-primary uppercase tracking-wider">{p.category}</span>
                    <h3 className="font-heading font-semibold text-lg mt-1 mb-2">{p.title}</h3>
                    <p className="text-sm text-muted-foreground">{p.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Before & After Section */}
          <AnimatedSection>
            <div className="mt-20">
              <div className="text-center mb-12">
                <span className="text-primary text-sm font-semibold uppercase tracking-wider">Before & After</span>
                <h2 className="font-heading text-3xl md:text-4xl font-bold mt-3 mb-4">See the Transformation</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Interactive before and after comparisons of our renovation projects. Drag the slider to see the amazing transformations.
                </p>
              </div>

              <div className="grid lg:grid-cols-1 gap-8">
                {beforeAfterProjects.map((project, i) => (
                  <AnimatedSection key={project.id} delay={i * 0.1}>
                    <BeforeAfterSlider
                      beforeImage={project.beforeImage}
                      afterImage={project.afterImage}
                      title={project.title}
                      description={project.description}
                    />
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </AnimatedSection>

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
};

export default Portfolio;
