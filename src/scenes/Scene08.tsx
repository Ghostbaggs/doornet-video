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
  SectionLabel,
  LaptopFrame,
  AnnotationPill,
  ZoomTransition,
} from '../shared';

export const Scene08: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Headline "Know exactly who's on site." — frame 0–22
  const h1y = spring({ frame, fps, from: 20, to: 0, config: SPRING });
  const h1op = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: 'clamp' });

  // "And when." — frame 28
  const h2f = Math.max(0, frame - 28);
  const h2y = spring({ frame: h2f, fps, from: 20, to: 0, config: SPRING });
  const h2op = interpolate(frame, [28, 42], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtitle — frame 40
  const subOp = interpolate(frame, [40, 56], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Pulsing glow on check-in widget
  const glowN = interpolate(Math.sin(frame / 8), [-1, 1], [2, 14]);

  // Activity feed card — frame 100, slides from right
  const feedX = spring({ frame: Math.max(0, frame - 100), fps, from: 180, to: 0, config: SPRING });
  const feedOp = interpolate(frame, [100, 115], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <ZoomTransition>
      <AbsoluteFill
        style={{ background: B.bg, fontFamily: display, overflow: 'hidden' }}
      >
        <SectionLabel>AUTO PAYMENT · NO CONTRACTS</SectionLabel>

        {/* Headline block above laptop */}
        <div
          style={{
            position: 'absolute',
            top: 60,
            left: 0,
            right: 0,
            textAlign: 'center',
            zIndex: 3,
          }}
        >
          <div
            style={{
              fontSize: 52,
              fontWeight: 700,
              color: B.white,
              display: 'inline',
              transform: `translateY(${h1y}px)`,
              opacity: h1op,
            }}
          >
            Get paid. Automatically.{' '}
          </div>
          <div
            style={{
              fontSize: 52,
              fontWeight: 700,
              color: B.cyan,
              display: 'inline',
              transform: `translateY(${h2y}px)`,
              opacity: h2op,
            }}
          >
            No invoices. No chasing.
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 400,
              color: B.muted,
              marginTop: 12,
              opacity: subOp,
              lineHeight: 1.55,
            }}
          >
            <span style={{ fontFamily: inter }}>
              Every shift completed on Doornet triggers automatic payment to your guards.
              No subscriptions. No contracts. No hidden agency fees.
            </span>
          </div>
        </div>

        {/* Laptop centred */}
        <div
          style={{
            position: 'absolute',
            top: 220,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 3,
          }}
        >
          <LaptopFrame
            screenshot="Billings.png"
            width={1080}
            height={680}
            floatAmplitude={4}
          />

          {/* Pulsing highlight on check-in widget area */}
          <div
            style={{
              position: 'absolute',
              top: 215,
              left: 56,
              width: 340,
              height: 110,
              borderRadius: 12,
              border: '1px solid rgba(15,191,199,0.4)',
              boxShadow: `0 0 0 ${glowN}px rgba(15,191,199,0.25)`,
              pointerEvents: 'none',
              zIndex: 5,
            }}
          />
        </div>

        {/* Annotation pills */}
        <AnnotationPill
          delay={50}
          style={{ left: 180, top: 740 }}
        >
          Auto-payment on shift completion
        </AnnotationPill>

        <AnnotationPill
          delay={68}
          style={{ left: 1060, top: 520 }}
        >
          Download invoices instantly
        </AnnotationPill>

        <AnnotationPill
          delay={86}
          style={{ left: 1380, top: 285 }}
        >
          No subscription. No contract. Ever.
        </AnnotationPill>

        {/* Activity feed card */}
        <div
          style={{
            position: 'absolute',
            top: 820,
            right: 80,
            width: 480,
            background: 'rgba(0,13,20,0.9)',
            backdropFilter: 'blur(16px)',
            border: `1px solid ${B.cardBorder}`,
            borderRadius: 14,
            padding: '20px 26px',
            opacity: feedOp,
            transform: `translateX(${feedX}px)`,
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontSize: 19,
              fontWeight: 600,
              color: B.white,
              marginBottom: 8,
            }}
          >
            Shift completed — payment processed automatically
          </div>
          <div style={{ fontSize: 16, fontWeight: 400, color: B.muted }}>
            Invoice available to download · instant
          </div>
        </div>
      </AbsoluteFill>
    </ZoomTransition>
  );
};
