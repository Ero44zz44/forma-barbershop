import { InstagramLogo, FacebookLogo } from "@phosphor-icons/react/dist/ssr";
import { site, navLinks } from "@/lib/content";

export default function Footer() {
  return (
    <footer
      className="px-6 md:px-10 py-10"
      style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <span
          className="text-[13px] tracking-[0.25em] uppercase"
          style={{ fontFamily: "var(--font-syne)", fontWeight: 800, color: "#5a5a5a" }}
        >
          {site.name}
        </span>

        {/* Nav links */}
        <nav className="flex items-center gap-6 flex-wrap justify-center">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs tracking-wide transition-colors duration-300 hover:text-[#f0ede6]"
              style={{ fontFamily: "var(--font-jakarta)", color: "#5a5a5a" }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: social + copyright */}
        <div className="flex items-center gap-4">
          <a
            href={site.social.instagram}
            className="transition-colors duration-300 hover:text-[#f0ede6]"
            style={{ color: "#5a5a5a" }}
            aria-label="Instagram"
          >
            <InstagramLogo size={16} />
          </a>
          <a
            href={site.social.facebook}
            className="transition-colors duration-300 hover:text-[#f0ede6]"
            style={{ color: "#5a5a5a" }}
            aria-label="Facebook"
          >
            <FacebookLogo size={16} />
          </a>
          <span
            className="text-[11px] ml-2"
            style={{ fontFamily: "var(--font-jakarta)", color: "#3a3a3a" }}
          >
            &copy; {new Date().getFullYear()} {site.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
