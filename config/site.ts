/**
 * Single source of truth for site identity and public-facing copy.
 * Update here when contact info or hero content changes.
 */
export const site = {
  name: "Ancaster Mosque",
  tagline:
    "A place of prayer, learning, and community in Ancaster, Ontario",
  locationLine: "Ancaster, Ontario, Canada",
  email: "info@ancastermosque.ca",
  timezone: "America/Toronto",
  locale: "en-CA",
  hero: {
    imageSrc: "/mosque.jpeg",
    imageAlt: "Ancaster Mosque",
    title: "Welcome to Ancaster Mosque",
  },
  footer: {
    blurb:
      "Serving the Muslim community of Ancaster, Ontario with prayer, education, and fellowship.",
  },
  quranClasses: {
    title: "Quran Classes Every Saturday",
    body: "Join us at 12:00 PM for Tajweed, memorization, and Tafsir — open to all ages and levels.",
    ctaLabel: "Learn More",
  },
  /** Full `/quran-classes` page (home uses `quranClasses` teaser only). */
  quranClassesPage: {
    pageTitle: "Quran Classes",
    intro:
      "Join our weekly Quran classes and deepen your understanding of the Holy Quran in a welcoming, supportive environment.",
    scheduleTitle: "Weekly Schedule",
    scheduleItems: [
      {
        id: "time",
        text: "Every Saturday at 12:00 PM. Classes run for approximately 1.5 hours.",
      },
      {
        id: "location",
        text: "Ancaster Mosque. Ancaster, Ontario, Canada.",
      },
      {
        id: "audience",
        text: "Open to All Ages. Beginners and advanced students welcome. Classes cover Tajweed, memorization, and Tafsir.",
      },
    ],
    ctaTitle: "Interested in Joining?",
    ctaBody:
      "Contact us to register or simply show up on Saturday at noon.",
    ctaButtonLabel: "Contact Us",
  },
  prayerTimes: {
    sectionTitle: "Today's Prayer Times",
    disclaimer:
      "Times are illustrative; confirm with your local timetable or mosque announcement.",
  },
  donate: {
    title: "Support Our Mosque",
    description:
      "Your donation helps maintain the mosque and support community programs.",
  },
} as const;

/** Use with Next.js `metadata` / `generateMetadata` so SEO stays in sync with `site`. */
export const siteMetadata = {
  title: site.name,
  description: site.tagline,
} as const;
