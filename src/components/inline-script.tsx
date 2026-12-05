// A script that runs while the HTML is parsed, before the first paint. On the client React renders it
// as text/plain, so it never runs twice and React does not warn (Next's "preventing flash" guide).
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
