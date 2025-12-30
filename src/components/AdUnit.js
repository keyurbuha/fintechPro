'use client';

import { useEffect } from 'react';

export default function AdUnit({ slot, format = 'auto', responsive = true, className = '' }) {
  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.adsbygoogle) {
        window.adsbygoogle.push({});
      }
    } catch (err) {
      console.error('AdSense error:', err);
    }
  }, []);

  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  if (!clientId) return null;

  return (
    <div className={`ad-container ${className}`}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={clientId}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={responsive}
      />
    </div>
  );
}

// Specific ad components for common placements
export function LeaderboardAd({ className = '' }) {
  return (
    <div className={`text-center my-4 ${className}`}>
      <AdUnit slot="1234567890" format="horizontal" className="min-h-[90px]" />
    </div>
  );
}

export function SidebarAd({ className = '' }) {
  return (
    <div className={`sticky top-4 ${className}`}>
      <AdUnit slot="0987654321" format="rectangle" className="min-h-[250px]" />
    </div>
  );
}

export function InContentAd({ className = '' }) {
  return (
    <div className={`my-6 text-center ${className}`}>
      <AdUnit slot="1357924680" format="rectangle" className="min-h-[280px]" />
    </div>
  );
}

