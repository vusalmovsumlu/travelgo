import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DESTINATIONS, getDestinationById } from "@/lib/data";
import { DestinationDetailView } from "@/components/DestinationDetailView";
import { Container } from "@/components/ui/Container";

export function generateStaticParams() {
  return DESTINATIONS.map((destination) => ({
    id: destination.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const destination = getDestinationById(id);

  if (!destination) {
    return {
      title: "Destination Not Found",
    };
  }

  return {
    title: `${destination.name}, ${destination.country}`,
    description: destination.shortDescription,
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const destination = getDestinationById(id);

  if (!destination) {
    notFound();
  }

  return (
    <section className="py-10 sm:py-14">
      <Container>
        <DestinationDetailView destination={destination} />
      </Container>
    </section>
  );
}
