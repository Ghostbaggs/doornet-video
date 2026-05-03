import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';
import { B, inter, display, SPRING, SectionLabel, LaptopFrame, ZoomTransition } from '../shared';

const complianceRows = [
  {
    title: 'SIA Licence Tracking',
    subtitle: 'Live expiry monitoring — notified before any licence lapses',
  },
  {
    title: 'BS7858 Vetting Standard',
    subtitle:
      'Every guard has passed full UK background vetting — no exceptions',
  },
  {
    title: 'PLI & Employer Liability Insurance',
    subtitle:
      'Guards carry their own PLI. Your EL Insurance requirements are met on every booking.',
  },
];

const ShieldCheckIcon: React.FC = () => (
  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
    <path
      d="M22 4L8 10v11c0 9.36 6.48 18.11 14 20.08C29.52 39.11 36 30.36 36 21V10L22 4z"
      fill="rgba(30,127,107,0.15)"
      stroke={B.green}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M16 22l4.5 4.5L28 18"
      stroke={B.green}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const Scene07: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "Full compliance." — frame 0
  const h1y = spring({ frame, fps, from: 30, to: 0, config: SPRING });
  const h1op = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: 'clamp' });

  // "Zero guesswork." — frame 32
  const h2f = Math.max(0, frame - 32);
  const h2y = spring({ frame: h2f, fps, from: 30, to: 0, config: SPRING });
  const h2op = interpolate(frame, [32, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtitle — frame 48
  const subOp = interpolate(frame, [48, 64], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Cyan line — frame 155–180
  const lineW = interpolate(frame, [155, 180], [0, 680], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Footer — frame 165
  const footerOp = interpolate(frame, [165, 180], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <ZoomTransition>
      <AbsoluteFill
        style={{ background: B.bg, fontFamily: display, overflow: 'hidden' }}
      >
        <SectionLabel>COMPLIANCE &amp; AUDIT</SectionLabel>

        {/* LEFT — Laptop */}
        <div
          style={{ position: 'absolute', top: 175, left: 80, zIndex: 3 }}
        >
          <LaptopFrame
            screenshot="Settings(Compliance & Insurance).png"
            width={840}
            height={620}
            floatAmplitude={4}
          />
        </div>

        {/* RIGHT PANEL */}
        <div
          style={{
            position: 'absolute',
            top: 145,
            left: 1000,
            width: 860,
            zIndex: 3,
          }}
        >
          {/* H1 */}
          <div
            style={{
              fontSize: 56,
              fontWeight: 700,
              color: B.white,
              lineHeight: 1.1,
              marginBottom: 4,
              transform: `translateY(${h1y}px)`,
              opacity: h1op,
            }}
          >
            Full compliance.
          </div>

          {/* H2 */}
          <div
            style={{
              fontSize: 56,
              fontWeight: 700,
              color: B.cyan,
              lineHeight: 1.1,
              marginBottom: 22,
              transform: `translateY(${h2y}px)`,
              opacity: h2op,
            }}
          >
            Zero guesswork.
          </div>

          {/* Subtitle */}
          <p
            style={{
              margin: 0,
              marginBottom: 32,
              fontSize: 20,
              fontWeight: 400,
              color: B.muted,
              lineHeight: 1.6,
              opacity: subOp,
            }}
          >
            Every document checked. Every expiry tracked. Every shift covered.
          </p>

          {/* Compliance rows */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {complianceRows.map((row, i) => {
              const delay = 65 + i * 20;
              const f = Math.max(0, frame - delay);
              const x = spring({ frame: f, fps, from: 30, to: 0, config: SPRING });
              const opacity = interpolate(f, [0, 14], [0, 1], { extrapolateRight: 'clamp' });
              return (
                <div
                  key={row.title}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 20,
                    padding: '18px 0',
                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                    transform: `translateX(${x}px)`,
                    opacity,
                  }}
                >
                  <div style={{ flexShrink: 0, marginTop: 2 }}>
                    <ShieldCheckIcon />
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 20,
                        fontWeight: 600,
                        color: B.white,
                        marginBottom: 4,
                      }}
                    >
                      {row.title}
                    </div>
                    <div style={{ fontSize: 17, fontWeight: 400, color: B.muted, lineHeight: 1.5 }}>
                      {row.subtitle}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Cyan line */}
          <div
            style={{
              marginTop: 24,
              width: lineW,
              height: 1,
              background: B.cyan,
              opacity: 0.25,
            }}
          />

          {/* Footer */}
          <p
            style={{
              margin: '16px 0 0',
              fontSize: 17,
              fontWeight: 400,
              color: B.muted,
              lineHeight: 1.6,
              opacity: footerOp,
            }}
          >
            <span style={{ fontFamily: inter }}>
              Document expiry reminders. Right to Work checks. Full audit trail —
              ready for inspection.
            </span>
          </p>
        </div>
      </AbsoluteFill>
    </ZoomTransition>
  );
};
