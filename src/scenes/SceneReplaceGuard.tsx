import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';
import {
  B,
  inter,
  display,
  SPRING,
  PatternBg,
  Vignette,
  SectionLabel,
  LaptopFrame,
  ShimmerEffect,
  ZoomTransition,
} from '../shared';

const steps = [
  'Guard no-show triggers instant network alert',
  'Nearby verified guards notified within seconds',
  'Replacement confirmed — shift covered. No calls. No chaos.',
];

export const SceneReplaceGuard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const HOLD = 8;

  // "Guard doesn't show?" — springs from y+25, frame 8
  const h1f = Math.max(0, frame - HOLD);
  const h1y = spring({ frame: h1f, fps, from: 25, to: 0, config: SPRING });
  const h1op = interpolate(frame, [HOLD, HOLD + 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "Replace them in 60 seconds." — frame 34
  const h2f = Math.max(0, frame - 34);
  const h2y = spring({ frame: h2f, fps, from: 25, to: 0, config: SPRING });
  const h2op = interpolate(frame, [34, 50], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Body — frame 52
  const bodyOp = interpolate(frame, [52, 72], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Red pulsing dot at frame 60
  const dotVisible = frame >= 60;
  const dotOpacity = dotVisible
    ? 0.8 + Math.sin(((frame - 60) / 25) * Math.PI * 2) * 0.2
    : 0;

  // Green confirmation pill — frame 140
  const pillf = Math.max(0, frame - 140);
  const pillSc = spring({ frame: pillf, fps, from: 0.8, to: 1, config: SPRING });
  const pillOp = interpolate(frame, [140, 154], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pillPulse = 1 + Math.sin(frame / 45) * 0.015;

  return (
    <ZoomTransition>
      <AbsoluteFill
        style={{ background: B.bgDeep, fontFamily: display, overflow: 'hidden' }}
      >
        <Vignette />
        <PatternBg opacity={0.03} speedMultiplier={0.2} />
        <SectionLabel>INSTANT GUARD REPLACEMENT</SectionLabel>

        {/* LEFT PANEL */}
        <div
          style={{
            position: 'absolute',
            top: 160,
            left: 90,
            width: 720,
            zIndex: 3,
          }}
        >
          {/* Line 1 */}
          <div
            style={{
              fontSize: 58,
              fontWeight: 700,
              color: B.white,
              lineHeight: 1.1,
              marginBottom: 4,
              transform: `translateY(${h1y}px)`,
              opacity: h1op,
            }}
          >
            Guard doesn&apos;t show?
          </div>

          {/* Line 2 */}
          <div
            style={{
              fontSize: 58,
              fontWeight: 700,
              color: B.cyan,
              lineHeight: 1.1,
              marginBottom: 30,
              transform: `translateY(${h2y}px)`,
              opacity: h2op,
            }}
          >
            Replace them in 60 seconds.
          </div>

          {/* Body */}
          <p
            style={{
              margin: 0,
              marginBottom: 36,
              fontSize: 20,
              fontWeight: 400,
              color: B.muted,
              lineHeight: 1.75,
              opacity: bodyOp,
            }}
          >
            <span style={{ fontFamily: inter }}>
              When a guard fails to show, Doornet immediately alerts every nearby
              SIA-licensed, BS7858-vetted guard on the network. Your shift is
              covered before your operation feels the gap.
            </span>
          </p>

          {/* Feature lines */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            {steps.map((text, i) => {
              const delay = 80 + i * 14;
              const f = Math.max(0, frame - delay);
              const x = spring({ frame: f, fps, from: -20, to: 0, config: SPRING });
              const opacity = interpolate(f, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
              return (
                <div
                  key={text}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 14,
                    transform: `translateX(${x}px)`,
                    opacity,
                  }}
                >
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: '50%',
                      background: '#F59E0B',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  >
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path
                        d="M5 2.5v3"
                        stroke="white"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <circle cx="5" cy="7.5" r="0.8" fill="white" />
                    </svg>
                  </div>
                  <span
                    style={{
                      fontSize: 19,
                      fontWeight: 500,
                      color: B.offWhite,
                      lineHeight: 1.45,
                    }}
                  >
                    {text}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Green confirmation pill */}
          <div
            style={{
              marginTop: 40,
              opacity: pillOp,
              transform: `scale(${pillSc * pillPulse})`,
              transformOrigin: 'left center',
              display: 'inline-block',
            }}
          >
            <div
              style={{
                background: B.green,
                color: B.white,
                fontWeight: 700,
                fontSize: 18,
                padding: '12px 24px',
                borderRadius: 999,
                display: 'inline-block',
              }}
            >
              ✓ Shift covered. Operation protected.
            </div>
          </div>
        </div>

        {/* RIGHT — Laptop */}
        <div
          style={{
            position: 'absolute',
            top: 90,
            left: 880,
            zIndex: 3,
            borderRadius: 14,
            overflow: 'hidden',
          }}
        >
          <LaptopFrame
            screenshot="Replace Guard.png"
            width={980}
            height={700}
            entryDelay={HOLD}
            floatAmplitude={5}
          />
          <ShimmerEffect startFrame={18} duration={37} />

          {/* Red urgency dot — live alert indicator */}
          {dotVisible && (
            <div
              style={{
                position: 'absolute',
                top: 52,
                right: 20,
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: '#EF4444',
                opacity: dotOpacity,
                zIndex: 10,
                boxShadow: '0 0 8px rgba(239,68,68,0.8)',
              }}
            />
          )}
        </div>
      </AbsoluteFill>
    </ZoomTransition>
  );
};
