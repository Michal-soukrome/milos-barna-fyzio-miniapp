import Link from "next/link";
import PageContainer from "@/components/PageContainer";

export default function NotFound() {
  return (
    <PageContainer>
      <section className="reference-card mx-auto max-w-2xl px-6 py-12 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight">Tuto stránku se nepodařilo najít</h1>
        <p className="mt-4 text-[#5d7380]">Odkaz je zastaralý nebo adresa neexistuje.</p>
        <Link href="/" className="btn-primary mt-8">Zpět na úvod</Link>
      </section>
    </PageContainer>
  );
}
