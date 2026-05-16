import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/LinkButton";

const companyStats = [
  { label: "Articles Managed", value: "CMS" },
  { label: "Data Storage", value: "LocalStorage" },
  { label: "Built With", value: "Next.js" },
];

export default function HomePage() {
  return (
    <Container className="space-y-12">
      <Card className="grid gap-8 p-8 lg:grid-cols-[1.2fr_0.8fr] lg:p-12">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
            Company Profile
          </p>

          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-slate-950 md:text-6xl">
            Building clean digital products for modern teams.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
            We are a product-focused company that helps teams turn ideas into reliable,
            maintainable, and user-friendly web applications.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton
              href="/articles"
              className="px-5 py-3"
              aria-label="Explore company articles"
            >
              Explore Articles
            </LinkButton>

            <LinkButton
              href="/articles/new"
              variant="secondary"
              className="px-5 py-3"
              aria-label="Create a new article"
            >
              Create Article
            </LinkButton>
          </div>
        </div>

        <div className="rounded-3xl bg-slate-950 p-6 text-white">
          <p className="text-sm font-medium text-slate-300">Mission</p>

          <p className="mt-3 text-2xl font-semibold leading-snug">
            Deliver simple, useful, and maintainable digital solutions.
          </p>

          <div className="mt-8 grid gap-3">
            {companyStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-white/10 p-4"
              >
                <p className="text-sm text-slate-300">{stat.label}</p>
                <p className="mt-1 text-lg font-semibold">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <h2 className="text-lg font-bold text-slate-950">Clean Structure</h2>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            The project separates pages, components, types, and data helpers for better
            maintainability.
          </p>
        </Card>

        <Card>
          <h2 className="text-lg font-bold text-slate-950">CRUD Ready</h2>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            Users can create, read, update, and delete articles with persistent
            LocalStorage data.
          </p>
        </Card>

        <Card>
          <h2 className="text-lg font-bold text-slate-950">Better UX</h2>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            Includes validation, search, sorting, empty states, and responsive layout.
          </p>
        </Card>
      </section>
    </Container>
  );
}