import { MetadataRoute } from 'next';
import { headers } from 'next/headers';
import { getDomainBranding } from '@/src/utils/domainBranding';
import { tmdbService } from '@/src/services/tmdb';
import { generateSlug } from '@/src/utils/slug';
import { GENRES } from '@/src/services/curatedData';
import type { MediaItem } from '@/src/types';

export const revalidate = 86400; // 24 hours

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const h = await headers();
  const host = h.get('x-forwarded-host') || h.get('host') || null;
  const branding = getDomainBranding(host);
  const baseUrl = `https://${branding.domain}`;

  // 1. Core static entries
  const staticRoutes = [
    { url: `${baseUrl}/`, priority: 1.0, changeFrequency: 'daily' as const },
    { url: `${baseUrl}/?tab=browse`, priority: 0.9, changeFrequency: 'daily' as const },
    { url: `${baseUrl}/?tab=browse&type=movie`, priority: 0.9, changeFrequency: 'daily' as const },
    { url: `${baseUrl}/?tab=browse&type=tv`, priority: 0.9, changeFrequency: 'daily' as const },
    { url: `${baseUrl}/?tab=search`, priority: 0.8, changeFrequency: 'weekly' as const },
    { url: `${baseUrl}/?tab=library`, priority: 0.5, changeFrequency: 'monthly' as const },
  ];

  // 2. Fetch popular/trending media items from TMDB
  const mediaMap = new Map<string, MediaItem>();

  try {
    const [trending, popMovies, trendingTv, topRanked, topRatedMovies] = await Promise.allSettled([
      tmdbService.getTrending('all', 'week'),
      tmdbService.getPopularMovies(),
      tmdbService.getTrendingTV(),
      tmdbService.getTopRanked(),
      tmdbService.getTopRated('movie'),
    ]);

    const addItems = (result: PromiseSettledResult<MediaItem[]>) => {
      if (result.status === 'fulfilled' && Array.isArray(result.value)) {
        for (const item of result.value) {
          if (item && item.id) {
            const type = item.media_type === 'tv' ? 'tv' : 'movie';
            const key = `${type}-${item.id}`;
            if (!mediaMap.has(key)) {
              mediaMap.set(key, item);
            }
          }
        }
      }
    };

    addItems(trending);
    addItems(popMovies);
    addItems(trendingTv);
    addItems(topRanked);
    addItems(topRatedMovies);
  } catch (err) {
    console.error('[Sitemap] TMDB fetch error:', err);
  }

  // 3. Transform media into sitemap entries
  const mediaEntries: MetadataRoute.Sitemap = Array.from(mediaMap.values()).map((media) => {
    const type = media.media_type === 'tv' ? 'tv' : 'movie';
    const slug = generateSlug(media.title || media.name, media.id);
    return {
      url: `${baseUrl}/${type}/${slug}`,
      lastModified: media.release_date || media.first_air_date ? new Date(media.release_date || media.first_air_date!) : new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    };
  });

  // 4. Genre browse entries
  const genreEntries: MetadataRoute.Sitemap = GENRES.map((g) => ({
    url: `${baseUrl}/?tab=browse&genre=${g.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...genreEntries, ...mediaEntries];
}
