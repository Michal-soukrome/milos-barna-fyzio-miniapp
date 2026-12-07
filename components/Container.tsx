/**
 * The site's only layout widths – change them here, not inline.
 *
 * - "page"    – outer page width with side gutters (header, footer, pages, bands).
 * - "reading" – comfortable width for long text; used *inside* a page container,
 *               so it has no gutters of its own.
 *
 * Full-width backgrounds: put a `Container` inside an element with `.full-bleed`.
 */
const WIDTHS = {
  page: "safe-area-inline max-w-7xl",
  reading: "max-w-4xl",
} as const;

type Props = React.HTMLAttributes<HTMLElement> & {
  as?: "div" | "section" | "article" | "aside" | "header" | "footer" | "p";
  size?: keyof typeof WIDTHS;
};

export default function Container({ as: Tag = "div", size = "page", className = "", ...rest }: Props) {
  return <Tag className={`mx-auto w-full ${WIDTHS[size]} ${className}`} {...rest} />;
}
