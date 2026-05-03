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
  ShimmerEffect,
  ZoomTransition,
} from '../shared';

const guards = [
  {
    name: 'Ahmed Bello',
    role: 'Door Supervisor · SIA exp 10 Jan 2026',
    pills: ['⭐ 4.9', 'PLI ✓', 'BS7858 ✓', '1.4 mi', 'Available'],
  },
  {
    name: 'Devon Lane',
    role: 'Door Supervisor · SIA exp 14 Mar 2026',
    pills: ['⭐ 4.8', 'PLI ✓', 'BS7858 ✓', '2.1 mi', 'Available'],
  },
  {
    name: 'Brook Simm',
    role: 'CCTV Operator · SIA exp 22 Jun 2026',
    pills: ['⭐ 4.7', 'PLI ✓', 'BS7858 ✓', 'CCTV Licence ✓', '3.0 mi', 'Available'],
  },
];

const Pill: React.FC<{ label: string }> = ({ label }) => (
  <span
    style={{
      background: B.cyanDim,
      color: B.cyan,
      borderRadius: 999,
      padding: '4px 12px',
      fontSize: 14,
      fontWeight: 500,
    }}
  >
    {label}
  </span>
);

export const Scene06: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "Your top-matched guards." — frame 0–20
  const h1y = spring({ frame, fps, from: 25, to: 0, config: SPRING });
  const h1op = interpolate(frame, [0, 16], [0, 1], { extrapolateRight: 'clamp' });

  // "Ready now." — frame 30
  const h2f = Math.max(0, frame - 30);
  const h2y = spring({ frame: h2f, fps, from: 25, to: 0, config: SPRING });
  const h2op = interpolate(frame, [30, 44], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtext — frame 45
  const subOp = interpolate(frame, [45, 62], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Compliance note — frame 150
  const noteOp = interpolate(frame, [150, 166], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Fill badge — frame 165
  const badgef = Math.max(0, frame - 165);
  const badgeSc = spring({ frame: badgef, fps, from: 0.8, to: 1, config: SPRING });
  const badgeOp = interpolate(frame, [165, 178], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const badgePulse = 1 + Math.sin(frame / 55) * 0.018;

  return (
    <ZoomTransition>
      <AbsoluteFill
        style={{ background: B.bg, fontFamily: display, overflow: 'hidden' }}
      >
        <SectionLabel>YOUR MATCHES</SectionLabel>

        {/* LEFT — Laptop */}
        <div
          style={{ position: 'absolute', top: 160, left: 80, zIndex: 3 }}
        >
          <LaptopFrame
            screenshot="Matches (1).png"
            width={880}
            height={640}
            floatAmplitude={5}
          />
        </div>

        {/* RIGHT PANEL */}
        <div
          style={{
            position: 'absolute',
            top: 140,
            left: 1020,
            width: 840,
            zIndex: 3,
          }}
        >
          {/* H1 */}
          <div
            style={{
              fontSize: 50,
              fontWeight: 700,
              color: B.white,
              lineHeight: 1.1,
              marginBottom: 4,
              transform: `translateY(${h1y}px)`,
              opacity: h1op,
            }}
          >
            Your top-matched guards.
          </div>

          {/* H2 */}
          <div
            style={{
              fontSize: 50,
              fontWeight: 700,
              color: B.cyan,
              lineHeight: 1.1,
              marginBottom: 20,
              transform: `translateY(${h2y}px)`,
              opacity: h2op,
            }}
          >
            Ready now.
          </div>

          {/* Subtext */}
          <p
            style={{
              margin: 0,
              marginBottom: 28,
              fontSize: 19,
              fontWeight: 400,
              color: B.muted,
              lineHeight: 1.55,
              opacity: subOp,
            }}
          >
            Every guard ranked by SIA licence validity, distance, reliability
            and attendance record.
          </p>

          {/* Guard cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {guards.map((g, i) => {
              const delay = 60 + i * 18;
              const f = Math.max(0, frame - delay);
              const y = spring({ frame: f, fps, from: 45, to: 0, config: SPRING });
              const opacity = interpolate(f, [0, 14], [0, 1], { extrapolateRight: 'clamp' });
              return (
                <div
                  key={g.name}
                  style={{
                    background: '#001520',
                    border: `1px solid rgba(15,191,199,0.18)`,
                    borderLeft: `4px solid ${B.cyan}`,
                    borderRadius: 16,
                    padding: '22px 26px',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                    transform: `translateY(${y}px)`,
                    opacity,
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <ShimmerEffect startFrame={delay} duration={30} />
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: 12,
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 24, fontWeight: 700, color: B.white, marginBottom: 3 }}>
                        {g.name}
                      </div>
                      <div style={{ fontSize: 17, fontWeight: 400, color: B.muted }}>
                        {g.role}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {g.pills.map((p) => (
                      <Pill key={p} label={p} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Compliance note */}
          <p
            style={{
              margin: '18px 0 0',
              fontSize: 17,
              fontWeight: 400,
              color: 'rgba(153,172,176,0.7)',
              lineHeight: 1.5,
              opacity: noteOp,
            }}
          >
            <span style={{ fontFamily: inter }}>
              Every match carries valid PLI and meets BS7858 vetting standards.
              No exceptions.
            </span>
          </p>

          {/* Fill time badge */}
          <div
            style={{
              marginTop: 20,
              opacity: badgeOp,
              transform: `scale(${badgeSc * badgePulse})`,
              transformOrigin: 'left center',
              display: 'inline-block',
            }}
          >
            <div
              style={{
                background: B.cyan,
                color: B.bg,
                fontWeight: 700,
                fontSize: 18,
                padding: '10px 20px',
                borderRadius: 999,
                boxShadow: '0 0 40px rgba(15,191,199,0.4)',
              }}
            >
              ⚡ 4 min fill time
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </ZoomTransition>
  );
};
