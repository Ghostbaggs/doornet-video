import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  staticFile,
} from 'remotion';
import { B, inter, display, SPRING, CinematicGlow, ZoomTransition } from '../shared';

export const Scene03: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Arrival flash — cyan tint fades to 0 over 12 frames (preserved)
  const flashOpacity = interpolate(frame, [0, 12], [0.05, 0], {
    extrapolateRight: 'clamp',
  });

  // Logo springs in frame 0–22 (preserved)
  const logoScale = spring({ frame, fps, from: 0.82, to: 1, config: { damping: 20, stiffness: 65 } });
  const logoY = spring({ frame, fps, from: -35, to: 0, config: { damping: 20, stiffness: 65 } });
  const logoOpacity = interpolate(frame, [0, 14], [0, 1], { extrapolateRight: 'clamp' });

  // Headline (preserved)
  const hf = Math.max(0, frame - 35);
  const headlineScale = spring({ frame: hf, fps, from: 0.96, to: 1, config: SPRING });
  const headlineY = spring({ frame: hf, fps, from: 25, to: 0, config: SPRING });
  const headlineOpacity = interpolate(frame, [35, 50], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Underline draw (preserved)
  const underlineW = interpolate(frame, [58, 80], [0, 320], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtitle (preserved)
  const subOpacity = interpolate(frame, [75, 95], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const subY = spring({ frame: Math.max(0, frame - 75), fps, from: 8, to: 0, config: SPRING });

  // Dark-teal fade out for white→dark transition
  const fadeOp = interpolate(frame, [durationInFrames - 12, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <ZoomTransition>
      <AbsoluteFill
        style={{ background: '#FFFFFF', fontFamily: display, overflow: 'hidden' }}
      >
        {/* Black pattern subtly visible on white */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${staticFile('Doornet-Pattern-Black.png')})`,
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            opacity: 0.04,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />

        {/* Light vignette — very subtle teal tint at edges */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse at 50% 50%, transparent 35%, rgba(240,248,249,0.6) 100%)',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />

        {/* Softer glow on white */}
        <CinematicGlow size={900} intensity={0.08} />

        {/* Arrival flash */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: B.cyan,
            opacity: flashOpacity,
            zIndex: 5,
            pointerEvents: 'none',
          }}
        />

        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 3,
          }}
        >
          {/* Logo — coloured version on white bg */}
          <img
            src={staticFile('Doornet-Full-Logo-Coloured.png')}
            style={{
              width: 280,
              opacity: logoOpacity,
              transform: `scale(${logoScale}) translateY(${logoY}px)`,
              marginBottom: 52,
              filter: 'drop-shadow(0 4px 20px rgba(0,47,58,0.15))',
            }}
            alt="Doornet"
          />

          {/* Headline */}
          <div
            style={{
              opacity: headlineOpacity,
              transform: `scale(${headlineScale}) translateY(${headlineY}px)`,
              textAlign: 'center',
              position: 'relative',
            }}
          >
            <h1
              style={{
                margin: 0,
                fontSize: 88,
                fontWeight: 700,
                lineHeight: 1,
                display: 'inline',
                fontFamily: display,
              }}
            >
              <span style={{ color: '#002F3A' }}>Doornet was built to </span>
              <span style={{ color: B.cyan }}>fix this.</span>
            </h1>

            <div
              style={{
                position: 'absolute',
                bottom: -12,
                right: 0,
                width: underlineW,
                height: 6,
                background: B.cyan,
                borderRadius: 3,
              }}
            />
          </div>

          {/* Subtitle */}
          <div
            style={{
              marginTop: 56,
              opacity: subOpacity,
              transform: `translateY(${subY}px)`,
              textAlign: 'center',
              width: 1100,
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: 26,
                fontWeight: 400,
                color: '#4A6572',
                lineHeight: 1.6,
                fontFamily: inter,
              }}
            >
              A streamlined platform connecting UK venues with fully vetted,
              <br />
              SIA-licensed security professionals — in minutes, not days.
            </p>
          </div>
        </AbsoluteFill>

        {/* Dark-teal transition overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: B.bg,
            opacity: fadeOp,
            zIndex: 999,
            pointerEvents: 'none',
          }}
        />
      </AbsoluteFill>
    </ZoomTransition>
  );
};
