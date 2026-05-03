import { useCurrentFrame, useVideoConfig, interpolate, spring, staticFile } from 'remotion';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadZalando } from '@remotion/google-fonts/ZalandoSans';

const { fontFamily: interFamily } = loadInter();
const { fontFamily: zalandoFamily } = loadZalando('normal', { weights: ['400', '500', '700'] });

export const inter = interFamily;
export const zalandoSans = zalandoFamily;
export const display = `'${zalandoFamily}', '${interFamily}', sans-serif`;

export const B = {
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
  cardHover: 'rgba(15,191,199,0.08)',
};

export const SPRING = { damping: 22, stiffness: 75 };

// ─── Vignette ──────────────────────────────────────────────────────────────
export const Vignette: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      background:
        'radial-gradient(ellipse at 50% 50%, transparent 35%, rgba(0,0,0,0.35) 100%)',
      pointerEvents: 'none',
      zIndex: 2,
    }}
  />
);

// ─── PatternBg ─────────────────────────────────────────────────────────────
export const PatternBg: React.FC<{
  opacity?: number;
  speedMultiplier?: number;
}> = ({ opacity = 0.03, speedMultiplier = 0.2 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tx = interpolate(frame, [0, durationInFrames], [0, -50 * speedMultiplier], {
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `url(${staticFile('Doornet-Pattern-White.png')})`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        opacity,
        transform: `translateX(${tx}px)`,
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
};

// ─── CinematicGlow ─────────────────────────────────────────────────────────
export const CinematicGlow: React.FC<{
  size?: number;
  intensity?: number;
  x?: number;
  y?: number;
}> = ({ size = 700, intensity = 0.13, x = 0, y = 0 }) => (
  <div
    style={{
      position: 'absolute',
      width: size,
      height: size,
      borderRadius: '50%',
      background: `radial-gradient(circle, rgba(15,191,199,${intensity}) 0%, transparent 70%)`,
      filter: 'blur(90px)',
      top: '50%',
      left: '50%',
      transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
      pointerEvents: 'none',
      zIndex: 1,
    }}
  />
);

// ─── LaptopFrame ───────────────────────────────────────────────────────────
export const LaptopFrame: React.FC<{
  screenshot: string;
  width?: number;
  height?: number;
  entryDelay?: number;
  floatAmplitude?: number;
}> = ({
  screenshot,
  width = 960,
  height = 680,
  entryDelay = 0,
  floatAmplitude = 4,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = Math.max(0, frame - entryDelay);
  const entryY = spring({ frame: f, fps, from: 60, to: 0, config: SPRING });
  const entryOpacity = interpolate(f, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const floatY = Math.sin(frame / 90) * floatAmplitude;
  const topBarH = 38;
  return (
    <div
      style={{
        width,
        height,
        transform: `translateY(${entryY + floatY}px)`,
        opacity: entryOpacity,
        position: 'relative',
        borderRadius: 14,
        overflow: 'hidden',
        border: '1px solid rgba(255,255,255,0.07)',
        boxShadow:
          '0 60px 140px rgba(0,0,0,0.75), 0 0 80px rgba(15,191,199,0.06)',
        background: '#000D14',
      }}
    >
      <div
        style={{
          height: topBarH,
          background: '#000D14',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
          display: 'flex',
          alignItems: 'center',
          paddingLeft: 18,
          gap: 8,
        }}
      >
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#FF5F57' }} />
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#FEBC2E' }} />
        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28C840' }} />
      </div>
      <div style={{ width: '100%', height: height - topBarH, overflow: 'hidden', position: 'relative' }}>
        <img
          src={staticFile(screenshot)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          alt=""
        />
      </div>
    </div>
  );
};

// ─── SectionLabel ──────────────────────────────────────────────────────────
export const SectionLabel: React.FC<{
  children: string;
  top?: number;
  left?: number;
}> = ({ children, top = 52, left = 80 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
  const x = spring({ frame, fps, from: -10, to: 0, config: SPRING });
  const lineW = interpolate(frame, [0, 15], [0, 32], { extrapolateRight: 'clamp' });
  return (
    <div
      style={{
        position: 'absolute',
        top,
        left,
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        opacity,
        transform: `translateX(${x}px)`,
        zIndex: 10,
      }}
    >
      <div style={{ width: lineW, height: 2, background: B.cyan, flexShrink: 0 }} />
      <span
        style={{
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: '5px',
          color: B.cyan,
          textTransform: 'uppercase',
          fontFamily: display,
          whiteSpace: 'nowrap',
        }}
      >
        {children}
      </span>
    </div>
  );
};

// ─── AnnotationPill ────────────────────────────────────────────────────────
export const AnnotationPill: React.FC<{
  children: React.ReactNode;
  delay?: number;
  style?: React.CSSProperties;
}> = ({ children, delay = 0, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = Math.max(0, frame - delay);
  const sc = spring({ frame: f, fps, from: 0.85, to: 1, config: SPRING });
  const opacity = interpolate(f, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
  return (
    <div
      style={{
        position: 'absolute',
        background: 'rgba(0,13,20,0.85)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(15,191,199,0.35)',
        borderRadius: 999,
        padding: '10px 18px',
        fontSize: 13,
        fontWeight: 600,
        color: B.white,
        boxShadow:
          '0 16px 48px rgba(0,0,0,0.6), 0 0 20px rgba(15,191,199,0.15)',
        transform: `scale(${sc})`,
        opacity,
        whiteSpace: 'nowrap',
        fontFamily: inter,
        zIndex: 20,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// ─── ShimmerEffect ─────────────────────────────────────────────────────────
export const ShimmerEffect: React.FC<{
  startFrame?: number;
  duration?: number;
}> = ({ startFrame = 0, duration = 45 }) => {
  const frame = useCurrentFrame();
  const f = frame - startFrame;
  if (f < 0 || f > duration) return null;
  const tx = interpolate(f, [0, duration], [-100, 100]);
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background:
          'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.06) 50%, transparent 100%)',
        transform: `translateX(${tx}%)`,
        pointerEvents: 'none',
        borderRadius: 'inherit',
        zIndex: 5,
      }}
    />
  );
};

// ─── FadeToBlack ───────────────────────────────────────────────────────────
export const FadeToBlack: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const opacity = interpolate(
    frame,
    [durationInFrames - 14, durationInFrames],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  if (opacity === 0) return null;
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'black',
        opacity,
        zIndex: 999,
        pointerEvents: 'none',
      }}
    />
  );
};

// ─── ZoomTransition ────────────────────────────────────────────────────────
export const ZoomTransition: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const exitStart = durationInFrames - 18;
  const progress = interpolate(frame, [exitStart, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const scale = 1 + progress * 0.08;
  const opacity = interpolate(frame, [exitStart, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        transform: `scale(${scale})`,
        opacity,
        transformOrigin: 'center center',
      }}
    >
      {children}
    </div>
  );
};
