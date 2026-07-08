import Link from "next/link";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-bg/70 backdrop-blur-md">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="#top" className="font-semibold tracking-tight text-white">
          Robert Anadu
        </Link>
        <div className="flex items-center gap-6 text-sm text-gray-400">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-white transition-colors">
              {l.label}
            </a>
          ))}
          <a
            href="https://github.com/ranadu"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-border px-3 py-1.5 text-white hover:border-accent hover:text-accent transition-colors"
          >
            GitHub
          </a>
        </div>
      </nav>
    </header>
  );
}
