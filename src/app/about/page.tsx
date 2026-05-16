import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";

export default function AboutPage() {
  return (
    <Container className="space-y-8">
      <Card className="p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
          About Us
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950">
          We help teams build better web experiences.
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600">
          Our company focuses on creating digital products that are simple, reliable,
          and easy to maintain. We believe that good software should not only work well
          but also be easy for teams to understand and improve over time.
        </p>
      </Card>

      <section className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="text-xl font-bold text-slate-950">Vision</h2>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            To become a trusted technology partner for teams that care about quality,
            usability, and long-term maintainability.
          </p>
        </Card>

        <Card>
          <h2 className="text-xl font-bold text-slate-950">Mission</h2>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            To deliver clean, user-friendly, and scalable web applications through strong
            collaboration between design, product, and engineering.
          </p>
        </Card>
      </section>
    </Container>
  );
}