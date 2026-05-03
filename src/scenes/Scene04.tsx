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
  CinematicGlow,
  ShimmerEffect,
  ZoomTransition,
} from '../shared';

const features = [
  'Specify role — Door Supervisor, Security Officer, CCTV Operator',
  'Set urgency: standard booking or emergency last-minute cover',
  'Guards matched on SIA validity, distance and reliability score',
  'No agency calls. No waiting. No compliance risk.',
  'Post permanent roles too — Door Supervisor, Security Officer, CCTV Operator',
];

export const Scene04: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "Post a shift." — springs from x:-30, frame 0–25
  const h1f = frame;
  const h1x = spring({ frame: h1f, fps, from: -30, to: 0, config: SPRING });
  const h1opacity = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: 'clamp' });

  // "Get matched in minutes." — frame 32
  const h2f = Math.max(0, frame - 32);
  const h2x = spring({ frame: h2f, fps, from: -30, to: 0, config: SPRING });
  const h2opacity = interpolate(frame, [32, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Body text — frame 50–68
  const bodyOpacity = interpolate(frame, [50, 68], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Pill button — frame 160
  const pillOpacity = interpolate(frame, [160, 176], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pillScale = 1 + Math.sin(frame / 45) * 0.018;

  return (
    <ZoomTransition>
      <AbsoluteFill
        style={{ background: B.bg, fontFamily: display, overflow: 'hidden' }}
      >
        <CinematicGlow size={600} intensity={0.1} x={-500} />
        <SectionLabel>POST A SHIFT</SectionLabel>

        {/* LEFT PANEL */}
        <div
          style={{
            position: 'absolute',
            top: 160,
            left: 90,
            width: 740,
            zIndex: 3,
          }}
        >
          {/* Line 1 */}
          <div
            style={{
              fontSize: 62,
              fontWeight: 700,
              color: B.white,
              lineHeight: 1.05,
              marginBottom: 4,
              transform: `translateX(${h1x}px)`,
              opacity: h1opacity,
            }}
          >
            Post a shift.
          </div>

          {/* Line 2 */}
          <div
            style={{
              fontSize: 62,
              fontWeight: 700,
              color: B.cyan,
              lineHeight: 1.05,
              marginBottom: 32,
              transform: `translateX(${h2x}px)`,
              opacity: h2opacity,
            }}
          >
            Get matched in minutes.
          </div>

          {/* Body */}
          <p
            style={{
              margin: 0,
              marginBottom: 40,
              fontSize: 21,
              fontWeight: 400,
              color: B.muted,
              lineHeight: 1.75,
              opacity: bodyOpacity,
            }}
          >
            <span style={{ fontFamily: inter }}>
              Whether planned cover or a last-minute gap — post your requirements
              and Doornet instantly matches you with self-employed, SIA-licensed
              guards who are available, local and fully vetted to BS7858.
            </span>
          </p>

          {/* Feature lines */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            {features.map((feat, i) => {
              const delay = 70 + i * 14;
              const f = Math.max(0, frame - delay);
              const x = spring({ frame: f, fps, from: -20, to: 0, config: SPRING });
              const opacity = interpolate(f, [0, 12], [0, 1], { extrapolateRight: 'clamp' });
              return (
                <div
                  key={feat}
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
                      background: B.cyan,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  >
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path
                        d="M1 4l2.5 2.5L9 1"
                        stroke="#002F3A"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span style={{ fontSize: 20, fontWeight: 500, color: B.offWhite, lineHeight: 1.4 }}>
                    {feat}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Pill button */}
          <div
            style={{
              marginTop: 44,
              opacity: pillOpacity,
              transform: `scale(${pillScale})`,
              transformOrigin: 'left center',
              display: 'inline-block',
            }}
          >
            <div
              style={{
                background: B.cyan,
                color: B.bg,
                fontWeight: 700,
                fontSize: 22,
                padding: '18px 40px',
                borderRadius: 999,
                boxShadow: '0 0 50px rgba(15,191,199,0.4)',
                display: 'inline-block',
              }}
            >
              Publish Shift →
            </div>
          </div>
        </div>

        {/* RIGHT — Laptop */}
        <div
          style={{
            position: 'absolute',
            top: 90,
            left: 900,
            zIndex: 3,
            overflow: 'hidden',
            borderRadius: 14,
          }}
        >
          <LaptopFrame
            screenshot="Post a shift.png"
            width={960}
            height={700}
            entryDelay={0}
          />
          <ShimmerEffect startFrame={15} duration={45} />
        </div>
      </AbsoluteFill>
    </ZoomTransition>
  );
};
