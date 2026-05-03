import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  staticFile,
} from 'remotion';
import { B, display, SPRING, PatternBg, CinematicGlow, ZoomTransition } from '../shared';

export const Scene01: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Frame 0–8: intentional black hold
  const HOLD = 8;

  // Glow pulse
  const glowScale = 0.95 + Math.sin((frame / 80) * Math.PI * 2) * 0.05;

  // Logo — springs in after hold
  const lf = Math.max(0, frame - HOLD);
  const logoScale = spring({ frame: lf, fps, from: 0.75, to: 1, config: { damping: 20, stiffness: 65 } });
  const logoY = spring({ frame: lf, fps, from: 20, to: 0, config: { damping: 20, stiffness: 65 } });
  const logoOpacity = interpolate(frame, [HOLD, HOLD + 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Tagline — frame 55–70
  const tagOpacity = interpolate(frame, [55, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const tagY = spring({ frame: Math.max(0, frame - 55), fps, from: 10, to: 0, config: SPRING });

  // Horizontal line — draws from centre out, frame 65–85
  const lineHalf = interpolate(frame, [65, 85], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <ZoomTransition>
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse at 50% 50%, ${B.bg} 20%, ${B.bgDeep} 100%)`,
          fontFamily: display,
          overflow: 'hidden',
        }}
      >
        <PatternBg opacity={0.03} speedMultiplier={0.2} />

        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transform: `scale(${glowScale})`,
            zIndex: 1,
          }}
        >
          <CinematicGlow size={800} intensity={0.13} />
        </div>

        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 0,
            zIndex: 3,
          }}
        >
          {/* Logo */}
          <img
            src={staticFile('Doornet-Full-Logo-White.svg')}
            style={{
              width: 520,
              opacity: logoOpacity,
              transform: `scale(${logoScale}) translateY(${logoY}px)`,
              marginBottom: 36,
            }}
            alt="Doornet"
          />

          {/* Tagline */}
          <p
            style={{
              margin: 0,
              marginBottom: 32,
              fontSize: 24,
              fontWeight: 400,
              color: B.muted,
              letterSpacing: '3px',
              opacity: tagOpacity,
              transform: `translateY(${tagY}px)`,
            }}
          >
            Security staffing. Sorted.
          </p>

          {/* Line draws from centre outward */}
          <div style={{ position: 'relative', width: 200, height: 1 }}>
            {/* Left half */}
            <div
              style={{
                position: 'absolute',
                right: '50%',
                top: 0,
                width: lineHalf,
                height: 1,
                background: 'rgba(15,191,199,0.25)',
              }}
            />
            {/* Right half */}
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: 0,
                width: lineHalf,
                height: 1,
                background: 'rgba(15,191,199,0.25)',
              }}
            />
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </ZoomTransition>
  );
};
