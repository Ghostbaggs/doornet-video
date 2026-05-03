import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';

const B = {
  bg: '#002F3A',
  bgDeep: '#001A22',
  cyan: '#0FBFC7',
  cyanDim: 'rgba(15,191,199,0.15)',
  cyanGlow: 'rgba(15,191,199,0.12)',
  green: '#1E7F6B',
  white: '#FFFFFF',
  offWhite: '#E8F4F5',
  muted: '#99ACB0',
  card: 'rgba(255,255,255,0.04)',
  cardBorder: 'rgba(15,191,199,0.16)',
};

export const Scene00ColdOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Overall SVG opacity 0→1 frame 0–8
  const svgOpacity = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });

  // Hexagon stroke draws in: strokeDashoffset 320→0, frames 0–28
  const hexOffset = interpolate(frame, [0, 28], [320, 0], { extrapolateRight: 'clamp' });

  // Eye lens draws in: frames 18–35
  const eyeOffset = interpolate(frame, [18, 35], [180, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Pupil circle — spring with overshoot, frame 30–40
  const pupilScale = spring({
    frame: Math.max(0, frame - 30),
    fps,
    from: 0,
    to: 1,
    config: { damping: 8, stiffness: 200, mass: 0.6 },
  });

  // Glow pulse behind SVG
  const glowScale = 1 + Math.sin(frame / 15) * 0.06;

  // White flash at frame 38 → 45
  const flashOpacity = interpolate(frame, [38, 45], [0.08, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: '#000000',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Pulsing glow orb */}
      <div
        style={{
          position: 'absolute',
          width: 200,
          height: 200,
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(15,191,199,0.18) 0%, transparent 70%)',
          filter: 'blur(60px)',
          transform: `scale(${glowScale})`,
          pointerEvents: 'none',
        }}
      />

      {/* Eye SVG logomark */}
      <svg
        width="160"
        height="160"
        viewBox="0 0 120 120"
        fill="none"
        style={{ opacity: svgOpacity, position: 'relative', zIndex: 2 }}
      >
        {/* Path 1 — Rounded hexagon outline */}
        <path
          d="M60,8 L104,32 L104,88 L60,112 L16,88 L16,32 Z"
          stroke={B.cyan}
          strokeWidth="3"
          fill="none"
          strokeLinejoin="round"
          strokeDasharray="320"
          strokeDashoffset={hexOffset}
        />

        {/* Path 2 — Eye / lens shape */}
        <path
          d="M24,60 Q60,34 96,60 Q60,86 24,60 Z"
          stroke={B.cyan}
          strokeWidth="2.5"
          fill="none"
          strokeLinejoin="round"
          strokeDasharray="180"
          strokeDashoffset={eyeOffset}
        />

        {/* Path 3 — Pupil circle */}
        <circle
          cx="60"
          cy="60"
          r="8"
          fill={B.cyan}
          transform={`scale(${pupilScale})`}
          style={{ transformOrigin: '60px 60px' }}
        />
      </svg>

      {/* Arrival flash */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'white',
          opacity: flashOpacity,
          pointerEvents: 'none',
          zIndex: 10,
        }}
      />
    </AbsoluteFill>
  );
};
