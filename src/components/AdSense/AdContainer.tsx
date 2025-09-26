import React from 'react';
import { useAdSense } from '../../hooks/useAdSense';
import { AdUnit } from './AdUnit';

interface AdContainerProps {
  position: 'header' | 'sidebar' | 'content' | 'footer';
  className?: string;
}

export const AdContainer: React.FC<AdContainerProps> = ({ position, className = '' }) => {
  const { settings, getAdUnitsForPosition } = useAdSense();

  // Don't show ads if AdSense is disabled
  if (!settings.is_enabled) {
    return null;
  }

  const adUnits = getAdUnitsForPosition(position);

  // Don't render container if no ads for this position
  if (adUnits.length === 0) {
    return null;
  }

  return (
    <div className={`ad-container ad-${position} ${className}`}>
      {adUnits.map((adUnit) => (
        <div key={adUnit.id} className="mb-4">
          <AdUnit
            adClient={adUnit.ad_client}
            adSlot={adUnit.ad_slot}
            adFormat={adUnit.ad_format}
            className="w-full"
          />
        </div>
      ))}
    </div>
  );
};