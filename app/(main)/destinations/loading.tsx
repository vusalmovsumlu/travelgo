import { Container } from "@/components/ui/Container";

export default function DestinationsLoading() {
  return (
    <section className="py-12 sm:py-16">
      <Container>
        <div className="animate-pulse space-y-8">
          <div className="mx-auto flex max-w-xl flex-col items-center space-y-3">
            <div className="h-6 w-36 rounded-full bg-surface-elevated" />
            <div className="h-10 w-64 rounded-xl bg-surface-elevated" />
            <div className="h-4 w-full rounded-lg bg-surface-elevated" />
          </div>

          <div className="h-24 w-full rounded-2xl border border-border bg-surface" />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-border bg-surface"
              >
                <div className="aspect-[16/10] w-full bg-surface-elevated" />
                <div className="space-y-3 p-5">
                  <div className="h-5 w-2/3 rounded bg-surface-elevated" />
                  <div className="h-4 w-1/2 rounded bg-surface-elevated" />
                  <div className="flex items-center justify-between pt-2">
                    <div className="h-4 w-24 rounded bg-surface-elevated" />
                    <div className="h-8 w-24 rounded-lg bg-surface-elevated" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
