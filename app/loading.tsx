import { Container } from "@/components/ui/Container";

export default function RootLoading() {
  return (
    <div className="min-h-screen bg-background py-16">
      <Container>
        <div className="space-y-8 animate-pulse">
          <div className="h-64 w-full rounded-3xl bg-surface-elevated" />
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-72 rounded-2xl border border-border bg-surface"
              />
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
