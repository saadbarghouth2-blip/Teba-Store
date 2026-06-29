import { useRef, useEffect, useState } from 'react';
import { isConstrainedDevice, shouldDisableBackgroundVideoAutoplay } from '../lib/performance';

interface VideoBackgroundProps {
  videoSrc: string;
  posterSrc?: string;
  overlayOpacity?: number;
}

type FloatingParticle = {
  id: number;
  left: string;
  top: string;
  animationDelay: string;
  animationDuration: string;
};

const VideoBackground = ({ 
  videoSrc, 
  posterSrc,
  overlayOpacity = 0.5 
}: VideoBackgroundProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loadedVideoSrc, setLoadedVideoSrc] = useState<string | null>(null);
  const [erroredVideoSrc, setErroredVideoSrc] = useState<string | null>(null);
  const [floatingParticles] = useState<FloatingParticle[]>(() =>
    Array.from({ length: 20 }, (_, index) => ({
      id: index,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 5}s`,
      animationDuration: `${5 + Math.random() * 5}s`,
    }))
  );
  const reducedEffects = isConstrainedDevice();
  const disableBackgroundVideo = shouldDisableBackgroundVideoAutoplay();
  const isLoaded = loadedVideoSrc === videoSrc;
  const hasPlaybackError = erroredVideoSrc === videoSrc;
  const effectiveOverlayOpacity = Math.min(overlayOpacity + 0.12, 0.86);
  const midOverlayOpacity = Math.min(effectiveOverlayOpacity * 0.82, 0.78);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || disableBackgroundVideo) return;

    video.muted = true;
    video.playsInline = true;
    video.setAttribute('playsinline', 'true');
    video.setAttribute('webkit-playsinline', 'true');
    video.playbackRate = 0.9;
    video.play().catch(() => {
      setErroredVideoSrc(videoSrc);
    });
  }, [videoSrc, disableBackgroundVideo]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className={`absolute inset-0 bg-[#090909] bg-cover bg-center transition-opacity duration-700 ${
          !isLoaded || hasPlaybackError || disableBackgroundVideo ? 'opacity-100' : 'opacity-0'
        }`}
        style={posterSrc ? { backgroundImage: `url('${posterSrc}')` } : undefined}
      />
      <video
        ref={videoRef}
        autoPlay={!disableBackgroundVideo}
        muted
        loop
        playsInline
        preload={disableBackgroundVideo ? 'none' : 'auto'}
        poster={posterSrc}
        onLoadedData={() => {
          setLoadedVideoSrc(videoSrc);
          setErroredVideoSrc(null);

          if (!disableBackgroundVideo) {
            videoRef.current?.play().catch(() => {
              setErroredVideoSrc(videoSrc);
            });
          }
        }}
        onError={() => setErroredVideoSrc(videoSrc)}
        className={`video-background-pan absolute inset-0 w-full h-full object-cover saturate-[1.05] transition-opacity duration-1000 ${
          isLoaded && !hasPlaybackError && !disableBackgroundVideo ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <source src={videoSrc} type="video/mp4" />
      </video>
      
      {/* Gradient Overlay */}
      <div 
        className="absolute inset-0"
        style={{
          background: `linear-gradient(to bottom, 
            rgba(0,0,0,${effectiveOverlayOpacity}) 0%, 
            rgba(0,0,0,${midOverlayOpacity}) 50%, 
            rgba(26,26,26,1) 100%)`
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.04),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(212,175,55,0.1),transparent_26%),linear-gradient(180deg,rgba(0,0,0,0.18),rgba(0,0,0,0.38))]" />
      
      {/* Animated particles overlay */}
      {!reducedEffects && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {floatingParticles.map((particle) => (
            <div
              key={particle.id}
              className="absolute w-1 h-1 bg-yellow-400/30 rounded-full animate-float"
              style={{
                left: particle.left,
                top: particle.top,
                animationDelay: particle.animationDelay,
                animationDuration: particle.animationDuration,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default VideoBackground;
