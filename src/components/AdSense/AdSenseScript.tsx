import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useAdSense } from '../../hooks/useAdSense';

export const AdSenseScript: React.FC = () => {
  const { settings } = useAdSense();

  if (!settings.is_enabled || !settings.publisher_id) {
    return null;
  }

  return (
    <Helmet>
      {/* AdSense Script */}
      <script
        async
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${settings.publisher_id}`}
        crossOrigin="anonymous"
      />
      
      {/* Auto Ads Script */}
      {settings.auto_ads_enabled && (
        <script>
          {`
            window.adsbygoogle = window.adsbygoogle || [];
            (adsbygoogle = window.adsbygoogle || []).push({
              google_ad_client: "${settings.publisher_id}",
              enable_page_level_ads: true
            });
          `}
        </script>
      )}
    </Helmet>
  );
};