import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Services } from "@/components/services";
import { Portfolio } from "@/components/portfolio";
import { Pricing } from "@/components/pricing";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Books, type BookItem } from "@/components/books";
import { SeasonStrip } from "@/components/brand";
import { resolveSeason } from "@/lib/seasons";
import { navLinks } from "@/lib/data";
import { BOOK_COVER_TONES, BOOK_GENRES, type BookCoverTone, type BookGenre } from "@/lib/books";
import {
  getSiteSettings,
  getHeroContent,
  getAboutContent,
  getServices,
  getPreviousWorks,
  getPricingPackages,
  getContactInfo,
  getSocialLinks,
  getBooks,
} from "@/lib/data-server";
import { isSafeImageSrc, isSafeLink, isSafeMediaSrc } from "@/lib/validation/url";

// Statically generated. Admin Server Actions call revalidatePath("/") after
// every change, so edits show up immediately; the hourly revalidation is only
// a safety net for changes made directly in the database.
export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  // The share image comes from app/opengraph-image.tsx (brand wordmark).
  const settings = await getSiteSettings();
  const favicon =
    settings.faviconUrl && isSafeImageSrc(settings.faviconUrl) ? settings.faviconUrl : null;

  return {
    title: { absolute: settings.metaTitle },
    description: settings.metaDescription,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      url: "/",
      title: settings.metaTitle,
      description: settings.metaDescription,
      siteName: settings.brandName,
      locale: settings.ogLocale,
    },
    twitter: {
      card: "summary_large_image",
      title: settings.metaTitle,
      description: settings.metaDescription,
    },
    ...(favicon && { icons: { icon: favicon, apple: favicon } }),
  };
}

