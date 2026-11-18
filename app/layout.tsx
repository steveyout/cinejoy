import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/Providers';
import { GoogleAnalytics } from '@/components/GoogleAnalytics';
import { getDomainBranding } from '@/src/utils/domainBranding';
import { headers } from 'next/headers';
import { generateSlug } from '@/src/utils/slug';

const inter = Inter({ subsets: ['latin'] });

// Dynamic metadata function for SEO
export async function generateMetadata({  
  searchParams = {} 
}: {
  searchParams?: { [key: string]: string | string[] | undefined };
}): Promise<Metadata> {
  const h = await headers();
  const host = h.get('x-forwarded-host') || h.get('host') || null;
  const branding = getDomainBranding(host);
  
  // Default metadata
  let title = branding.documentTitle;
  let description = branding.description;
  let keywords = branding.keywords;
  let ogTitle = branding.documentTitle;
  let ogDescription = branding.ogDescription || branding.description;
  let ogImage = `https://${branding.domain}/favicon.png`;
  let ogImageAlt = branding.ogImageAlt || `${branding.brandName} - Watch Free Movies & TV Shows Online`;
  let canonicalUrl = `https://${branding.domain}/`;
  
  // Extract query parameters
  const tab = searchParams?.tab as string | undefined;
  const movieId = searchParams?.movie as string | undefined;
  const tvId = searchParams?.tv as string | undefined;
  const query = searchParams?.q as string | undefined;
  const type = searchParams?.type as string | undefined;

  const isFlixHQ = branding.brandName === 'FlixHQ' || branding.domain === 'flixhq.ink';
  const isCinejoy = branding.brandName === 'Cinejoy' || branding.domain === 'cinejoy.online';
  
  // Handle specific media detail query pages
  if (movieId) {
    const mediaId = parseInt(movieId, 10);
    const slug = generateSlug(undefined, mediaId);
    
    title = isFlixHQ
      ? `Watch Movie Online Free on FlixHQ - Full Movie HD`
      : isCinejoy
        ? `Watch Movie Online Free on Cinejoy - Stream Full Movie in HD`
        : `Watch Movie on ${branding.brandName}`;
    description = `Stream movies online for free in HD on ${branding.brandName}. Watch the latest trending releases with zero ads on ${branding.domain}.`;
    keywords = `watch movies online free, stream movies, ${branding.brandName} movies, free movie streaming, ${branding.domain}`;
    ogTitle = title;
    ogDescription = description;
    canonicalUrl = `https://${branding.domain}/movie/${slug}`;
  } else if (tvId) {
    const mediaId = parseInt(tvId, 10);
    const slug = generateSlug(undefined, mediaId);
    
    title = isFlixHQ
      ? `Watch TV Series Online Free on FlixHQ - All Seasons HD`
      : isCinejoy
        ? `Watch TV Series Online Free on Cinejoy - Stream All Episodes HD`
        : `Watch TV Series on ${branding.brandName}`;
    description = `Stream TV shows and series online for free in HD on ${branding.brandName}. Binge-watch your favorite seasons with zero ads on ${branding.domain}.`;
    keywords = `watch tv shows online free, stream series, ${branding.brandName} tv, free tv streaming, ${branding.domain}`;
    ogTitle = title;
    ogDescription = description;
    canonicalUrl = `https://${branding.domain}/tv/${slug}`;
  } else if (tab === 'search' && query) {
    title = isFlixHQ
      ? `Watch "${query}" Online Free on FlixHQ - Movies & Series HD`
      : isCinejoy
        ? `Watch "${query}" Online Free on Cinejoy - Stream in HD`
        : `Watch "${query}" Online Free on ${branding.brandName}`;
    description = `Search results for "${query}" on ${branding.brandName}. Find and stream movies and TV shows matching "${query}" free in HD on ${branding.domain}.`;
    keywords = `search ${query}, watch ${query} online, ${branding.brandName} search, free movies, free tv shows, ${branding.domain}`;
    ogTitle = title;
    ogDescription = description;
    canonicalUrl = `https://${branding.domain}/?tab=search&q=${encodeURIComponent(query)}`;
  } else if (tab === 'browse' && type) {
    const mediaType = type === 'tv' ? 'TV Shows' : 'Movies';
    title = isFlixHQ
      ? `Browse Free ${mediaType} Online in Full HD - FlixHQ`
      : isCinejoy
        ? `Browse Free ${mediaType} Online in HD - Cinejoy`
        : `Browse ${mediaType} on ${branding.brandName}`;
    description = `Browse and discover ${type === 'tv' ? 'popular TV shows and series' : 'thousands of full movies'} online for free on ${branding.brandName} (${branding.domain}).`;
    keywords = `browse ${type}, ${branding.brandName} ${type}, free ${type} streaming, discover ${type}, ${branding.domain}`;
    ogTitle = title;
    ogDescription = description;
    canonicalUrl = `https://${branding.domain}/?tab=browse&type=${type}`;
  } else if (tab === 'library') {
    title = `My Library & Watchlist | ${branding.brandName}`;
    description = `Access your personal movie and TV series watchlist, favorites collection, and history on ${branding.brandName} (${branding.domain}).`;
    keywords = `library, watchlist, favorites, my movies, my tv shows, ${branding.brandName} library`;
    ogTitle = title;
    ogDescription = description;
    canonicalUrl = `https://${branding.domain}/?tab=library`;
  }

  return {
    metadataBase: new URL(`https://${branding.domain}`),
    title: title,
    description: description,
    keywords: keywords,
    authors: [{ name: branding.brandName }],
    publisher: branding.brandName,
    icons: {
      icon: '/favicon.png',
      shortcut: '/favicon.png',
      apple: '/favicon.png',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonicalUrl,
      siteName: branding.brandName,
      type: 'website',
      images: [
        {
          url: ogImage,
          alt: ogImageAlt,
          width: 1200,
          height: 630,
        },
      ],
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: ogDescription,
      images: [ogImage],
      creator: branding.brandName,
      site: branding.domain,
    },
    alternates: {
      canonical: canonicalUrl,
    },
    other: {
      'googlebot': 'index, follow',
      'bingbot': 'index, follow',
      'theme-color': '#050508',
    },
  };
}

