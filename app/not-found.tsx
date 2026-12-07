import Link from "next/link";
import Container from "@/components/Container";

export default function NotFound() {
  return (
    <Container>
      <Container as="section" size="reading" className="reference-card px-6 py-12 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight">Tuto stránku se nepodařilo najít</h1>
        <p className="mt-4 text-[#5d7380]">Odkaz je zastaralý nebo adresa neexistuje.</p>
        <Link href="/" className="btn-primary mt-8">Zpět na úvod</Link>
      </Container>
    </Container>
  );
}