export default async function Page() {
  const [siteSettings, hero, about, services, works, pricing, contact, social, bookRows] =
    await Promise.all([
      getSiteSettings(),
      getHeroContent(),
      getAboutContent(),
      getServices(),
      getPreviousWorks(),
      getPricingPackages(),
      getContactInfo(),
      getSocialLinks(),
      getBooks(),
    ]);

  // Defence in depth: drop rows saved before URL validation existed that
  // next/image can't render (would crash the page) or that carry unsafe links.
  const safeSocial = social.filter(
    (s) => isSafeLink(s.url) && isSafeImageSrc(s.iconUrl),
  );
  const safeWorks = works.filter(
    (w) => isSafeMediaSrc(w.videoUrl) && isSafeLink(w.externalSourceUrl),
  );
  const hostOf = (url: string) => {
    try {
      return new URL(url).hostname;
    } catch {
      return "";
    }
  };
  const safeHref = (href: string) => (isSafeLink(href) ? href : "#");

  // Map DB -> UI shapes with fallback to hardcoded if DB empty (allows build even without DB connection)
  const heroProps = hero
    ? {
        title: hero.title,
        subtitle: hero.subtitle,
        ctaButtons: [
          {
            text: hero.ctaButtonText1,
            href: safeHref(hero.ctaButtonLink1),
            variant: hero.ctaButtonVariant1,
          },
          {
            text: hero.ctaButtonText2,
            href: safeHref(hero.ctaButtonLink2),
            variant: hero.ctaButtonVariant2,
          },
        ],
        profileImage: {
          url: isSafeImageSrc(hero.profileImageUrl) ? hero.profileImageUrl : "",
          alt: hero.profileImageAlt,
        },
        socialLinks:
          safeSocial.map((s: any) => ({
            platform: s.platform,
            url: s.url,
            icon: s.iconUrl,
          })) ?? undefined,
      }
    : undefined;

  const aboutProps = about?.content
    ? {
        title: about.content.title,
        content: about.content.content,
        features: about.features?.map((f: any) => f.feature) ?? [],
        stats:
          about.stats?.map((s: any) => ({
            title: s.title,
            description: { followers: s.followers },
          })) ?? [],
      }
    : undefined;

  const servicesProps = services?.length
    ? {
        title: siteSettings.servicesTitle,
        items: services.map((s: any) => ({
          id: s.id,
          name: s.name,
          description: s.description,
          icon: s.icon,
        })),
      }
    : undefined;

  const portfolioProps = safeWorks.length
    ? {
        title: siteSettings.portfolioTitle,
        // "All reviews" points at the TikTok profile from the social links.
        moreUrl: safeSocial.find((s) => /(^|\.)tiktok\.com$/i.test(hostOf(s.url)))?.url,
        items: safeWorks.map((w: any) => ({
          id: w.id,
          title: w.title,
          video: { url: w.videoUrl, alt: w.videoAlt },
          link: w.externalSourceUrl,
        })),
      }
    : undefined;

  const pricingProps = pricing?.length
    ? {
        title: siteSettings.pricingTitle,
        note: siteSettings.pricingNote || undefined,
        packages: pricing.map((p: any) => ({
          id: p.id,
          name: p.name,
          description: p.description,
          price: p.price,
          features: p.features?.map((f: any) => f.feature) ?? [],
          highlighted: p.isPopular,
        })),
      }
    : undefined;

  const contactProps =
    contact || safeSocial.length
      ? {
          email: contact?.email,
          whatsapp: contact?.whatsappNumber,
          socialLinks:
            safeSocial.map((s: any) => ({
              platform: s.platform,
              url: s.url,
              icon: s.iconUrl,
            })) ?? undefined,
          packages: pricing.map((p) => p.name),
        }
      : undefined;

  // «قرأت مؤخرًا»: drop rows with unsafe links/covers, unknown genres or tones.
  const bookItems: BookItem[] = bookRows.map((b) => ({
    id: b.id,
    title: b.title,
    author: b.author,
    rating: b.rating,
    verdict: b.verdict,
    genres: b.genres.filter((g): g is BookGenre => (BOOK_GENRES as readonly string[]).includes(g)),
    pages: b.pages,
    coverUrl: b.coverUrl && isSafeImageSrc(b.coverUrl) ? b.coverUrl : null,
    coverTone: (BOOK_COVER_TONES as readonly string[]).includes(b.coverTone)
      ? (b.coverTone as BookCoverTone)
      : "coral",
    readAt: b.readAt,
    reviewUrl: b.reviewUrl && isSafeLink(b.reviewUrl) ? b.reviewUrl : null,
  }));
  const links = bookItems.length ? navLinks : navLinks.filter((l) => l.href !== "#books");

  // "auto" follows the calendar; the hourly revalidation switches it on time.
  const season = resolveSeason(siteSettings.seasonTheme);

  return (
    <main className="min-h-screen" data-season={season ?? undefined}>
      {season && <SeasonStrip season={season} />}
      {bookItems.length > 0 && <BooksJsonLd books={bookItems} />}
      <Header links={links} />
      <Hero data={heroProps} season={season} />
      <About data={aboutProps} />
      <Services data={servicesProps} />
      <Portfolio data={portfolioProps} />
      <Books title={siteSettings.booksTitle} items={bookItems} />
      <Pricing data={pricingProps} />
      <Contact data={contactProps} />
      <Footer
        links={links}
        description={siteSettings?.metaDescription}
        contact={contact ?? undefined}
        socialLinks={safeSocial.length ? safeSocial : undefined}
      />
    </main>
  );
}

const REVIEWER = { "@type": "Person", name: "Arwa Mahmoud", alternateName: "أروى محمود" };

/** Review structured data so search engines can show her ratings. */
function BooksJsonLd({ books }: { books: BookItem[] }) {
  const data = {
    "@context": "https://schema.org",
    "@graph": books.map((b) => ({
      "@type": "Review",
      inLanguage: "ar",
      itemReviewed: {
        "@type": "Book",
        name: b.title,
        author: { "@type": "Person", name: b.author },
        ...(b.pages ? { numberOfPages: b.pages } : {}),
        ...(b.coverUrl?.startsWith("https://") ? { image: b.coverUrl } : {}),
      },
      reviewRating: { "@type": "Rating", ratingValue: b.rating, bestRating: 5, worstRating: 0 },
      author: REVIEWER,
      reviewBody: b.verdict,
      ...(b.readAt ? { datePublished: b.readAt } : {}),
      ...(b.reviewUrl ? { url: b.reviewUrl } : {}),
    })),
  };
  return (
    <script
      type="application/ld+json"
      // JSON in a script tag: escape "<" so text can never close the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
