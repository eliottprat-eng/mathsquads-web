// Server component that injects a JSON-LD <script> into the page.
// Rendered on the server so crawlers receive the structured data in the HTML.

export default function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // « < » échappé : un texte contenant </script> ne peut pas sortir de la balise.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
