import Link from "next/link";
import Container from "@/components/Container";

type Crumb = { label: string; href: string };

export default function ReferencePageHero({
  crumbs,
  title,
  description,
}: {
  crumbs: [...Crumb[], { label: string; href?: never }];
  title: string;
  description?: string;
}) {
  return (
    <header className="reference-hero full-bleed">
      <Container className="reference-hero-inner py-10 sm:py-14">
        <nav aria-label="Drobečková navigace" className="mb-6 text-xs text-teal-100">
          {[{ label: "Úvod", href: "/" }, ...crumbs].map((crumb, i, all) => (
            <span key={crumb.label}>
              {i > 0 && <span aria-hidden="true"> / </span>}
              {crumb.href && i < all.length - 1 ? (
                <Link href={crumb.href} className="hover:underline">{crumb.label}</Link>
              ) : (
                <span aria-current="page">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>
        <h1 className="max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#c7dce2]">{description}</p>
        )}
      </Container>
    </header>
  );
}
