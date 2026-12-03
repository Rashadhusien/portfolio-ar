import Link from "next/link";
import { navLinks, siteSettings as fallbackSettings } from "@/lib/data";
import { Shelf, Wordmark } from "@/components/brand";
import { SEASON_DECOR, type Season } from "@/lib/seasons";

type FooterProps = {
  season?: Season | null;
  links?: { label: string; href: string }[];
  description?: string;
  contact?: { email: string; whatsappNumber: string };
  socialLinks?: { platform: string; url: string; iconUrl: string }[];
};

function displayPhone(raw: string) {
  const digits = raw.replace(/[^\d+]/g, "");
  return digits.startsWith("+20") ? `0${digits.slice(3)}` : digits;
}

const linkClass =
  "inline-flex min-h-10 items-center text-[0.9375rem] text-chalk/90 underline decoration-transparent underline-offset-4 transition-[text-decoration-color,color] duration-200 hover:text-chalk hover:decoration-mustard";

/**
 * The page ends on the same scene it opens with: the coral wall and a row
 * of books, then the walnut shelf itself carries the links. Chalk on walnut
 * is 7.2:1, so small text is fine there (it would not be on coral).
 */
export function Footer({ links = navLinks, description, contact, socialLinks: propLinks, season = null }: FooterProps) {
  const socialLinks = propLinks
    ? propLinks.map((s) => ({ platform: s.platform, url: s.url }))
    : fallbackSettings.socialLinks;
  const desc = description ?? fallbackSettings.description;
  const email = contact?.email || "berrydeniz0@gmail.com";
  const whatsapp = contact?.whatsappNumber || "+201150153088";

  return (
    <footer>
      <div className="bg-coral pt-14">
        <div className="container-page pb-10">
          <Wordmark tone="coral" size="lg" />
          {season && (
            // Chalk on coral is fine at this size (Lalezar 1.75rem, bold face).
            <p className="mt-4 font-display text-[1.75rem] leading-tight text-chalk text-shadow-title">
              {SEASON_DECOR[season].greeting.ar}
            </p>
          )}
        </div>
        <Shelf books={32} className="h-14 sm:h-16" plank="thin" season={season} />
      </div>

      <div className="bg-walnut text-chalk">
        <div className="container-page grid gap-10 py-12 md:grid-cols-12">
          <p className="max-w-[28rem] text-[0.9375rem] leading-7 text-chalk/90 md:col-span-5">{desc}</p>

          <nav aria-label="روابط التذييل" className="md:col-span-3">
            <h2 className="font-display text-xl text-chalk">الأقسام</h2>
            <ul className="mt-3 grid">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="font-display text-xl text-chalk">التواصل</h2>
            <ul className="mt-3 grid">
              <li>
                <a href={`mailto:${email}`} className={linkClass}>
                  <bdi>{email}</bdi>
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  واتساب&nbsp;<bdi dir="ltr">{displayPhone(whatsapp)}</bdi>
                </a>
              </li>
              {socialLinks.map((social) => (
                <li key={social.url}>
                  <a href={social.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {social.platform}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-chalk/20">
          <p className="container-page py-5 text-sm text-chalk/80">
            <bdi>Books with Arwa</bdi> © {new Date().getFullYear()} · جميع الحقوق محفوظة
          </p>
        </div>
      </div>
    </footer>
  );
}
