import Link from "next/link";

export default function ReferencePageHero({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <header className="reference-hero rounded-3xl px-6 py-10 sm:px-10 sm:py-14">
      <nav aria-label="Drobečková navigace" className="mb-6 text-xs text-teal-100">
        <Link href="/" className="hover:underline">Úvod</Link>
        <span aria-hidden="true"> / </span>
        <span aria-current="page">{label}</span>
      </nav>
      <p className="reference-eyebrow !text-teal-200">{label}</p>
      <h1 className="mt-4 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#c7dce2]">{description}</p>
    </header>
  );
}
