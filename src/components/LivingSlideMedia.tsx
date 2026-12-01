import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Droplets } from 'lucide-react';
import type { PresentationSlide, SlideHotspot } from '../data/slides';
import { getTransitionAnimationClass, type TransitionStyle } from '../utils/deckLogic';
import { VideoEffectOverlay } from './VideoEffectOverlay';

interface LivingSlideMediaProps {
  slide: PresentationSlide;
  direction: number;
  transitionStyle: TransitionStyle;
  isPlaying: boolean;
  isMuted?: boolean;
  resetSignal: number;
  spotlightActive: boolean;
  zoomActive: boolean;
  spatialArActive: boolean;
  arCameraActive?: boolean;
  focusHotspot?: SlideHotspot | null;
  onSelectArHotspot?: (hotspot: SlideHotspot | null) => void;
  onArCameraError?: (message: string | null) => void;
  onVideoProgress: (elapsedSec: number) => void;
  className?: string;
  testId?: string;
}

export function LivingSlideMedia({
  slide,
  direction,
  transitionStyle,
  isPlaying,
  isMuted = true,
  resetSignal,
  spotlightActive,
  zoomActive,
  spatialArActive,
  arCameraActive = false,
  focusHotspot = null,
  onSelectArHotspot,
  onArCameraError,
  onVideoProgress,
  className = '',
  testId = 'slide-stage',
}: LivingSlideMediaProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const arCamVideoRef = useRef<HTMLVideoElement | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; rotX: number; rotY: number } | null>(null);

  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const [failedVideos, setFailedVideos] = useState<Record<number, boolean>>({});
  const [failedArImages, setFailedArImages] = useState<Record<number, boolean>>({});
  const [arCamReady, setArCamReady] = useState(false);
  const [orbitOffset, setOrbitOffset] = useState<{ rotX: number; rotY: number }>({
    rotX: 4,
    rotY: -5,
  });
  const [pointerPos, setPointerPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const hasVideoSource = Boolean(slide.videoSrc) && !failedVideos[slide.id];
  const showingArScanImage =
    spatialArActive && Boolean(slide.arImageSrc) && !failedArImages[slide.id];
  const effectivePlaying = isPlaying && !focusHotspot;

  // Sync MP4 video playback with play/pause, focus freeze, and mute state
  useEffect(() => {
    const el = videoRef.current;
    if (!el || !hasVideoSource) return;
    el.muted = isMuted;
    if (effectivePlaying) {
      void el.play().catch(() => {
        // Ignore browser autoplay policy error if unmuted before interaction
      });
    } else {
      el.pause();
    }
  }, [hasVideoSource, effectivePlaying, isMuted, slide.id, resetSignal]);

  // Reset MP4 timestamp when re-entering a slide
  useEffect(() => {
    const el = videoRef.current;
    if (!el || !hasVideoSource) return;
    try {
      el.currentTime = 0;
    } catch {
      // Ignore before metadata loads
    }
  }, [slide.id, resetSignal, hasVideoSource]);

  // Live physical-room AR camera pass-through when explicitly enabled by presenter
  useEffect(() => {
    if (!spatialArActive || !arCameraActive) {
      setArCamReady(false);
      onArCameraError?.(null);
      return;
    }

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      onArCameraError?.('Camera unavailable in this browser — using 3D Spatial Room');
      return;
    }

    let cancelled = false;
    let stream: MediaStream | null = null;

    navigator.mediaDevices
      .getUserMedia({ video: { facingMode: 'environment' }, audio: false })
      .then((mediaStream) => {
        if (cancelled) {
          mediaStream.getTracks().forEach((t) => t.stop());
          return;
        }
        stream = mediaStream;
        if (arCamVideoRef.current) {
          arCamVideoRef.current.srcObject = mediaStream;
          void arCamVideoRef.current.play().catch(() => {});
        }
        setArCamReady(true);
        onArCameraError?.(null);
      })
      .catch(() => {
        if (!cancelled) {
          setArCamReady(false);
          onArCameraError?.('Camera permission declined — 3D Spatial Room remains active');
        }
      });

    return () => {
      cancelled = true;
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
      }
      setArCamReady(false);
    };
  }, [spatialArActive, arCameraActive, onArCameraError]);

  // Mobile gyroscope tilt when Spatial AR is enabled
  useEffect(() => {
    if (!spatialArActive || typeof window === 'undefined') return;
    const handleOrientation = (event: DeviceOrientationEvent) => {
      if (event.gamma == null || event.beta == null) return;
      const x = Math.max(10, Math.min(90, 50 + event.gamma * 0.9));
      const y = Math.max(10, Math.min(90, 50 + (event.beta - 35) * 0.6));
      setPointerPos({ x, y, active: true });
    };
    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, [spatialArActive]);

  const hasImageFailed = Boolean(failedImages[slide.id]);

  const kenBurnsClass = !effectivePlaying
    ? ''
    : slide.motionPreset === 'zoom-out'
      ? 'animate-ken-burns-reverse'
      : slide.motionPreset === 'pan-gentle'
        ? 'animate-ken-burns-pan'
        : 'animate-ken-burns';

  const transitionClass = getTransitionAnimationClass(transitionStyle, direction);

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (!spatialArActive) return;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      rotX: orbitOffset.rotX,
      rotY: orbitOffset.rotY,
    };
  };

  const handleMouseUp = () => {
    dragStartRef.current = null;
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (dragStartRef.current && spatialArActive) {
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      setOrbitOffset({
        rotY: Math.max(-18, Math.min(18, dragStartRef.current.rotY + dx * 0.08)),
        rotX: Math.max(-12, Math.min(14, dragStartRef.current.rotX - dy * 0.06)),
      });
    }
    if (!spotlightActive && !zoomActive && !spatialArActive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setPointerPos({ x, y, active: true });
  };

  const handleMouseLeave = () => {
    dragStartRef.current = null;
    if (pointerPos.active) {
      setPointerPos({ x: 50, y: 50, active: false });
    }
  };

  const tiltY = spatialArActive
    ? orbitOffset.rotY + (pointerPos.active ? ((pointerPos.x - 50) / 50) * 6 : 0)
    : 0;
  const tiltX = spatialArActive
    ? orbitOffset.rotX + (pointerPos.active ? -((pointerPos.y - 50) / 50) * 4.5 : 0)
    : 0;

  return (
    <div
      data-testid={testId}
      data-slide-id={slide.id}
      data-slide-kind={slide.kind}
      data-spatial-ar={spatialArActive ? 'on' : 'off'}
      data-ar-mode={
        spatialArActive ? (showingArScanImage ? 'scan-mesh' : 'spatial-3d') : 'standard'
      }
      data-focus-hotspot={focusHotspot ? String(focusHotspot.id) : 'none'}
      data-video-paused-by-focus={focusHotspot ? 'true' : 'false'}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={spatialArActive ? { perspective: '1300px' } : undefined}
      className={`relative overflow-hidden bg-[#020617] ${
        spotlightActive || zoomActive
          ? 'cursor-crosshair'
          : spatialArActive
            ? 'cursor-grab active:cursor-grabbing'
            : ''
      } ${className}`}
    >
      {/* Spatial AR Background: Live Room Camera OR 3D Calibrated Horizon Grid */}
      {spatialArActive && (
        <div
          aria-hidden="true"
          data-testid="spatial-ar-environment"
          className="pointer-events-none absolute inset-0 overflow-hidden bg-[#020817]"
        >
          {arCameraActive && (
            <video
              ref={arCamVideoRef}
              autoPlay
              muted
              playsInline
              className={`h-full w-full object-cover transition-opacity duration-500 ${
                arCamReady ? 'opacity-65' : 'opacity-0'
              }`}
            />
          )}

          {/* Volumetric Horizon Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(6,182,212,0.22),rgba(2,6,23,0.92)_75%)]" />

          {/* 3D Calibrated AR Floor Plane */}
          <div
            className="absolute inset-x-[-20%] bottom-[-18%] h-[58%]"
            style={{
              transform: 'rotateX(75deg)',
              transformOrigin: '50% 100%',
              backgroundImage:
                'linear-gradient(to right, rgba(34,211,238,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.28) 1px, transparent 1px)',
              backgroundSize: '44px 44px',
              maskImage: 'radial-gradient(ellipse at 50% 60%, black 15%, transparent 72%)',
              WebkitMaskImage:
                'radial-gradient(ellipse at 50% 60%, black 15%, transparent 72%)',
            }}
          />

          {/* Floating Ground Contact Shadow underneath elevated 3D slide */}
          <div className="absolute bottom-3 left-1/2 h-6 w-[74%] -translate-x-1/2 rounded-full bg-cyan-400/20 blur-2xl" />
        </div>
      )}

      {/* Main 3D Transform Container */}
      <div
        className="relative h-full w-full transition-transform duration-200 ease-out"
        style={
          spatialArActive
            ? {
                transform: `rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) scale(0.86) translateZ(24px)`,
                transformStyle: 'preserve-3d',
                borderRadius: '1rem',
                boxShadow:
                  '0 38px 110px -12px rgba(6, 182, 212, 0.38), 0 0 0 1px rgba(34, 211, 238, 0.45)',
              }
            : undefined
        }
      >
        <div
          key={`${slide.id}-${resetSignal}`}
          className={`relative h-full w-full overflow-hidden ${
            spatialArActive ? 'rounded-2xl' : ''
          } ${transitionClass}`}
          style={
            zoomActive && pointerPos.active
              ? {
                  transform: 'scale(1.45)',
                  transformOrigin: `${pointerPos.x}% ${pointerPos.y}%`,
                  transition: 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)',
                }
              : {
                  transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
                }
          }
        >
          {showingArScanImage ? (
            <img
              src={slide.arImageSrc}
              alt={`${slide.imageAlt} in Spatial AR scan mode`}
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedArImages((prev) => ({
                  ...prev,
                  [slide.id]: true,
                }))
              }
              className={`h-full w-full object-cover ${kenBurnsClass}`}
            />
          ) : hasVideoSource ? (
            <video
              ref={videoRef}
              src={slide.videoSrc}
              poster={slide.imageSrc}
              autoPlay={effectivePlaying}
              loop
              muted={isMuted}
              playsInline
              onTimeUpdate={(e) => onVideoProgress(e.currentTarget.currentTime)}
              onError={() =>
                setFailedVideos((prev) => ({
                  ...prev,
                  [slide.id]: true,
                }))
              }
              className="h-full w-full object-cover"
            />
          ) : !hasImageFailed ? (
            <img
              src={slide.imageSrc}
              alt={slide.imageAlt}
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedImages((prev) => ({
                  ...prev,
                  [slide.id]: true,
                }))
              }
              className={`h-full w-full object-cover ${kenBurnsClass}`}
            />
          ) : (
            <div
              aria-label={slide.imageAlt}
              className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#071828] via-[#0B2C42] to-[#0E4A63]"
            >
              <Droplets className="h-14 w-14 text-cyan-300/60" aria-hidden="true" />
            </div>
          )}

          {slide.kind === 'video' && slide.videoEffect && !hasVideoSource && (
            <VideoEffectOverlay
              effect={slide.videoEffect}
              isPlaying={effectivePlaying}
              durationSec={slide.durationSec}
              resetSignal={resetSignal}
              onProgress={onVideoProgress}
            />
          )}
        </div>

        {/* Dynamic Narration / AR Focus Point with Atmospheric Blurred Fog Surroundings */}
        {focusHotspot && (() => {
          const focusX = showingArScanImage
            ? (focusHotspot.arXPercent ?? focusHotspot.xPercent)
            : focusHotspot.xPercent;
          const focusY = showingArScanImage
            ? (focusHotspot.arYPercent ?? focusHotspot.yPercent)
            : focusHotspot.yPercent;
          return (
            <>
              <div
                data-testid="narration-focus-blur"
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 bg-[#05090F]/55 backdrop-blur-[12px] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  spatialArActive ? 'rounded-2xl' : ''
                }`}
                style={{
                  maskImage: `radial-gradient(circle 106px at ${focusX}% ${focusY}%, transparent 0%, transparent 56%, black 100%)`,
                  WebkitMaskImage: `radial-gradient(circle 106px at ${focusX}% ${focusY}%, transparent 0%, transparent 56%, black 100%)`,
                }}
              />
              <div
                data-testid="narration-focus-ring"
                aria-hidden="true"
                style={{
                  left: `${focusX}%`,
                  top: `${focusY}%`,
                }}
                className="pointer-events-none absolute flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-teal-200/80 shadow-[0_0_34px_rgba(45,212,191,0.45)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                <span className="h-[5.75rem] w-[5.75rem] rounded-full border border-[#E2C28B]/50" />
              </div>
            </>
          );
        })()}

        {/* Elevated 3D AR Optical Corner Brackets & Interactive Spatial Tracking Nodes (Zero Cluttering Text) */}
        {spatialArActive && (
          <div
            aria-label="Spatial AR Depth Tracking Layer"
            data-testid="spatial-ar-reticles"
            className="pointer-events-none absolute inset-0"
            style={{ transform: 'translateZ(38px)', transformStyle: 'preserve-3d' }}
          >
            {/* Subtle Optical Corner Calibration Brackets */}
            <span className="absolute left-3 top-3 h-5 w-5 border-l-2 border-t-2 border-teal-300/80" />
            <span className="absolute right-3 top-3 h-5 w-5 border-r-2 border-t-2 border-teal-300/80" />
            <span className="absolute bottom-3 left-3 h-5 w-5 border-b-2 border-l-2 border-teal-300/80" />
            <span className="absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 border-teal-300/80" />

            {/* Floating 3D Spatial Depth Anchors pinned to the 3 real objects */}
            {slide.coach.hotspots.map((spot) => {
              const isFocused = focusHotspot?.id === spot.id;
              const spotX = showingArScanImage
                ? (spot.arXPercent ?? spot.xPercent)
                : spot.xPercent;
              const spotY = showingArScanImage
                ? (spot.arYPercent ?? spot.yPercent)
                : spot.yPercent;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectArHotspot?.(isFocused ? null : spot);
                  }}
                  aria-label={`AR spatial focus point ${spot.id}: ${spot.label}`}
                  aria-pressed={isFocused}
                  style={{
                    left: `${spotX}%`,
                    top: `${spotY}%`,
                    transform: 'translate(-50%, -50%) translateZ(20px)',
                  }}
                  className="pointer-events-auto group absolute flex items-center justify-center focus-visible:outline-2 focus-visible:outline-teal-300"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute h-10 w-10 rounded-full border transition-all duration-300 ${
                      isFocused
                        ? 'scale-125 border-[#E2C28B] bg-[#E2C28B]/15 shadow-[0_0_24px_rgba(226,194,139,0.55)]'
                        : 'border-teal-300/60 bg-teal-400/10 group-hover:scale-115 group-hover:border-teal-200'
                    }`}
                  />
                  <span
                    className={`font-mono-tabular relative flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold transition-colors ${
                      isFocused
                        ? 'bg-[#E2C28B] text-slate-950'
                        : 'bg-[#080E16]/85 text-teal-200 ring-1 ring-teal-300/70'
                    }`}
                  >
                    {spot.id}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Interactive Presentation Laser Spotlight (zero text) */}
        {spotlightActive && pointerPos.active && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(circle 165px at ${pointerPos.x}% ${pointerPos.y}%, rgba(34,211,238,0.08) 0%, rgba(2,6,23,0.48) 56%, rgba(2,6,23,0.72) 100%)`,
            }}
          >
            <div
              className="absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.95)]"
              style={{ left: `${pointerPos.x}%`, top: `${pointerPos.y}%` }}
            />
          </div>
        )}

        {/* Subtle cinema edge vignette */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_68%,rgba(2,6,23,0.38)_100%)] ${
            spatialArActive ? 'rounded-2xl' : ''
          }`}
        />
      </div>
    </div>
  );
}
