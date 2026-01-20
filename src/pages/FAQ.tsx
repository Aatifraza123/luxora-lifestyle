import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Mail, MessageCircle } from "lucide-react";

const faqCategories = [
  {
    category: "Orders & Shipping",
    questions: [
      {
        question: "How long does shipping take?",
        answer:
          "Standard shipping typically takes 5-7 business days within the continental US. Express shipping (2-3 business days) and overnight options are available at checkout. International shipping times vary by destination, typically 10-15 business days. You'll receive a tracking number once your order ships.",
      },
      {
        question: "Do you ship internationally?",
        answer:
          "Yes, we ship to over 50 countries worldwide. International shipping costs and delivery times vary by destination. Please note that international orders may be subject to customs duties and taxes, which are the responsibility of the customer. These fees are not included in our shipping costs.",
      },
      {
        question: "How can I track my order?",
        answer:
          "Once your order ships, you'll receive a confirmation email with a tracking number. You can track your package by clicking the tracking link in the email or by logging into your account and viewing your order history. If you haven't received tracking information within 2 business days of placing your order, please contact our customer service team.",
      },
      {
        question: "Can I change or cancel my order?",
        answer:
          "Orders can be modified or cancelled within 2 hours of placement. After this window, orders enter our fulfillment process and cannot be changed. Please contact us immediately at orders@luxoralifestyle.com if you need to make changes. Once shipped, you can return items following our standard return policy.",
      },
      {
        question: "What if my package is lost or damaged?",
        answer:
          "If your package appears lost or arrives damaged, please contact us within 48 hours of the expected delivery date. We'll work with the carrier to locate your package or file a claim. For damaged items, please provide photos of the damage and packaging. We'll arrange for a replacement or full refund.",
      },
    ],
  },
  {
    category: "Returns & Exchanges",
    questions: [
      {
        question: "What is your return policy?",
        answer:
          "We accept returns within 30 days of delivery. Items must be unworn, unwashed, and in original condition with all tags attached. Original packaging should be included when possible. To initiate a return, log into your account and select the items you wish to return, or contact our customer service team. Return shipping costs are the customer's responsibility unless the item is defective.",
      },
      {
        question: "How do I return an item?",
        answer:
          "To return an item: 1) Log into your account and go to Order History, 2) Select the order and click 'Return Items', 3) Choose the items and reason for return, 4) Print the return label, 5) Pack items securely with tags attached, 6) Drop off at any authorized shipping location. You'll receive a refund within 7-10 business days after we receive and inspect your return.",
      },
      {
        question: "Can I exchange an item?",
        answer:
          "We currently don't offer direct exchanges. To get a different size or color, please return the original item for a refund and place a new order. This ensures you receive your preferred item as quickly as possible. If you're concerned about the item selling out, contact our customer service team and we may be able to hold the item for you.",
      },
      {
        question: "Are sale items returnable?",
        answer:
          "Most sale items are returnable within our standard 30-day return window. However, items marked as 'Final Sale' or from our Limited Edition collections cannot be returned or exchanged. This will be clearly indicated on the product page and at checkout. Please review carefully before purchasing final sale items.",
      },
      {
        question: "How long does it take to receive my refund?",
        answer:
          "Once we receive and inspect your return, refunds are processed within 3-5 business days. The refund will be issued to your original payment method. Please allow an additional 5-10 business days for the refund to appear in your account, depending on your bank or credit card company's processing time.",
      },
    ],
  },
  {
    category: "Products & Sizing",
    questions: [
      {
        question: "How do I find my size?",
        answer:
          "We provide detailed size guides for each product category. Click the 'Size Guide' link on any product page to view measurements. Our guides include body measurements and garment dimensions. If you're between sizes, we recommend sizing up for a more relaxed fit or sizing down for a more fitted look. Customer reviews often include fit feedback that can be helpful.",
      },
      {
        question: "Are your products true to size?",
        answer:
          "Our products generally run true to size, but fit can vary by style and fabric. Each product page includes fit notes (e.g., 'runs small', 'relaxed fit', 'true to size'). We recommend checking the size guide and reading customer reviews for specific fit information. Our customer service team is also happy to provide personalized sizing advice.",
      },
      {
        question: "What materials are your products made from?",
        answer:
          "We prioritize natural, sustainable materials including organic cotton, linen, cashmere, silk, and premium leather. Each product page lists detailed material composition and care instructions. We're committed to transparency about our sourcing and work with suppliers who share our values of quality and sustainability.",
      },
      {
        question: "How should I care for my Luxora items?",
        answer:
          "Care instructions are provided on each product page and on the care label inside each garment. Generally, we recommend: hand washing or gentle machine wash for delicate items, dry cleaning for structured pieces and wool items, air drying when possible, and storing items properly when not in use. Proper care will help your pieces last for years.",
      },
      {
        question: "Do you restock sold-out items?",
        answer:
          "Popular items are often restocked, but availability varies. You can sign up for restock notifications on any sold-out product page. Limited Edition items typically won't be restocked once sold out. Follow us on social media or subscribe to our newsletter to be the first to know about restocks and new arrivals.",
      },
    ],
  },
  {
    category: "Account & Payment",
    questions: [
      {
        question: "Do I need an account to place an order?",
        answer:
          "No, you can checkout as a guest. However, creating an account offers benefits including: faster checkout, order tracking, saved addresses, wishlist functionality, early access to sales, and exclusive member offers. Creating an account is free and takes less than a minute.",
      },
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept all major credit cards (Visa, Mastercard, American Express, Discover), PayPal, Apple Pay, Google Pay, and Shop Pay. All transactions are processed securely using industry-standard encryption. We do not store your complete credit card information on our servers.",
      },
      {
        question: "Is my payment information secure?",
        answer:
          "Yes, we take security seriously. All payment information is encrypted using SSL technology and processed through secure payment gateways. We are PCI DSS compliant and never store your complete credit card details. Your financial information is protected with the same level of security used by major financial institutions.",
      },
      {
        question: "Do you offer gift cards?",
        answer:
          "Yes, we offer digital gift cards in denominations from ₹4,000 to ₹40,000. Gift cards are delivered via email and can be used for any purchase on our website. They never expire and can be combined with promotional codes. Gift cards make perfect presents for any occasion and allow recipients to choose exactly what they love.",
      },
      {
        question: "Can I use multiple discount codes?",
        answer:
          "Only one promotional code can be used per order. Discount codes cannot be combined with other offers unless specifically stated. Gift cards can be used in combination with promotional codes. If you have multiple codes, we recommend using the one that provides the greatest discount.",
      },
    ],
  },
  {
    category: "Sustainability & Ethics",
    questions: [
      {
        question: "Are your products sustainably made?",
        answer:
          "Sustainability is core to our brand. We prioritize natural and organic materials, work with ethical manufacturers, minimize waste in our production process, and use eco-friendly packaging. We're continuously working to improve our environmental impact and are transparent about our journey. Visit our Sustainability page for detailed information.",
      },
      {
        question: "Where are your products manufactured?",
        answer:
          "Our products are crafted by skilled artisans in Italy, Portugal, and select facilities in Asia that meet our strict ethical standards. We maintain long-term relationships with our manufacturing partners and regularly audit facilities to ensure fair labor practices, safe working conditions, and environmental responsibility.",
      },
      {
        question: "What is your packaging made from?",
        answer:
          "We use recyclable and biodegradable packaging materials whenever possible. Our shipping boxes are made from recycled cardboard, tissue paper is acid-free and recyclable, and we've eliminated plastic bags in favor of reusable cotton dust bags for certain items. We're constantly seeking ways to reduce packaging waste.",
      },
      {
        question: "Do you have a recycling program?",
        answer:
          "We're developing a garment recycling program that will allow customers to return worn Luxora items for responsible recycling or upcycling. In the meantime, we encourage donating gently used items to local charities or textile recycling programs. Stay tuned for updates on our official recycling initiative.",
      },
    ],
  },
];

