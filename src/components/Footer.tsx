import Link from "next/link";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="bg-[#0a1929] py-10 text-center">
      <ul className="flex justify-center gap-6 mb-4">
        {footerLinks.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-xs text-white/40 hover:text-[var(--color-accent-light)] transition-colors"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      <p className="text-xs text-white/35 tracking-wide">
        &copy; 2026 Hiroshi Fukami. All rights reserved.
      </p>
    </footer>
  );
}
