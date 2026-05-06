import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Clock, Calendar, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import basementImg from "@/assets/service-basement.jpg";
import kitchenImg from "@/assets/service-kitchen.jpg";
import bathroomImg from "@/assets/service-bathroom.jpg";
import generalImg from "@/assets/service-general.jpg";

const blogPosts = {
  "basement-renovation-cost-gta": {
    title: "Basement Renovation Cost in GTA: Complete 2024 Guide",
    excerpt: "Wondering how much a basement renovation costs in the GTA? Here's a detailed breakdown of costs, timelines, and what to expect from legal basement construction.",
    image: basementImg,
    date: "March 15, 2024",
    readTime: "8 min read",
    category: "Costs & Planning",
    content: `
      <h2>Understanding Basement Renovation Costs in the GTA</h2>
      <p>Basement renovations in the Greater Toronto Area can range from $30,000 to $100,000 or more, depending on the scope and quality of finishes. The average cost for a legal basement apartment in Toronto is approximately $60,000 - $80,000.</p>

      <h3>Cost Breakdown by Component</h3>
      <ul>
        <li><strong>Structural Work:</strong> $10,000 - $25,000 (framing, electrical, plumbing)</li>
        <li><strong>Finishing:</strong> $15,000 - $35,000 (drywall, flooring, paint)</li>
        <li><strong>Kitchen & Bathroom:</strong> $8,000 - $20,000</li>
        <li><strong>Permits & Inspections:</strong> $2,000 - $5,000</li>
        <li><strong>Contingency:</strong> $5,000 - $10,000 (unexpected issues)</li>
      </ul>

      <h2>Factors Affecting Your Basement Renovation Cost</h2>
      <h3>Size and Layout</h3>
      <p>The size of your basement directly impacts the total cost. A 1,000 sq ft basement will cost significantly more than a 500 sq ft space.</p>

      <h3>Legal Requirements</h3>
      <p>Converting to a legal apartment requires additional safety features like egress windows, fire-rated separations, and proper ceiling heights.</p>

      <h3>Quality of Finishes</h3>
      <p>Builder-grade finishes vs. luxury materials can make a $20,000+ difference in your final cost.</p>

      <h2>Timeline Expectations</h2>
      <p>A typical basement renovation takes 4-8 weeks from start to finish, including all inspections and approvals.</p>
    `,
    relatedPosts: ["legal-basement-guide-ontario", "choosing-right-contractor-gta"]
  },
  "legal-basement-guide-ontario": {
    title: "Legal Basement Requirements in Ontario: What You Need to Know",
    excerpt: "A comprehensive guide to Ontario Building Code requirements for legal basements including permits, egress windows, ceiling heights, and fire safety.",
    image: basementImg,
    date: "March 8, 2024",
    readTime: "10 min read",
    category: "Permits & Code",
    content: `
      <h2>Ontario Building Code Requirements for Legal Basements</h2>
      <p>Converting your basement into a legal rental unit requires compliance with strict Ontario Building Code requirements. Here's what you need to know.</p>

      <h3>Mandatory Safety Features</h3>
      <ul>
        <li><strong>Egress Windows:</strong> Minimum 0.35 sq m area, maximum sill height of 1.5m from floor</li>
        <li><strong>Ceiling Height:</strong> Minimum 1.95m (6'5") throughout habitable areas</li>
        <li><strong>Fire Separation:</strong> 45-minute fire-rated separation from rest of house</li>
        <li><strong>Smoke Detectors:</strong> Interconnected throughout the unit and house</li>
        <li><strong>Separate Entrance:</strong> Direct access from outside (no interior stairs)</li>
      </ul>

      <h2>Permitting Process</h2>
      <h3>Required Permits</h3>
      <p>You'll need both municipal building permits and possibly plumbing/electrical permits depending on the work scope.</p>

      <h3>Inspection Requirements</h3>
      <p>Multiple inspections are required: framing, electrical, plumbing, and final occupancy inspection.</p>

      <h2>Professional Requirements</h2>
      <p>All work must be completed by licensed professionals. Electrical work requires ESA certification, plumbing requires plumbing license.</p>
    `,
    relatedPosts: ["basement-renovation-cost-gta", "renovation-permit-requirements-gta"]
  },
  "kitchen-renovation-ideas-2024": {
    title: "Top Kitchen Renovation Ideas for 2024",
    excerpt: "Explore the latest kitchen design trends including open concepts, smart storage, quartz countertops, and energy-efficient appliances.",
    image: kitchenImg,
    date: "February 28, 2024",
    readTime: "6 min read",
    category: "Design Ideas",
    content: `
      <h2>2024 Kitchen Design Trends</h2>
      <p>The modern kitchen is evolving beyond functionality to become the heart of the home. Here are the top trends shaping kitchen renovations in 2024.</p>

      <h3>Open Concept Living</h3>
      <p>Open layouts connecting kitchen, dining, and living areas continue to dominate. Removing walls creates spacious, social environments perfect for modern family life.</p>

      <h3>Smart Storage Solutions</h3>
      <ul>
        <li>Soft-close drawers and cabinets</li>
        <li>Pull-out pantries and lazy Susans</li>
        <li>Appliance garages for small kitchens</li>
        <li>Vertical storage maximizing wall space</li>
      </ul>

      <h3>Premium Materials</h3>
      <p>Quartz and granite countertops remain popular for their durability and modern aesthetic. Consider quartz for its low maintenance and variety of colors.</p>

      <h3>Energy-Efficient Appliances</h3>
      <p>Modern kitchens feature ENERGY STAR rated appliances with smart features like app control and energy monitoring.</p>
    `,
    relatedPosts: ["bathroom-renovation-costs-gta", "choosing-right-contractor-gta"]
  }
};

