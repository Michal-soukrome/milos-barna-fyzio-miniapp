import Link from "next/link";
import Container from "@/components/Container";

export default function NotFound() {
  return (
    <Container>
      <Container as="section" size="reading" className="py-20 text-center">
        <p className="font-display text-8xl font-semibold text-brand/25 italic">404</p>
        <h1 className="mt-4 text-4xl font-semibold">Tuto stránku se nepodařilo najít</h1>
        <p className="mt-4 text-lg text-ink-soft">Odkaz je zastaralý nebo adresa neexistuje. Začněte znovu od úvodu.</p>
        <Link href="/" className="btn-primary mt-8">Zpět na úvod</Link>
      </Container>
    </Container>
  );
}
