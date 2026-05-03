import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';
import { B, display, SPRING, SectionLabel, LaptopFrame, Vignette, ZoomTransition } from '../shared';

const RING_COUNT = 5;
const RING_CYCLE = 75;

const PulseRing: React.FC<{ index: number; frame: number }> = ({ index, frame }) => {
  const cycleFrame = (frame + index * 15) % RING_CYCLE;
  const size = interpolate(cycleFrame, [0, RING_CYCLE], [30, 380]);
  const opacity = interpolate(cycleFrame, [0, RING_CYCLE * 0.6, RING_CYCLE], [0.8, 0.3, 0]);
  return (
    <div
      style={{
        position: 'absolute',
        width: size,
        height: size,
        borderRadius: 999,
        border: `1.5px solid ${B.cyan}`,
        opacity,
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        pointerEvents: 'none',
      }}
    />
  );
};

export const Scene05: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const counter = Math.floor(
    interpolate(frame, [0, 140], [0, 847], { extrapolateRight: 'clamp' })
  );

  // "Expected cover confirmed in:" — frame 150
  const coverOpacity = interpolate(frame, [150, 162], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "4 minutes" — frame 158
  const minsScale = spring({ frame: Math.max(0, frame - 158), fps, from: 0.8, to: 1, config: SPRING });
  const minsOpacity = interpolate(frame, [158, 170], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Vertical label drift
  const labelDrift = Math.sin(frame / 60) * 8;

  return (
    <ZoomTransition>
      <AbsoluteFill
        style={{ background: B.bgDeep, fontFamily: display, overflow: 'hidden' }}
      >
        <Vignette />
        <SectionLabel>MATCH ENGINE</SectionLabel>

        {/* Vertical label */}
        <div
          style={{
            position: 'absolute',
            left: 24,
            top: '50%',
            transform: `translateY(calc(-50% + ${labelDrift}px)) rotate(-90deg)`,
            fontSize: 10,
            letterSpacing: '9px',
            color: B.cyan,
            fontWeight: 700,
            opacity: 0.35,
            whiteSpace: 'nowrap',
            zIndex: 10,
          }}
        >
          ANALYSING
        </div>

        {/* Laptop + rings */}
        <div
          style={{
            position: 'absolute',
            top: 180,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 3,
          }}
        >
          <LaptopFrame
            screenshot="Matches (3).png"
            width={1060}
            height={680}
            floatAmplitude={3}
          />

          {/* Rings centred on the orb in the screenshot — roughly centre of the laptop screen */}
          <div
            style={{
              position: 'absolute',
              top: 380,
              left: 530,
              width: 0,
              height: 0,
              zIndex: 10,
            }}
          >
            {Array.from({ length: RING_COUNT }).map((_, i) => (
              <PulseRing key={i} index={i} frame={frame} />
            ))}
          </div>
        </div>

        {/* Counter */}
        <div
          style={{
            position: 'absolute',
            bottom: 118,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontSize: 26,
            fontWeight: 500,
            color: B.muted,
            zIndex: 3,
          }}
        >
          Scanning{' '}
          <span style={{ color: B.cyan, fontWeight: 700 }}>{counter}</span>
          {' '}BS7858-vetted, SIA-licensed guards near you...
        </div>

        {/* Fill time */}
        <div
          style={{
            position: 'absolute',
            bottom: 52,
            left: 0,
            right: 0,
            textAlign: 'center',
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'center',
            gap: 18,
            zIndex: 3,
          }}
        >
          <span
            style={{
              fontSize: 22,
              fontWeight: 400,
              color: B.muted,
              opacity: coverOpacity,
            }}
          >
            Expected cover confirmed in:
          </span>
          <span
            style={{
              fontSize: 56,
              fontWeight: 700,
              color: B.cyan,
              opacity: minsOpacity,
              transform: `scale(${minsScale})`,
              display: 'inline-block',
            }}
          >
            4 minutes
          </span>
        </div>
      </AbsoluteFill>
    </ZoomTransition>
  );
};
