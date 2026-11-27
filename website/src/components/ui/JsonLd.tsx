type JsonLdProps = { data: Record<string, unknown> };

/** Structured data; `<` is escaped to keep the payload inert inside the script tag. */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
