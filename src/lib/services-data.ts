import basementImg from "@/assets/service-basement.jpg";
import kitchenImg from "@/assets/service-kitchen.jpg";
import bathroomImg from "@/assets/service-bathroom.jpg";
import flooringImg from "@/assets/service-flooring.jpg";
import framingImg from "@/assets/service-framing.jpg";
import paintingImg from "@/assets/service-painting.jpg";
import entranceImg from "@/assets/service-entrance.jpg";
import generalImg from "@/assets/service-general.jpg";
import additionImg from "@/assets/service-addition.jpg";
import deckImg from "@/assets/service-deck.jpg";
import interiorImg from "@/assets/service-interior.jpg";

export interface ServiceData {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  longDescription: string;
  image: string;
  benefits: string[];
  process: { step: number; title: string; description: string }[];
}

export const services: ServiceData[] = [
  {
    slug: "legal-basement-construction",
    title: "Legal Basement Construction in GTA",
    shortTitle: "Legal Basement",
    description: "Code-compliant basement finishing with permits, egress windows, and separate entrances for the Greater Toronto Area.",
    longDescription: "Transform your unfinished basement into a legal, income-generating living space. We handle everything from permits and engineering to framing, plumbing, electrical, and final inspections — all compliant with Ontario Building Code.",
    image: basementImg,
    benefits: ["Full permit handling", "Ontario Building Code compliant", "Increase property value", "Rental income potential", "Egress windows & fire safety", "Professional inspections"],
    process: [
      { step: 1, title: "Consultation & Design", description: "Free on-site assessment, layout planning, and permit requirements review." },
      { step: 2, title: "Permits & Engineering", description: "We handle all permit applications, engineering drawings, and approvals." },
      { step: 3, title: "Construction", description: "Professional framing, electrical, plumbing, HVAC, drywall, and finishing." },
      { step: 4, title: "Inspection & Handover", description: "Final inspections, occupancy permit, and project completion walkthrough." },
    ],
  },
  {
    slug: "kitchen-renovation",
    title: "Kitchen Renovation Services in GTA",
    shortTitle: "Kitchen Renovation",
    description: "Modern kitchen remodels with custom cabinetry, quartz countertops, and premium finishes.",
    longDescription: "Create the kitchen of your dreams with our complete renovation services. From layout redesign to custom cabinetry, countertops, backsplashes, and appliance installation — we deliver stunning kitchens that blend form and function.",
    image: kitchenImg,
    benefits: ["Custom cabinetry", "Quartz & granite countertops", "Modern layouts", "Energy-efficient appliances", "Premium tile backsplash", "Increased home value"],
    process: [
      { step: 1, title: "Design Consultation", description: "Discuss your vision, budget, and select materials and finishes." },
      { step: 2, title: "Layout & Planning", description: "3D design renderings and detailed project timeline." },
      { step: 3, title: "Demolition & Build", description: "Professional demo, plumbing, electrical, and installation." },
      { step: 4, title: "Finishing Touches", description: "Hardware, lighting, backsplash, and final cleanup." },
    ],
  },
  {
    slug: "bathroom-renovation",
    title: "Bathroom Renovation Services in GTA",
    shortTitle: "Bathroom Renovation",
    description: "Luxury bathroom remodels featuring walk-in showers, soaker tubs, and premium tile work.",
    longDescription: "Upgrade your bathroom into a personal spa. Our renovation services include complete gut renovations, tile work, custom vanities, walk-in showers, freestanding tubs, and modern plumbing fixtures.",
    image: bathroomImg,
    benefits: ["Walk-in showers", "Custom tile work", "Modern vanities", "Heated flooring options", "Water-efficient fixtures", "Accessibility features"],
    process: [
      { step: 1, title: "Assessment", description: "Evaluate existing space and discuss design preferences." },
      { step: 2, title: "Design & Materials", description: "Select tiles, fixtures, vanities, and finishes." },
      { step: 3, title: "Renovation", description: "Complete plumbing, waterproofing, tiling, and installation." },
      { step: 4, title: "Quality Check", description: "Final inspection and client walkthrough." },
    ],
  },
  {
    slug: "flooring-installation",
    title: "Flooring Installation Services in GTA",
    shortTitle: "Flooring",
    description: "Professional hardwood, laminate, vinyl plank, and tile flooring installation.",
    longDescription: "Transform your home with beautiful new floors. We install hardwood, engineered wood, luxury vinyl plank, laminate, and ceramic tile with precision and care. Our team ensures proper subfloor preparation for lasting results.",
    image: flooringImg,
    benefits: ["Hardwood & engineered wood", "Luxury vinyl plank", "Ceramic & porcelain tile", "Subfloor preparation", "Seamless transitions", "Warranty included"],
    process: [
      { step: 1, title: "Measurement", description: "Precise room measurements and material calculation." },
      { step: 2, title: "Material Selection", description: "Choose from our wide range of flooring options." },
      { step: 3, title: "Preparation", description: "Subfloor leveling, moisture barrier, and underlayment." },
      { step: 4, title: "Installation", description: "Professional installation with trim and transitions." },
    ],
  },
  {
    slug: "framing-drywall",
    title: "Framing & Drywall Services in GTA",
    shortTitle: "Framing & Drywall",
    description: "Professional wood and steel framing, drywall installation, taping, and finishing.",
    longDescription: "Expert framing and drywall services for new construction, renovations, and basement finishing. We handle wood and steel stud framing, insulation, drywall hanging, taping, mudding, and smooth finishing.",
    image: framingImg,
    benefits: ["Wood & steel framing", "Soundproofing options", "Level 5 drywall finish", "Insulation installation", "Fire-rated assemblies", "Code compliant"],
    process: [
      { step: 1, title: "Planning", description: "Review blueprints and structural requirements." },
      { step: 2, title: "Framing", description: "Build wall, ceiling, and partition structures." },
      { step: 3, title: "Drywall", description: "Hang, tape, mud, and sand drywall sheets." },
      { step: 4, title: "Finishing", description: "Prime and prepare surfaces for paint." },
    ],
  },
  {
    slug: "painting",
    title: "Professional Painting Services in GTA",
    shortTitle: "Painting",
    description: "Interior and exterior painting with premium paints and flawless finishes.",
    longDescription: "Give your home a fresh new look with our professional painting services. We use premium paints from Benjamin Moore and Sherwin-Williams, with meticulous surface preparation for a flawless, long-lasting finish.",
    image: paintingImg,
    benefits: ["Interior & exterior", "Premium paint brands", "Color consultation", "Surface preparation", "Clean, precise lines", "Eco-friendly options"],
    process: [
      { step: 1, title: "Color Consultation", description: "Expert help choosing the perfect colors." },
      { step: 2, title: "Preparation", description: "Sanding, patching, priming, and masking." },
      { step: 3, title: "Painting", description: "Multiple coats with professional techniques." },
      { step: 4, title: "Cleanup", description: "Thorough cleanup and final touch-ups." },
    ],
  },
  {
    slug: "separate-entrance",
    title: "Separate Entrance Construction in GTA",
    shortTitle: "Separate Entrance",
    description: "Code-compliant separate entrances for basement apartments and secondary suites.",
    longDescription: "Build a legal separate entrance for your basement apartment or secondary suite. We handle excavation, foundation work, waterproofing, stairwell construction, and door installation — all meeting Ontario Building Code requirements.",
    image: entranceImg,
    benefits: ["Code compliant", "Permit handling", "Waterproof construction", "Fire separation", "Increase rental value", "Professional finish"],
    process: [
      { step: 1, title: "Site Assessment", description: "Evaluate feasibility, location, and permit needs." },
      { step: 2, title: "Permits", description: "Handle all permit applications and approvals." },
      { step: 3, title: "Construction", description: "Excavation, foundation, stairs, and door installation." },
      { step: 4, title: "Waterproofing", description: "Complete waterproofing and drainage system." },
    ],
  },
  {
    slug: "general-renovation",
    title: "General Home Renovation in GTA",
    shortTitle: "General Renovation",
    description: "Complete home renovations from concept to completion, tailored to your vision.",
    longDescription: "Whether you're updating a single room or renovating your entire home, our team delivers quality craftsmanship on every project. We coordinate all trades, handle permits, and ensure your renovation exceeds expectations.",
    image: generalImg,
    benefits: ["Full-service renovation", "Project management", "All trades coordinated", "Budget transparency", "Timeline commitments", "Quality guarantee"],
    process: [
      { step: 1, title: "Consultation", description: "Discuss your goals, budget, and timeline." },
      { step: 2, title: "Planning", description: "Detailed scope, drawings, and material selection." },
      { step: 3, title: "Construction", description: "Professional execution with regular updates." },
      { step: 4, title: "Completion", description: "Final walkthrough and satisfaction guarantee." },
    ],
  },
  {
    slug: "house-additions",
    title: "House Addition Services in GTA",
    shortTitle: "House Additions",
    description: "Expand your living space with professionally built home additions.",
    longDescription: "Need more space? Our house addition services include second-story additions, room extensions, sunrooms, and garage conversions. We handle engineering, permits, and construction to seamlessly integrate with your existing home.",
    image: additionImg,
    benefits: ["Second-story additions", "Room extensions", "Sunrooms & bump-outs", "Garage conversions", "Seamless integration", "Permit handling"],
    process: [
      { step: 1, title: "Feasibility Study", description: "Structural assessment and zoning review." },
      { step: 2, title: "Design & Permits", description: "Architectural drawings and permit applications." },
      { step: 3, title: "Foundation & Build", description: "Foundation, framing, roofing, and finishing." },
      { step: 4, title: "Integration", description: "Match existing finishes and final inspections." },
    ],
  },
  {
    slug: "fence-deck",
    title: "Fence & Deck Construction in GTA",
    shortTitle: "Fence & Deck",
    description: "Custom fences and decks built with premium materials for outdoor living.",
    longDescription: "Enhance your outdoor living space with custom-built decks and fences. We work with pressure-treated wood, cedar, composite decking, and vinyl fencing to create beautiful, durable outdoor structures.",
    image: deckImg,
    benefits: ["Custom designs", "Cedar & composite options", "Privacy fencing", "Deck lighting", "Railing systems", "Weather-resistant materials"],
    process: [
      { step: 1, title: "Design", description: "Custom layout and material selection." },
      { step: 2, title: "Permits", description: "Handle required permits if applicable." },
      { step: 3, title: "Construction", description: "Professional build with quality materials." },
      { step: 4, title: "Finishing", description: "Staining, sealing, and final details." },
    ],
  },
  {
    slug: "interior-design",
    title: "Interior Design Services in GTA",
    shortTitle: "Interior Design",
    description: "Professional interior design to transform your space into a stylish, functional home.",
    longDescription: "Our interior design service helps you create cohesive, stunning living spaces. From color palettes and furniture selection to lighting design and space planning — we bring your vision to life with professional expertise.",
    image: interiorImg,
    benefits: ["Space planning", "Color consultation", "Furniture selection", "Lighting design", "Material sourcing", "3D visualization"],
    process: [
      { step: 1, title: "Discovery", description: "Understand your style, needs, and budget." },
      { step: 2, title: "Concept Design", description: "Mood boards, color palettes, and layouts." },
      { step: 3, title: "Sourcing", description: "Select and order materials and furnishings." },
      { step: 4, title: "Installation", description: "Stage and style your completed space." },
    ],
  },
];
