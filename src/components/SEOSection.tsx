'use client';

import React, { useState } from 'react';
import { getDomainBrandingClient } from '@/src/utils/domainBranding';
import { GENRES } from '@/src/services/curatedData';
import { ShieldCheck, Film, Tv, Zap, Globe, Sparkles, ChevronDown } from 'lucide-react';

interface SEOSectionProps {
  onSelectGenre?: (genreId: number) => void;
}

export const SEOSection: React.FC<SEOSectionProps> = ({ onSelectGenre }) => {
  const branding = getDomainBrandingClient();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const isFlixHQ = branding.brandName === 'FlixHQ' || branding.domain === 'flixhq.ink';

  const headingText = isFlixHQ
    ? 'Watch Movies and Watch Series HD Online on FlixHQ'
    : 'Watch Free Movies & TV Shows Online in HD on Cinejoy';

  const introText = isFlixHQ
    ? 'FlixHQ is the premier free streaming website with zero ads. We let you watch over 10,000+ full movies and TV series online without registering or paying. Enjoy ultra-fast streaming servers, crystal-clear 1080p and 4K quality, and daily updates of the latest box office hits and binge-worthy TV series.'
    : 'Cinejoy is your ultimate destination to stream thousands of full-length movies and TV shows for free in HD. Experience seamless playback, zero interruptions, multi-language subtitles, and an extensive catalog covering action, comedy, drama, sci-fi, horror, and trending international cinema.';

  const features = [
    {
      icon: <Sparkles className="w-5 h-5 text-amber-400" />,
      title: '1080p & 4K HD Quality',
      desc: 'Crystal-clear high definition video with premium audio fidelity on all devices.',
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
      title: 'Zero Ads & Safe Streaming',
      desc: 'Clean, distraction-free viewing experience with no popup ads or malware.',
    },
    {
      icon: <Zap className="w-5 h-5 text-cyan-400" />,
      title: 'Fast Buffer-Free Servers',
      desc: 'High-speed redundant streaming nodes ensure instant playback without lag.',
    },
    {
      icon: <Globe className="w-5 h-5 text-purple-400" />,
      title: 'Multi-Language Subtitles',
      desc: 'Closed captions and subtitle tracks in dozens of languages for global audiences.',
    },
  ];

  const faqs = isFlixHQ
    ? [
        {
          q: 'What is FlixHQ?',
          a: 'FlixHQ is a free movie and TV show streaming website where you can watch full movies and series online in full HD with zero ads and no account registration needed.',
        },
        {
          q: 'Is FlixHQ really free to watch movies and series?',
          a: 'Yes, FlixHQ is 100% free. You can stream any movie or television series in our catalog without paying any subscription or hidden fees.',
        },
        {
          q: 'Do I need to sign up or create an account on FlixHQ?',
          a: 'No, no registration or signup is required. You can simply search or browse for your favorite title and click play immediately.',
        },
        {
          q: 'What video quality does FlixHQ offer?',
          a: 'FlixHQ provides streaming in 720p, 1080p Full HD, and 4K Ultra HD depending on the source release, optimized for both desktop and mobile screens.',
        },
        {
          q: 'How can I search for movies and TV shows on FlixHQ?',
          a: 'Use the instant search bar at the top of the page, filter by genre, release year, or IMDb rating, or explore our curated Top 10 Today lists.',
        },
        {
          q: 'Can I watch FlixHQ on mobile or smart TV?',
          a: 'Yes! FlixHQ is fully responsive and works seamlessly across Android, iOS, tablets, PC, Mac, and smart TV browsers with full PWA installation support.',
        },
      ]
    : [
        {
          q: 'What is Cinejoy?',
          a: 'Cinejoy is a high-speed free cinema and television streaming platform offering thousands of movies and TV series in HD with zero ads on cinejoy.online.',
        },
        {
          q: 'How is Cinejoy different from other streaming sites?',
          a: 'Cinejoy combines a sleek modern interface with fast buffer-free cloud servers, multi-language subtitle tracks, TMDB ratings, and zero ads.',
        },
        {
          q: 'Is Cinejoy free with no payment required?',
          a: 'Yes, all movies and series on Cinejoy are completely free to stream without any subscription, credit card, or payment information.',
        },
        {
          q: 'Does Cinejoy support subtitles in different languages?',
          a: 'Yes, Cinejoy features multi-language subtitles and closed captions so you can enjoy foreign cinema and international television series effortlessly.',
        },
        {
          q: 'How often are new movies and TV episodes added to Cinejoy?',
          a: 'Our library is updated daily with new theatrical releases, trending streaming originals, and the latest TV show episodes as soon as they air.',
        },
      ];

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <section className="mt-14 mb-8 pt-8 border-t border-white/10 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Semantic Title & Brand Pitch */}
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-10">
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white bg-clip-text text-transparent bg-gradient-to-r from-white via-white/90 to-white/70">
          {headingText}
        </h1>
        <p className="text-sm sm:text-base text-white/70 leading-relaxed">
          {introText}
        </p>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {features.map((feat, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md hover:border-white/20 transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-3">
              {feat.icon}
            </div>
            <h2 className="text-sm font-semibold text-white mb-1">{feat.title}</h2>
            <p className="text-xs text-white/60 leading-relaxed">{feat.desc}</p>
          </div>
        ))}
      </div>

      {/* Popular Genres Internal Links */}
      <div className="mb-12 p-6 rounded-2xl bg-white/[0.02] border border-white/10">
        <h2 className="text-base font-bold text-white mb-3 flex items-center gap-2">
          <Film className="w-4 h-4 text-indigo-400" />
          Explore Movies & Shows by Genre
        </h2>
        <p className="text-xs text-white/60 mb-4">
          Looking for something specific? Browse our curated library categorized by popular genres:
        </p>
        <div className="flex flex-wrap gap-2">
          {GENRES.map((genre) => (
            <button
              key={genre.id}
              onClick={() => onSelectGenre && onSelectGenre(genre.id)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 hover:bg-white/15 text-white/80 hover:text-white border border-white/10 hover:border-white/30 transition-all duration-200"
            >
              {genre.name} Movies
            </button>
          ))}
        </div>
      </div>

      {/* Frequently Asked Questions (FAQ) with Accordion */}
      <div className="max-w-4xl mx-auto mb-10">
        <h2 className="text-xl sm:text-2xl font-bold text-white text-center mb-2">
          Frequently Asked Questions
        </h2>
        <p className="text-xs sm:text-sm text-white/60 text-center mb-6">
          Everything you need to know about streaming on {branding.brandName}
        </p>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-xl border border-white/10 bg-white/[0.02] overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between text-sm sm:text-base font-medium text-white hover:text-white/90 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-white/60 transition-transform duration-200 flex-shrink-0 ml-3 ${
                      isOpen ? 'transform rotate-180 text-white' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-sm text-white/70 leading-relaxed border-t border-white/5 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* SEO Footer Disclaimer */}
      <div className="text-center text-[11px] text-white/40 space-y-1 max-w-2xl mx-auto pt-6 border-t border-white/5">
        <p>
          {branding.brandName} does not host any files on its servers. All videos and media are provided by unaffiliated third-party services.
        </p>
        <p>© {new Date().getFullYear()} {branding.brandName} ({branding.domain}). All rights reserved.</p>
      </div>
    </section>
  );
};
