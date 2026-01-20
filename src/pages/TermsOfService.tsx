import { Layout } from "@/components/layout/Layout";
import { Separator } from "@/components/ui/separator";

const TermsOfService = () => {
  return (
    <Layout>
      <div className="pt-32 pb-24 bg-background">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <p className="text-gold font-medium tracking-[0.3em] uppercase text-sm mb-3">
              Legal
            </p>
            <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-4">
              Terms of Service
            </h1>
            <p className="text-muted-foreground">
              Last updated: December 18, 2024
            </p>
          </div>

          <Separator className="mb-12" />

          <div className="prose prose-neutral max-w-none">
            <section className="mb-12">
              <h2 className="font-serif text-2xl text-foreground mb-4">
                Agreement to Terms
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                These Terms of Service ("Terms") govern your access to and use of the Luxora Lifestyle website, products, and services (collectively, the "Services"). By accessing or using our Services, you agree to be bound by these Terms.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                If you do not agree to these Terms, you may not access or use our Services. We reserve the right to modify these Terms at any time, and your continued use of the Services constitutes acceptance of any changes.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl text-foreground mb-4">
                Eligibility
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                You must be at least 18 years old to use our Services. By using our Services, you represent and warrant that you are at least 18 years of age and have the legal capacity to enter into these Terms. If you are using our Services on behalf of an organization, you represent that you have the authority to bind that organization to these Terms.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl text-foreground mb-4">
                Account Registration
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                To access certain features of our Services, you may need to create an account. When creating an account, you agree to:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Provide accurate, current, and complete information</li>
                <li>Maintain and update your information to keep it accurate</li>
                <li>Maintain the security of your account credentials</li>
                <li>Accept responsibility for all activities under your account</li>
                <li>Notify us immediately of any unauthorized access</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                We reserve the right to suspend or terminate accounts that violate these Terms or engage in fraudulent activity.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl text-foreground mb-4">
                Product Information and Pricing
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We strive to provide accurate product descriptions, images, and pricing. However:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Product colors may vary slightly from images due to screen settings</li>
                <li>We do not warrant that product descriptions are error-free</li>
                <li>Prices are subject to change without notice</li>
                <li>We reserve the right to limit quantities or refuse orders</li>
                <li>We may discontinue products at any time</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                If a product is listed at an incorrect price due to an error, we reserve the right to cancel any orders placed for that product.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl text-foreground mb-4">
                Orders and Payment
              </h2>
              <h3 className="font-medium text-lg text-foreground mb-3">
                Order Acceptance
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Your order is an offer to purchase products from us. We reserve the right to accept or decline your order for any reason. Order confirmation does not constitute acceptance; acceptance occurs when we ship your order.
              </p>
              
              <h3 className="font-medium text-lg text-foreground mb-3">
                Payment
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                You agree to provide current, complete, and accurate payment information. By submitting payment information, you authorize us to charge the total amount to your payment method. We accept major credit cards and other payment methods as indicated on our website.
              </p>

              <h3 className="font-medium text-lg text-foreground mb-3">
                Taxes
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                You are responsible for all applicable taxes. We will collect sales tax where required by law. The tax amount will be calculated and displayed at checkout.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl text-foreground mb-4">
                Shipping and Delivery
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We ship to addresses within the countries we service. Shipping times and costs vary based on destination and shipping method selected. Estimated delivery times are not guaranteed.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Risk of loss and title for products pass to you upon delivery to the carrier. We are not responsible for delays caused by shipping carriers or customs.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                For international orders, you are responsible for all customs duties, taxes, and fees imposed by your country.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl text-foreground mb-4">
                Returns and Refunds
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We want you to be completely satisfied with your purchase. Our return policy includes:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Returns accepted within 30 days of delivery</li>
                <li>Items must be unused, unworn, and in original condition with tags attached</li>
                <li>Original packaging must be included</li>
                <li>Proof of purchase required</li>
                <li>Sale items and limited edition pieces may be final sale</li>
                <li>Return shipping costs are the customer's responsibility unless the item is defective</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Refunds will be processed to the original payment method within 7-10 business days after we receive and inspect the returned item.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl text-foreground mb-4">
                Intellectual Property
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                All content on our website, including text, graphics, logos, images, and software, is the property of Luxora Lifestyle or its licensors and is protected by copyright, trademark, and other intellectual property laws.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                You may not reproduce, distribute, modify, or create derivative works from our content without our express written permission. The Luxora Lifestyle name and logo are trademarks and may not be used without permission.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl text-foreground mb-4">
                Prohibited Uses
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                You agree not to use our Services to:
              </p>
              <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                <li>Violate any laws or regulations</li>
                <li>Infringe on intellectual property rights</li>
                <li>Transmit harmful or malicious code</li>
                <li>Engage in fraudulent activity</li>
                <li>Harass, abuse, or harm others</li>
                <li>Collect user information without consent</li>
                <li>Interfere with the proper functioning of our Services</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Use automated systems to access our Services without permission</li>
              </ul>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl text-foreground mb-4">
                User Content
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you submit reviews, comments, or other content to our Services, you grant us a non-exclusive, royalty-free, perpetual, worldwide license to use, reproduce, modify, and display that content.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                You represent that you own or have the necessary rights to any content you submit and that your content does not violate any third-party rights or applicable laws.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl text-foreground mb-4">
                Disclaimer of Warranties
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                OUR SERVICES AND PRODUCTS ARE PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We do not warrant that our Services will be uninterrupted, error-free, or secure. We do not warrant the accuracy or completeness of any information on our website.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl text-foreground mb-4">
                Limitation of Liability
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                TO THE MAXIMUM EXTENT PERMITTED BY LAW, LUXORA LIFESTYLE SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY, OR ANY LOSS OF DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our total liability to you for any claims arising from your use of our Services shall not exceed the amount you paid us in the twelve months preceding the claim.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl text-foreground mb-4">
                Indemnification
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                You agree to indemnify, defend, and hold harmless Luxora Lifestyle and its officers, directors, employees, and agents from any claims, liabilities, damages, losses, and expenses arising from your use of our Services or violation of these Terms.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl text-foreground mb-4">
                Governing Law and Dispute Resolution
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                These Terms are governed by the laws of the State of New York, without regard to its conflict of law provisions. Any disputes arising from these Terms or your use of our Services shall be resolved through binding arbitration in accordance with the rules of the American Arbitration Association.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                You waive any right to participate in a class action lawsuit or class-wide arbitration.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl text-foreground mb-4">
                Severability
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions shall remain in full force and effect.
              </p>
            </section>

            <section className="mb-12">
              <h2 className="font-serif text-2xl text-foreground mb-4">
                Entire Agreement
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                These Terms, together with our Privacy Policy, constitute the entire agreement between you and Luxora Lifestyle regarding your use of our Services and supersede any prior agreements.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl text-foreground mb-4">
                Contact Information
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                If you have questions about these Terms of Service, please contact us:
              </p>
              <div className="bg-cream p-6 rounded-sm">
                <p className="text-foreground mb-2"><strong>Luxora Lifestyle</strong></p>
                <p className="text-muted-foreground">Email: legal@luxoralifestyle.com</p>
                <p className="text-muted-foreground">Phone: +1 (555) 123-4567</p>
                <p className="text-muted-foreground">Address: 123 Luxury Lane, Fashion District, NY 10001</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TermsOfService;
