import { useState } from 'react';
import { HERO_VIDEO_URL } from '../data/redbullData';

export function VideoBackdrop() {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#060913]" aria-hidden="true">
      {/* Fallback deep atmospheric gradient if video stream is unavailable */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(219,10,64,0.22),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(15,37,87,0.45),_transparent_60%)]" />

      {!hasError && (
        <video
          src={HERO_VIDEO_URL}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onError={() => setHasError(true)}
          className="relative h-full w-full object-cover"
        />
      )}

      {/* Measured contrast scrim for crisp WCAG AA readability across the homepage */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#060913]/60 via-[#060913]/35 to-[#060913]/75" />
    </div>
  );
}
