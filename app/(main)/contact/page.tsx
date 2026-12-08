import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the TravelGo team.",
};

export default function ContactPage() {
  return (
    <section className="py-12">
      <Container>
        <div className="mx-auto mb-10 max-w-xl text-center">
          <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-2 text-muted">
            Have a question or need help planning your trip? Send us a message.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <div className="flex items-center gap-4 rounded-xl border border-border bg-surface p-5">
              <Mail className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted">Email</p>
                <p className="font-semibold text-foreground">
                  support@travelgo.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-xl border border-border bg-surface p-5">
              <Phone className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted">Phone</p>
                <p className="font-semibold text-foreground">
                  +994 50 123 45 67
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-xl border border-border bg-surface p-5">
              <MapPin className="h-5 w-5 text-primary" />
              <div>
                <p className="text-xs text-muted">Address</p>
                <p className="font-semibold text-foreground">
                  Baku, Azerbaijan
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-surface p-6">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
