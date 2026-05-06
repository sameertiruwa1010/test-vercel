import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import basementImg from "@/assets/service-basement.jpg";
import kitchenImg from "@/assets/service-kitchen.jpg";
import bathroomImg from "@/assets/service-bathroom.jpg";
import generalImg from "@/assets/service-general.jpg";

const posts = [
  {
    slug: "basement-renovation-cost-gta",
    title: "Basement Renovation Cost in GTA: Complete 2024 Guide",
    excerpt: "Wondering how much a basement renovation costs in the GTA? Here's a detailed breakdown of costs, timelines, and what to expect from legal basement construction.",
    image: basementImg,
    date: "March 15, 2024",
    readTime: "8 min read",
    category: "Costs & Planning",
    featured: true,
  },
  {
    slug: "legal-basement-guide-ontario",
    title: "Legal Basement Requirements in Ontario: What You Need to Know",
    excerpt: "A comprehensive guide to Ontario Building Code requirements for legal basements including permits, egress windows, ceiling heights, and fire safety.",
    image: basementImg,
    date: "March 8, 2024",
    readTime: "10 min read",
    category: "Permits & Code",
  },
  {
    slug: "kitchen-renovation-ideas-2024",
    title: "Top Kitchen Renovation Ideas for 2024",
    excerpt: "Explore the latest kitchen design trends including open concepts, smart storage, quartz countertops, and energy-efficient appliances.",
    image: kitchenImg,
    date: "February 28, 2024",
    readTime: "6 min read",
    category: "Design Ideas",
  },
  {
    slug: "bathroom-renovation-costs-gta",
    title: "Bathroom Renovation Costs in GTA: Budget Breakdown",
    excerpt: "From basic updates to luxury spa bathrooms, here's what to expect when budgeting for your bathroom renovation in the Greater Toronto Area.",
    image: bathroomImg,
    date: "February 22, 2024",
    readTime: "7 min read",
    category: "Costs & Planning",
  },
  {
    slug: "renovation-permit-requirements-gta",
    title: "When Do You Need a Renovation Permit in the GTA?",
    excerpt: "Not sure if your renovation project requires a permit? This guide covers permit requirements for common renovation projects in Ontario.",
    image: generalImg,
    date: "February 20, 2024",
    readTime: "7 min read",
    category: "Permits & Code",
  },
  {
    slug: "choosing-right-contractor-gta",
    title: "How to Choose the Right Renovation Contractor in GTA",
    excerpt: "Essential tips for finding licensed, insured contractors. Learn what to look for in references, contracts, and project management.",
    image: generalImg,
    date: "February 15, 2024",
    readTime: "9 min read",
    category: "Contractor Tips",
  },
];

const categories = ["All", "Costs & Planning", "Permits & Code", "Design Ideas", "Contractor Tips"];



const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts = activeCategory === "All"
    ? posts
    : posts.filter(post => post.category === activeCategory);

  const featuredPost = posts.find(post => post.featured);

  return (
    <Layout>
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-primary text-sm font-semibold uppercase tracking-wider">Blog</span>
              <h1 className="font-heading text-3xl md:text-4xl font-bold mt-3 mb-4">
                Renovation Tips & Insights
              </h1>
              <p className="text-muted-foreground">Expert advice on home renovation, building codes, and design trends in the GTA.</p>
            </div>
          </AnimatedSection>

          {/* Featured Post */}
          {featuredPost && (
            <AnimatedSection>
              <div className="mb-16">
                <div className="bg-card rounded-xl overflow-hidden shadow-card border border-border/50">
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="aspect-[4/3] md:aspect-auto overflow-hidden">
                      <img
                        src={featuredPost.image}
                        alt={featuredPost.title}
                        className="w-full h-full object-cover"
                        width={800}
                        height={600}
                      />
                    </div>
                    <div className="p-8 flex flex-col justify-center">
                      <div className="flex items-center gap-4 mb-4">
                        <span className="text-xs font-medium text-primary uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full">
                          Featured
                        </span>
                        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                          {featuredPost.category}
                        </span>
                      </div>
                      <h2 className="font-heading text-2xl md:text-3xl font-bold mb-4 leading-tight">
                        {featuredPost.title}
                      </h2>
                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {featuredPost.excerpt}
                      </p>
                      <div className="flex items-center gap-4 mb-6 text-sm text-muted-foreground">
                        <span>{featuredPost.date}</span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {featuredPost.readTime}
                        </span>
                      </div>
                      <Link to={`/blog/${featuredPost.slug}`}>
                        <button className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all">
                          Read Full Article <ArrowRight className="h-4 w-4" />
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          )}

          {/* Category Filter */}
          <AnimatedSection>
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </AnimatedSection>

          {/* Blog Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, i) => (
              <AnimatedSection key={post.slug} delay={i * 0.1} direction="scale">
                <article className="group bg-card rounded-xl overflow-hidden shadow-card border border-border/50 h-full flex flex-col">
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                      width={800}
                      height={600}
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-medium text-primary uppercase tracking-wider">
                        {post.category}
                      </span>
                      <span className="text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">{post.date}</span>
                    </div>
                    <h3 className="font-heading font-semibold text-lg mb-3 line-clamp-2 leading-tight">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                      <Link to={`/blog/${post.slug}`}>
                        <button className="inline-flex items-center gap-1 text-primary text-sm font-medium hover:gap-2 transition-all">
                          Read More <ArrowRight className="h-3 w-3" />
                        </button>
                      </Link>
                    </div>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>

          {/* CTA */}
          <AnimatedSection>
            <div className="text-center mt-16">
              <div className="bg-card rounded-xl p-8 shadow-card border border-border/50 max-w-2xl mx-auto">
                <h3 className="font-heading text-xl font-bold mb-4">Need Renovation Advice?</h3>
                <p className="text-muted-foreground mb-6">
                  Get expert guidance for your renovation project. Our team is here to help with planning, permits, and execution.
                </p>
                <Link to="/contact">
                  <button className="bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-accent transition-colors gap-2 inline-flex items-center">
                    Get Free Consultation <ArrowRight className="h-4 w-4" />
                  </button>
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
}

export default Blog;