const BlogPost = () => {
  const { slug } = useParams();
  const post = blogPosts[slug as keyof typeof blogPosts];

  if (!post) {
    return (
      <Layout>
        <section className="py-20 lg:py-28">
          <div className="container mx-auto px-4 lg:px-8 text-center">
            <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
            <Link to="/blog">
              <Button>Back to Blog</Button>
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Hero */}
      <section className="py-20 lg:py-28 bg-card">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection>
            <Link to="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6">
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-sm font-medium text-primary uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full">
                  {post.category}
                </span>
                <span className="text-muted-foreground">•</span>
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {post.date}
                </span>
                <span className="text-muted-foreground">•</span>
                <span className="text-sm text-muted-foreground flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {post.readTime}
                </span>
              </div>

              <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                {post.title}
              </h1>

              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                {post.excerpt}
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <AnimatedSection>
              <div className="aspect-[16/9] overflow-hidden rounded-xl mb-12">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                  width={1200}
                  height={675}
                />
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div
                className="prose prose-lg max-w-none prose-headings:font-heading prose-headings:text-foreground prose-p:text-muted-foreground prose-li:text-muted-foreground"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </AnimatedSection>

            {/* Share */}
            <AnimatedSection delay={0.2}>
              <div className="mt-12 pt-8 border-t border-border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Share2 className="h-5 w-5 text-muted-foreground" />
                    <span className="text-sm font-medium">Share this article</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors">
                      <span className="sr-only">Share on Facebook</span>
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    </button>
                    <button className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors">
                      <span className="sr-only">Share on Twitter</span>
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Related Posts */}
            {post.relatedPosts && post.relatedPosts.length > 0 && (
              <AnimatedSection delay={0.3}>
                <div className="mt-12">
                  <h3 className="font-heading text-2xl font-bold mb-6">Related Articles</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    {post.relatedPosts.map((relatedSlug) => {
                      const relatedPost = blogPosts[relatedSlug as keyof typeof blogPosts];
                      if (!relatedPost) return null;

                      return (
                        <Link key={relatedSlug} to={`/blog/${relatedSlug}`}>
                          <div className="bg-card rounded-xl overflow-hidden shadow-card border border-border/50 hover:shadow-elevated transition-all">
                            <div className="aspect-[16/9] overflow-hidden">
                              <img
                                src={relatedPost.image}
                                alt={relatedPost.title}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                            <div className="p-4">
                              <span className="text-xs font-medium text-primary uppercase tracking-wider mb-2 block">
                                {relatedPost.category}
                              </span>
                              <h4 className="font-heading font-semibold text-lg mb-2 line-clamp-2">
                                {relatedPost.title}
                              </h4>
                              <p className="text-sm text-muted-foreground line-clamp-2">
                                {relatedPost.excerpt}
                              </p>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </AnimatedSection>
            )}

            {/* CTA */}
            <AnimatedSection delay={0.4}>
              <div className="mt-12 bg-card rounded-xl p-8 text-center shadow-card border border-border/50">
                <h3 className="font-heading text-xl font-bold mb-4">Ready to Start Your Project?</h3>
                <p className="text-muted-foreground mb-6">
                  Get expert advice and a free quote for your renovation project.
                </p>
                <Link to="/contact">
                  <Button className="bg-primary text-primary-foreground hover:bg-accent gap-2">
                    Get Free Quote <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default BlogPost;