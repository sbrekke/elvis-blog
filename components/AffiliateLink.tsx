'use client';

import { useEffect } from 'react';

interface AffiliateLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  trackingId?: string;
}

export default function AffiliateLink({
  href,
  children,
  className = '',
  trackingId,
}: AffiliateLinkProps) {
  useEffect(() => {
    // Track affiliate link impression
    if (typeof window !== 'undefined' && trackingId) {
      // Send to analytics (example implementation)
      console.log(`Affiliate link impression: ${trackingId}`);
    }
  }, [trackingId]);

  const handleClick = () => {
    // Track affiliate link click
    if (typeof window !== 'undefined' && trackingId) {
      console.log(`Affiliate link click: ${trackingId}`);
      
      // Example: Send to analytics
      if ((window as any).gtag) {
        (window as any).gtag('event', 'affiliate_click', {
          event_category: 'affiliate',
          event_label: trackingId,
          value: 1,
        });
      }
    }
  };

  // Add affiliate parameters to URL
  const getAffiliateUrl = (url: string): string => {
    const urlObj = new URL(url);
    
    // Common affiliate parameter patterns
    const affiliateParams: Record<string, string> = {
      'amazon.com': 'tag',
      'amazon.co.uk': 'tag',
      'amazon.de': 'tag',
    };
    
    const hostname = urlObj.hostname.replace('www.', '');
    const paramKey = affiliateParams[hostname];
    
    if (paramKey && trackingId) {
      urlObj.searchParams.set(paramKey, trackingId);
    }
    
    return urlObj.toString();
  };

  const affiliateUrl = getAffiliateUrl(href);

  return (
    <a
      href={affiliateUrl}
      onClick={handleClick}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className={`inline-flex items-center gap-1 text-zinc-900 dark:text-zinc-100 underline underline-offset-4 decoration-zinc-400 hover:decoration-zinc-900 dark:hover:decoration-zinc-100 transition-colors ${className}`}
    >
      {children}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="opacity-60"
      >
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
      </svg>
    </a>
  );
}
