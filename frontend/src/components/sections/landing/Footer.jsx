import { footerData } from "../../../data/landing/constants";

export default function Footer() {
  const { copyright, email, links } = footerData;

  return (
    <footer className="py-5 px-6 md:px-10 border-t border-[#E5E7EB] bg-[#0F1C30]">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row order-2 sm:order-1 items-center justify-between gap-3 text-xs text-white/80">
        {/* Left — copyright */}
        <div className="order-2 sm:order-1">{copyright}</div>

        {/* Right — links */}

        <div className="flex flex-col sm:flex-row items-center gap-2 md:gap-12 order-1 sm:order-2">
          {/* Email */}
          <a
            href={`mailto:${email}`}
            className="hover:text-[#2563EB] transition-colors duration-200"
          >
            {email}
          </a>
          <div className="flex items-center gap-2">

            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#2563EB] transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