export const viewport: Viewport = {
  themeColor: '#050508',
  width: 'device-width',
  initialScale: 1.0,
  maximumScale: 5.0,
  userScalable: true,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const h = await headers();
  const host = h.get('x-forwarded-host') || h.get('host') || null;
  const branding = getDomainBranding(host);

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: branding.brandName,
    alternateName: [
      `${branding.brandName} Official`,
      `${branding.brandName} Streaming`,
      `${branding.brandName} Movies`,
      branding.brandShortName,
    ],
    url: `https://${branding.domain}`,
    potentialAction: {
      '@type': 'SearchAction',
      target: `https://${branding.domain}/?tab=search&q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: branding.brandName,
    url: `https://${branding.domain}`,
    logo: `https://${branding.domain}/favicon.png`,
    description: branding.description,
  };

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: branding.brandName,
    url: `https://${branding.domain}`,
    applicationCategory: 'EntertainmentApplication',
    genre: 'Movies & TV',
    operatingSystem: 'All',
    description: branding.description,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '1540',
    },
  };

  const homeFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `What is ${branding.brandName}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `${branding.brandName} is a premier free movie and TV show streaming platform offering over 10,000+ titles in full HD with zero ads and no registration required on ${branding.domain}.`,
        },
      },
      {
        '@type': 'Question',
        name: `Is ${branding.brandName} completely free to watch?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Yes, ${branding.brandName} is 100% free forever. You can watch any movie or TV series without paying subscription fees or signing up.`,
        },
      },
      {
        '@type': 'Question',
        name: `Do I need to create an account or register on ${branding.brandName}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `No registration is required. You can start streaming immediately by selecting any movie or series title on ${branding.domain}.`,
        },
      },
      {
        '@type': 'Question',
        name: `What streaming quality is supported?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `${branding.brandName} streams in crisp 1080p Full HD and 4K Ultra HD quality with multiple buffer-free backup servers.`,
        },
      },
      {
        '@type': 'Question',
        name: `Does ${branding.brandName} have multi-language subtitles?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Yes, our video player supports multi-language subtitles and closed captions (CC) for thousands of movies and TV episodes.`,
        },
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([websiteSchema, organizationSchema, webAppSchema, homeFaqSchema]),
          }}
        />
      </head>
      <body className={`${inter.className} bg-[#050508] text-white`}>
        <GoogleAnalytics />
        <Providers>
          {children}
        </Providers>

        {/* Ad Script 1 (160x300) */}
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
              atOptions = {
                'key' : '05508544d23e33392d7fe51d5ef31bf1',
                'format' : 'iframe',
                'height' : 300,
                'width' : 160,
                'params' : {}
              };
            `,
          }}
        />
        <script
          type="text/javascript"
          src="https://bancadeltempoidea.org/22/05508544d23e33392d7fe51d5ef31bf1"
        />

        {/* Ad Script 2 (160x600) */}
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `
              atOptions = {
                'key' : 'e6f6685c31de0eb79456be3f9d6b273d',
                'format' : 'iframe',
                'height' : 600,
                'width' : 160,
                'params' : {}
              };
            `,
          }}
        />
        <script
          type="text/javascript"
          src="https://bancadeltempoidea.org/22/e6f6685c31de0eb79456be3f9d6b273d"
        />
      </body>
    </html>
  );
}
