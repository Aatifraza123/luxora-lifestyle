import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Instagram, Send } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const contactMethods = [
  {
    icon: Mail,
    title: "Email Us",
    value: "hello@luxoralifestyle.com",
    link: "mailto:hello@luxoralifestyle.com",
    description: "We'll respond within 24 hours",
  },
  {
    icon: Phone,
    title: "WhatsApp",
    value: "+1 (555) 123-4567",
    link: "https://wa.me/15551234567",
    description: "Available Mon-Fri, 9am-6pm EST",
  },
  {
    icon: Instagram,
    title: "Instagram",
    value: "@luxoralifestyle",
    link: "https://instagram.com/luxoralifestyle",
    description: "Follow us for daily inspiration",
  },
];

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: "Message Sent",
      description: "Thank you for reaching out. We'll get back to you soon.",
    });

    setFormData({ name: "", email: "", phone: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-cream">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-4">
            Get in Touch
          </p>
          <h1 className="font-serif text-5xl md:text-6xl text-foreground mb-6">
            We'd Love to
            <br />
            <span className="italic">Hear From You</span>
          </h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            Whether you have a question, feedback, or just want to say hello,
            our team is here to help.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactMethods.map((method, index) => (
              <a
                key={method.title}
                href={method.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-8 bg-cream hover-lift text-center animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 mx-auto mb-6 bg-background rounded-full flex items-center justify-center group-hover:bg-gold group-hover:text-primary-foreground transition-all duration-300">
                  <method.icon className="h-6 w-6" />
                </div>
                <h3 className="font-serif text-xl text-foreground mb-2">
                  {method.title}
                </h3>
                <p className="text-gold font-medium mb-2">{method.value}</p>
                <p className="text-sm text-muted-foreground">
                  {method.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <div className="animate-fade-in-up">
              <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-4">
                Send a Message
              </p>
              <h2 className="font-serif text-4xl text-foreground mb-8">
                Contact Form
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm font-medium">
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                      className="h-12 border-border focus:border-gold"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="h-12 border-border focus:border-gold"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-medium">
                    Phone Number{" "}
                    <span className="text-muted-foreground">(Optional)</span>
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    className="h-12 border-border focus:border-gold"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm font-medium">
                    Your Message
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="How can we help you?"
                    rows={6}
                    className="border-border focus:border-gold resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  variant="gold"
                  size="xl"
                  className="w-full sm:w-auto gap-2"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      Send Message
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            </div>

            {/* Map & Store Info */}
            <div className="animate-fade-in-up" style={{ animationDelay: "200ms" }}>
              <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-4">
                Visit Us
              </p>
              <h2 className="font-serif text-4xl text-foreground mb-8">
                Our Flagship Store
              </h2>
              
              {/* Map Placeholder */}
              <div className="aspect-[4/3] bg-secondary mb-8 overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80"
                  alt="Luxora flagship store"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-primary/20" />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-primary to-transparent">
                  <div className="flex items-center gap-3 text-primary-foreground">
                    <MapPin className="h-5 w-5" />
                    <span className="font-medium">View on Google Maps</span>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-medium text-foreground mb-2">Address</h3>
                  <p className="text-muted-foreground">
                    245 Fifth Avenue, Suite 1200
                    <br />
                    New York, NY 10016
                  </p>
                </div>
                <div>
                  <h3 className="font-medium text-foreground mb-2">
                    Store Hours
                  </h3>
                  <div className="text-muted-foreground space-y-1">
                    <p>Monday – Friday: 10am – 7pm</p>
                    <p>Saturday: 10am – 6pm</p>
                    <p>Sunday: 12pm – 5pm</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Teaser */}
      <section className="py-24 bg-cream">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-3">
            Quick Answers
          </p>
          <h2 className="font-serif text-4xl text-foreground mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Find answers to common questions about shipping, returns, sizing,
            and more.
          </p>
          <Button variant="goldOutline" size="lg" asChild>
            <Link to="/faq">View All FAQs</Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
