import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/LinkButton";

export default function NotFoundPage() {
  return (
    <Container>
      <Card className="text-center">
        <h1 className="text-3xl font-bold text-slate-950">Page not found</h1>

        <p className="mt-3 text-sm text-slate-600">
          The page you are looking for does not exist.
        </p>

        <LinkButton
          href="/"
          className="mt-5"
          aria-label="Go back to home page"
        >
          Back to Home
        </LinkButton>
      </Card>
    </Container>
  );
}