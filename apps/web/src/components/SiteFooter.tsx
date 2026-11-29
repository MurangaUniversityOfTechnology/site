export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border px-5 py-6 text-center text-sm text-foreground/60">
      Built by{" "}
      <a
        href="https://bytebarn.org"
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium underline-offset-4 hover:underline"
      >
        ByteBarn
      </a>{" "}
      · bytebarn.org
    </footer>
  );
}