const FAQ = () => {
  // Scroll to anchor on page load if hash exists
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      }
    }
  }, []);

  return (
    <Layout>
      <div className="pt-32 pb-24 bg-background">
        <div className="container mx-auto px-6 max-w-4xl">
          {/* Header */}
          <div className="text-center mb-16">
            <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-3">
              Support
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Find answers to common questions about orders, shipping, returns,
              and more. Can't find what you're looking for? Our customer service
              team is here to help.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="mb-12 p-6 bg-cream rounded-sm">
            <h3 className="font-medium text-foreground mb-4">Jump to Section:</h3>
            <div className="flex flex-wrap gap-3">
              {faqCategories.map((category, index) => {
                const anchorId = category.category.toLowerCase().replace(/\s+&\s+/g, '-').replace(/\s+/g, '-');
                return (
                  <a
                    key={index}
                    href={`#${anchorId}`}
                    className="px-4 py-2 text-sm border border-border rounded-sm hover:border-gold hover:text-gold transition-colors"
                  >
                    {category.category}
                  </a>
                );
              })}
            </div>
          </div>

          {/* FAQ Categories */}
          <div className="space-y-12">
            {faqCategories.map((category, categoryIndex) => {
              // Create anchor ID from category name
              const anchorId = category.category.toLowerCase().replace(/\s+&\s+/g, '-').replace(/\s+/g, '-');
              
              return (
                <div key={categoryIndex} id={anchorId}>
                  <h2 className="font-serif text-2xl text-foreground mb-6 pb-3 border-b border-border">
                    {category.category}
                  </h2>
                <Accordion type="single" collapsible className="space-y-4">
                  {category.questions.map((faq, faqIndex) => (
                    <AccordionItem
                      key={faqIndex}
                      value={`${categoryIndex}-${faqIndex}`}
                      className="border border-border rounded-sm px-6 hover:border-gold transition-colors"
                    >
                      <AccordionTrigger className="text-left font-medium text-foreground hover:text-gold hover:no-underline py-5">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
                </div>
              );
            })}
          </div>

          {/* Contact Section */}
          <div className="mt-20 bg-cream p-8 md:p-12 rounded-sm text-center">
            <h3 className="font-serif text-2xl text-foreground mb-3">
              Still Have Questions?
            </h3>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Our customer service team is available Monday through Friday, 9am
              to 6pm EST. We typically respond within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gold" size="lg" asChild>
                <Link to="/contact">
                  <Mail className="mr-2 h-4 w-4" />
                  Contact Us
                </Link>
              </Button>
              <Button variant="goldOutline" size="lg" asChild>
                <a href="mailto:support@luxoralifestyle.com">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Email Support
                </a>
              </Button>
            </div>
            <div className="mt-8 pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground mb-2">
                <strong>Customer Service Hours:</strong>
              </p>
              <p className="text-sm text-muted-foreground">
                Monday - Friday: 9:00 AM - 6:00 PM EST
              </p>
              <p className="text-sm text-muted-foreground">
                Saturday - Sunday: Closed
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              to="/new-arrivals"
              className="p-6 border border-border rounded-sm hover:border-gold transition-colors group text-center"
            >
              <h4 className="font-medium text-foreground mb-2 group-hover:text-gold transition-colors">
                Shop Collection
              </h4>
              <p className="text-sm text-muted-foreground">
                Browse our curated selection
              </p>
            </Link>
            <Link
              to="/about"
              className="p-6 border border-border rounded-sm hover:border-gold transition-colors group text-center"
            >
              <h4 className="font-medium text-foreground mb-2 group-hover:text-gold transition-colors">
                Our Story
              </h4>
              <p className="text-sm text-muted-foreground">
                Learn about Luxora Lifestyle
              </p>
            </Link>
            <Link
              to="/blog"
              className="p-6 border border-border rounded-sm hover:border-gold transition-colors group text-center"
            >
              <h4 className="font-medium text-foreground mb-2 group-hover:text-gold transition-colors">
                The Journal
              </h4>
              <p className="text-sm text-muted-foreground">
                Lifestyle inspiration & tips
              </p>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default FAQ;
