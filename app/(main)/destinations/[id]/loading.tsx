import { Container } from "@/components/ui/Container";

export default function DestinationDetailLoading() {
  return (
    <section className="py-10 sm:py-14">
      <Container>
        <div className="animate-pulse space-y-8">
          <div className="h-4 w-48 rounded bg-surface-elevated" />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.35fr_1fr]">
            <div className="aspect-[16/10] w-full rounded-3xl bg-surface-elevated" />
            <div className="h-80 rounded-3xl border border-border bg-surface p-6 space-y-4">
              <div className="h-8 w-3/4 rounded bg-surface-elevated" />
              <div className="h-5 w-1/3 rounded bg-surface-elevated" />
              <div className="h-10 w-1/2 rounded bg-surface-elevated" />
              <div className="h-12 w-full rounded-xl bg-surface-elevated" />
            </div>
          </div>

          <div className="h-48 w-full rounded-2xl border border-border bg-surface" />
        </div>
      </Container>
    </section>
  );
}
