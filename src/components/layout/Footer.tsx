import { company, navLinks } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-[#0a0f1e] text-white/80">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-display text-xl font-bold tracking-tight text-white">
              Example <span className="text-accent">Roofing</span> Co.
            </p>
            <p className="mt-3 text-sm text-white/60">{company.tagline}</p>
            <p className="mt-4 text-sm text-white/50">{company.address}</p>
            <a
              href={company.phoneHref}
              className="mt-1 block text-sm text-white/80 transition-colors hover:text-accent"
            >
              {company.phone}
            </a>
            <a
              href={`mailto:${company.email}`}
              className="mt-1 block text-sm text-white/80 transition-colors hover:text-accent"
            >
              {company.email}
            </a>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
              Navigate
            </p>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/80 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="text-white/80 transition-colors hover:text-accent"
                >
                  Get Free Estimate
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
              Credentials
            </p>
            <p className="mt-5 text-sm leading-relaxed text-white/70">
              {company.trustLine}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row md:items-center">
          <p>© 2026 Example Roofing Co. All rights reserved.</p>
          <p>Website by Nexaly Digital</p>
        </div>
      </div>
    </footer>
  );
}
