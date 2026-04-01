import Link from "next/link";
import { company } from "@/data/company";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/service-area", label: "Service Area" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 mt-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-stone-700">
          {/* Brand */}
          <div>
            <p className="font-heading text-white text-lg tracking-widest uppercase mb-1">
              Dunavant Engineering
            </p>
            <p className="text-stone-400 text-sm tracking-wide uppercase mb-4">
              &amp; Construction, Inc.
            </p>
            <p className="text-stone-500 text-sm leading-relaxed">
              Family-owned civil contractor serving Southside Virginia since 1965.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-heading text-white text-sm tracking-widest uppercase mb-4">
              Navigation
            </p>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-stone-400 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-heading text-white text-sm tracking-widest uppercase mb-4">
              Contact
            </p>
            <address className="not-italic space-y-2 text-sm text-stone-400">
              <p>{company.address.street}</p>
              <p>
                {company.address.city}, {company.address.state}{" "}
                {company.address.zip}
              </p>
              <p className="pt-2">
                <a
                  href={`tel:${company.phone}`}
                  className="hover:text-white transition-colors"
                >
                  {company.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${company.email}`}
                  className="hover:text-white transition-colors"
                >
                  {company.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-stone-600">
          <p>
            © {new Date().getFullYear()} Dunavant Engineering and Construction,
            Inc. All rights reserved.
          </p>
          <p>
            VA Contractor License #{company.license.number} ·{" "}
            {company.license.type}
          </p>
        </div>
      </div>
    </footer>
  );
}
