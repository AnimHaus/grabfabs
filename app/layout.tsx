import type { Metadata } from "next";
import { Anton, Syne, DM_Sans } from "next/font/google";
import "./globals.css";
import LenisProvider from "./components/LenisProvider";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { CartProvider } from "./lib/cartContext";
import PageTransitionProvider from "./components/PageTransitionProvider";
import ConsoleLogger from "./components/ConsoleLogger";
import ProductStoreInitializer from "./components/ProductStoreInitializer";
import { fetchProductsWithImages } from "./lib/products";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const SITE_URL = "https://grabfabs.in";
const OG_IMAGE = `${SITE_URL}/og.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Grabfabs — Feel Good, On the Go Foods",
    template: "%s | Grabfabs",
  },
  description:
    "Grabfabs brings you Feel Good, On the Go foods for hustlers. Smart nutrition without the junk — muesli, peanut butter, energy bites, gluten-free bread, makhana and more.",
  keywords: [
    "healthy snacks India",
    "healthy food Kolkata",
    "healthy snacks Kolkata",
    "healthy food Chinsurah",
    "healthy snacks Chinsurah",
    "healthy food Chandannagar",
    "healthy snacks Chandannagar",
    "healthy food delivery Hooghly",
    "healthy snacks Hooghly",
    "healthy food West Bengal",
    "feel good food India",
    "on the go healthy food",
    "muesli India",
    "muesli Kolkata",
    "natural peanut butter India",
    "energy bites India",
    "gluten-free bread India",
    "makhana snacks",
    "healthy food delivery India",
    "Grabfabs",
    "clean eating India",
    "fitness nutrition India",
    "healthy snacks West Bengal",
    "no junk food India",
    "nutritious snacks online India",
  ],
  authors: [{ name: "Grabfabs", url: SITE_URL }],
  creator: "Grabfabs",
  publisher: "Grabfabs",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Grabfabs",
    title: "Grabfabs — Feel Good, On the Go Foods",
    description:
      "Smart nutrition without the junk. Muesli, peanut butter, energy bites, gluten-free bread and makhana — for busy, health-conscious hustlers.",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Grabfabs – Feel Good, On the Go Foods" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Grabfabs — Feel Good, On the Go Foods",
    description:
      "Smart nutrition without the junk — muesli, peanut butter, energy bites, gluten-free bread and makhana.",
    images: [OG_IMAGE],
  },
  alternates: { canonical: SITE_URL },
  category: "food",
  other: {
    "geo.region": "IN-WB",
    "geo.placename": "Chinsurah, Chandannagar, Hooghly, West Bengal, India",
    "geo.position": "22.8998;88.3967",
    ICBM: "22.8998, 88.3967",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Grabfabs",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#logo`,
        url: `${SITE_URL}/logo_alt.png`,
        width: 512,
        height: 512,
        caption: "Grabfabs",
      },
      sameAs: [
        "https://instagram.com/awakynn.yoga",
        "https://www.youtube.com/@awakynn.yogaofficial",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+91-91132-93167",
          contactType: "customer support",
          areaServed: "IN",
          availableLanguage: ["English", "Bengali", "Hindi"],
        },
        {
          "@type": "ContactPoint",
          telephone: "+91-82769-38020",
          contactType: "customer support",
          areaServed: "IN",
          availableLanguage: ["English", "Bengali", "Hindi"],
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Grabfabs",
      publisher: { "@id": `${SITE_URL}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/products?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": ["Store", "LocalBusiness"],
      "@id": `${SITE_URL}/#store`,
      name: "Grabfabs",
      url: SITE_URL,
      description:
        "Feel Good, On the Go foods — premium muesli, peanut butter, energy bites, gluten-free bread and makhana. Clean ingredients, zero junk.",
      priceRange: "₹",
      currenciesAccepted: "INR",
      paymentAccepted: "Online payment, Cash on Delivery",
      telephone: "+91-91132-93167",
      image: OG_IMAGE,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Chinsurah",
        addressRegion: "West Bengal",
        postalCode: "712101",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 22.8998,
        longitude: 88.3967,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "09:00",
          closes: "20:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Sunday",
          opens: "10:00",
          closes: "16:00",
        },
      ],
      areaServed: [
        { "@type": "City", name: "Kolkata" },
        { "@type": "City", name: "Chinsurah" },
        { "@type": "City", name: "Chandannagar" },
        { "@type": "City", name: "Hooghly" },
        { "@type": "City", name: "Bandel" },
        { "@type": "City", name: "Serampore" },
        { "@type": "City", name: "Rishra" },
        { "@type": "City", name: "Konnagar" },
        { "@type": "AdministrativeArea", name: "West Bengal" },
        { "@type": "Country", name: "India" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Grabfabs Products",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Product", name: "Grabfabs Muesli", url: `${SITE_URL}/products/muesli` } },
          { "@type": "Offer", itemOffered: { "@type": "Product", name: "Grabfabs Peanut Butter", url: `${SITE_URL}/products/peanut-butter` } },
          { "@type": "Offer", itemOffered: { "@type": "Product", name: "Grabfabs Bites", url: `${SITE_URL}/products/bites` } },
          { "@type": "Offer", itemOffered: { "@type": "Product", name: "Grabfabs Loaf", url: `${SITE_URL}/products/loaf` } },
          { "@type": "Offer", itemOffered: { "@type": "Product", name: "Grabfabs Makhana", url: `${SITE_URL}/products/makhana` } },
          { "@type": "Offer", itemOffered: { "@type": "Product", name: "Grabfabs Fruit Gels", url: `${SITE_URL}/products/fruit-gels` } },
          { "@type": "Offer", itemOffered: { "@type": "Product", name: "Snowball & Coco", url: `${SITE_URL}/products/snowball-coco` } },
        ],
      },
      sameAs: [
        "https://instagram.com/awakynn.yoga",
        "https://www.youtube.com/@awakynn.yogaofficial",
      ],
    },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialProducts = await fetchProductsWithImages();
  return (
    <html
      lang="en"
      className={`${anton.variable} ${syne.variable} ${dmSans.variable} antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="overflow-x-hidden">
        <LenisProvider>
        <ConsoleLogger />
          <CartProvider>
            <PageTransitionProvider>
              <ProductStoreInitializer products={initialProducts} />
              <Navbar />
              {children}
              <Footer />
            </PageTransitionProvider>
          </CartProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
