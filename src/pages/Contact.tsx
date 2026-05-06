import { useState } from "react";
import { Phone, Mail, MapPin, Send, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/Layout";
import AnimatedSection from "@/components/AnimatedSection";

const serviceOptions = [
  "Legal Basement Construction",
  "Kitchen Renovation",
  "Bathroom Renovation",
  "Flooring Installation",
  "Framing & Drywall",
  "Painting",
  "Separate Entrance",
  "General Renovation",
  "House Additions",
  "Fence & Deck",
  "Interior Design",
  "Other",
];

const Contact = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [photos, setPhotos] = useState<File[]>([]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (photos.length + files.length > 5) {
      toast({ title: "Too many files", description: "Maximum 5 photos allowed." });
      return;
    }
    setPhotos(prev => [...prev, ...files]);
  };

  const removePhoto = (index: number) => {
    setPhotos(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      // For demo purposes, simulate form submission
      // In production, replace with your actual Formspree form ID
      // Example: const response = await fetch("https://formspree.io/f/your-actual-form-id", {
      //   method: "POST",
      //   body: formData,
      //   headers: { 'Accept': 'application/json' }
      // });
      const formData = new FormData(e.target as HTMLFormElement);

      // Add photos to form data
      photos.forEach((photo, index) => {
        formData.append(`photo_${index}`, photo);
      });

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Log form data (in production, this would be sent to your backend)
      const formValues = {
        name: formData.get('name'),
        phone: formData.get('phone'),
        email: formData.get('email'),
        city: formData.get('city'),
        address: formData.get('address'),
        service: formData.get('service'),
        description: formData.get('description'),
        photos: photos.length
      };

      console.log('Form submitted:', formValues);

      toast({
        title: "Quote Request Sent!",
        description: "We'll get back to you within 24 hours."
      });
      (e.target as HTMLFormElement).reset();
      setPhotos([]);

    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again or call us directly.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Form */}
            <div className="lg:col-span-3">
              <AnimatedSection>
                <span className="text-primary text-sm font-semibold uppercase tracking-wider">Get a Quote</span>
                <h1 className="font-heading text-3xl md:text-4xl font-bold mt-3 mb-4">
                  Request a Free Consultation
                </h1>
                <p className="text-muted-foreground mb-8">
                  Fill out the form below and our team will contact you within 24 hours with a free, no-obligation quote.
                </p>
              </AnimatedSection>

              <AnimatedSection delay={0.1}>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium mb-2">Full Name *</label>
                      <Input name="name" required placeholder="John Smith" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Phone Number *</label>
                      <Input name="phone" type="tel" required placeholder="(647) 000-0000" />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium mb-2">Email Address *</label>
                      <Input name="email" type="email" required placeholder="john@example.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">City *</label>
                      <Input name="city" required placeholder="Toronto" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Street Address</label>
                    <Input name="address" placeholder="123 Main Street" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Service Type *</label>
                    <select
                      name="service"
                      required
                      className="w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <option value="">Select a service</option>
                      {serviceOptions.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Project Description *</label>
                    <Textarea name="description" required rows={4} placeholder="Describe your project, timeline, and any specific requirements..." />
                  </div>

                  {/* Photo Upload */}
                  <div>
                    <label className="block text-sm font-medium mb-2">Project Photos (Optional)</label>
                    <div className="space-y-3">
                      <div className="border-2 border-dashed border-border rounded-lg p-4 text-center hover:border-primary/50 transition-colors">
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="hidden"
                          id="photo-upload"
                        />
                        <label htmlFor="photo-upload" className="cursor-pointer">
                          <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                          <p className="text-sm text-muted-foreground">
                            Click to upload photos of your project
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Max 5 photos, 10MB each
                          </p>
                        </label>
                      </div>

                      {/* Photo Preview */}
                      {photos.length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {photos.map((photo, index) => (
                            <div key={index} className="relative group">
                              <img
                                src={URL.createObjectURL(photo)}
                                alt={`Upload ${index + 1}`}
                                className="w-full h-20 object-cover rounded-lg border"
                              />
                              <button
                                type="button"
                                onClick={() => removePhoto(index)}
                                className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <Button type="submit" disabled={loading} className="w-full bg-primary text-primary-foreground hover:bg-accent gap-2" size="lg">
                    {loading ? "Sending..." : <><Send className="h-4 w-4" /> Send Quote Request</>}
                  </Button>
                </form>
              </AnimatedSection>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2">
              <AnimatedSection direction="right">
                <div className="bg-card rounded-xl p-8 shadow-card border border-border/50 sticky top-24">
                  <h2 className="font-heading font-semibold text-xl mb-6">Contact Information</h2>
                  <div className="space-y-6">
                    <a href="tel:6478318485" className="flex items-start gap-4 group">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <Phone className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-medium group-hover:text-primary transition-colors">Phone</div>
                        <div className="text-sm text-muted-foreground">647-831-8485</div>
                      </div>
                    </a>
                    <a href="mailto:info@perfectshome.ca" className="flex items-start gap-4 group">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <Mail className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-medium group-hover:text-primary transition-colors">Email</div>
                        <div className="text-sm text-muted-foreground">info@perfectshome.ca</div>
                      </div>
                    </a>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <MapPin className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-medium">Service Area</div>
                        <div className="text-sm text-muted-foreground">Greater Toronto Area, Ontario</div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-border/50">
                    <h3 className="font-heading font-semibold text-sm mb-3">Business Hours</h3>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex justify-between"><span>Monday - Friday</span><span>8:00 AM - 6:00 PM</span></div>
                      <div className="flex justify-between"><span>Saturday</span><span>9:00 AM - 4:00 PM</span></div>
                      <div className="flex justify-between"><span>Sunday</span><span>Closed</span></div>
                    </div>
                  </div>

                  <div className="mt-8 rounded-lg overflow-hidden">
                    <iframe
                      title="Office Location"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d369095.06498498425!2d-79.94671049999999!3d43.7181557!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d4cb90d7c63ba5%3A0x323555502ab4c477!2sToronto%2C%20ON!5e0!3m2!1sen!2sca!4v1700000000000"
                      width="100%"
                      height="200"
                      style={{ border: 0 }}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
