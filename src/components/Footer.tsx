import { site } from "@/data";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-8 text-soft">
        <p><strong className="text-ink">{site.name}</strong><br />{site.footer}</p>
        <a href="#home" className="link font-semibold">Back to top</a>
      </div>
    </footer>
  );
}
