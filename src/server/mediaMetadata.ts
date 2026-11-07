import type { Metadata } from 'next';
import { getDomainBranding } from '@/src/utils/domainBranding';
import { getBackdropUrl, getImageUrl } from '@/src/services/tmdb';
import { generateSlug } from '@/src/utils/slug';
import type { MediaItem } from '@/src/types';

export function getMediaCanonicalPath(media: MediaItem): string {
  const type = media.media_type === 'tv' ? 'tv' : 'movie';
  return `/${type}/${generateSlug(media.title || media.name, media.id)}`;
}

export function createMediaMetadata(media: MediaItem, host?: string | null): Metadata {
  const branding = getDomainBranding(host);
  const title = media.title || media.name || 'Untitled';
  const date = media.release_date || media.first_air_date;
  const year = date?.slice(0, 4);
  const isTv = media.media_type === 'tv';
  const typeLabel = isTv ? 'TV Show' : 'Movie';
  const titleWithYear = year ? `${title} (${year})` : title;
  const cleanOverview = (media.overview || '').replace(/\s+/g, ' ').trim();
  const truncatedOverview = cleanOverview.length > 150 ? cleanOverview.slice(0, 147) + '...' : cleanOverview;

  const isFlixHQ = branding.brandName === 'FlixHQ' || branding.domain === 'flixhq.ink';
  const isCinejoy = branding.brandName === 'Cinejoy' || branding.domain === 'cinejoy.online';

  let pageTitle = '';
  let description = '';
  let ogDescription = '';
  let keywords: string[] = [];

  if (isFlixHQ) {
    pageTitle = isTv
      ? `Watch ${titleWithYear} Online Free on FlixHQ - All Seasons HD`
      : `Watch ${titleWithYear} Online Free on FlixHQ - Full Movie HD`;
    description = isTv
      ? `Watch ${titleWithYear} online free in full HD on FlixHQ. Stream all seasons and episodes of ${title} with zero ads on ${branding.domain}. ${truncatedOverview}`
      : `Watch ${titleWithYear} online free in full HD on FlixHQ. ${truncatedOverview || `Stream ${title} without registration with zero ads on ${branding.domain}.`}`;
    ogDescription = description;
    keywords = [
      title,
      `watch ${title} online free`,
      `${title} full ${isTv ? 'episodes' : 'movie'}`,
      `stream ${title} hd`,
      `${title} free streaming`,
      titleWithYear,
      'flixhq',
      'flixhqz',
      'flixhq.ink',
      'flixhq.to',
      `watch ${isTv ? 'tv shows' : 'movies'} online free`,
      'free movies streaming site',
      'watch series online free',
    ];
  } else if (isCinejoy) {
    pageTitle = isTv
      ? `Watch ${titleWithYear} Online Free on Cinejoy - Stream All Episodes HD`
      : `Watch ${titleWithYear} Online Free on Cinejoy - Stream Full Movie in HD`;
    description = `Stream ${titleWithYear} free on Cinejoy. Watch Free Movies & TV Shows Online in HD with zero ads on ${branding.domain}. ${truncatedOverview}`;
    ogDescription = `Stream ${titleWithYear} on Cinejoy for free. Watch Free Movies & TV Shows Online with zero ads.`;
    keywords = [
      'cinejoy',
      'cinejoy.pk',
      'cinejoy.online',
      'cinejoy.to',
      title,
      `watch ${title} online free`,
      `stream ${title}`,
      `${title} free streaming`,
      titleWithYear,
      'watch free movies',
      'free movies to watch online',
      'watch movies online free',
      'free movies streaming',
      'free movies full',
      'watch movies hd',
      'movies to watch',
    ];
  } else {
    pageTitle = `Watch ${titleWithYear} Online Free HD | ${branding.brandName} Official`;
    description = `Watch ${titleWithYear} online in full 1080p HD on ${branding.brandName} (${branding.domain}). ${truncatedOverview || `Stream ${title} for free with fast servers.`}`;
    ogDescription = description;
    keywords = [
      title,
      `watch ${title} online free`,
      `stream ${title} free`,
      `${title} HD 1080p`,
      branding.brandName,
      'free streaming',
    ];
  }

  const canonical = `https://${branding.domain}${getMediaCanonicalPath(media)}`;
  const image = getBackdropUrl(media.backdrop_path, 'w1280') || getImageUrl(media.poster_path, 'w500');

  return {
    title: pageTitle,
    description: description.slice(0, 160),
    keywords,
    alternates: { canonical },
    authors: [{ name: branding.brandName }],
    publisher: branding.brandName,
    openGraph: {
      title: pageTitle,
      description: ogDescription.slice(0, 160),
      url: canonical,
      siteName: branding.brandName,
      type: 'website',
      images: [{ url: image, width: 1280, height: 720, alt: `${title} ${typeLabel}` }],
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: ogDescription.slice(0, 160),
      images: [image],
      site: branding.domain,
      creator: branding.brandName,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export function createMediaJsonLd(media: MediaItem, host?: string | null): Record<string, unknown> {
  const branding = getDomainBranding(host);
  const title = media.title || media.name || 'Untitled';
  const canonicalUrl = `https://${branding.domain}${getMediaCanonicalPath(media)}`;
  const datePublished = media.release_date || media.first_air_date;

  return {
    '@context': 'https://schema.org',
    '@type': media.media_type === 'tv' ? 'TVSeries' : 'Movie',
    name: title,
    alternateName: media.title || media.name,
    url: canonicalUrl,
    image: [
      getImageUrl(media.poster_path, 'w500'),
      getBackdropUrl(media.backdrop_path, 'w1280'),
    ].filter(Boolean),
    description: media.overview,
    datePublished,
    genre: media.genres?.map((genre) => genre.name) || [],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: media.vote_average ? Number(media.vote_average.toFixed(1)) : 8.0,
      bestRating: 10,
      worstRating: 1,
      ratingCount: media.vote_count || 100,
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'Organization',
        name: branding.brandName,
        url: `https://${branding.domain}`,
      },
    },
    ...(media.media_type === 'tv' && media.number_of_seasons
      ? { numberOfSeasons: media.number_of_seasons }
      : {}),
  };
}

export function createBreadcrumbJsonLd(media: MediaItem, host?: string | null): Record<string, unknown> {
  const branding = getDomainBranding(host);
  const title = media.title || media.name || 'Untitled';
  const isTv = media.media_type === 'tv';
  const canonicalUrl = `https://${branding.domain}${getMediaCanonicalPath(media)}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `https://${branding.domain}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: isTv ? 'TV Shows' : 'Movies',
        item: `https://${branding.domain}/?tab=browse&type=${isTv ? 'tv' : 'movie'}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: title,
        item: canonicalUrl,
      },
    ],
  };
}

export function createMediaFaqJsonLd(media: MediaItem, host?: string | null): Record<string, unknown> {
  const branding = getDomainBranding(host);
  const title = media.title || media.name || 'Untitled';
  const isTv = media.media_type === 'tv';

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `Can I watch ${title} online free on ${branding.brandName}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Yes! You can stream ${title} online for free in full 1080p HD without registration or paying on ${branding.brandName} (${branding.domain}).`,
        },
      },
      {
        '@type': 'Question',
        name: `Is ${title} available in high definition (HD)?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Yes, ${title} is available in full HD and 4K quality with fast streaming servers and multi-language subtitles on ${branding.brandName}.`,
        },
      },
      {
        '@type': 'Question',
        name: `Are all ${isTv ? 'episodes and seasons' : 'scenes'} of ${title} available?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Yes, ${branding.brandName} provides complete and uncut streaming for ${title} with zero buffering and daily server updates.`,
        },
      },
    ],
  };
}
