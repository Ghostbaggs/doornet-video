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
  CinematicGlow,
  ShimmerEffect,
  ZoomTransition,
} from '../shared';

const cards = [
  {
    title: 'BS7858 Vetted Guards Only',
    subtitle: 'Full BS7858 background checks covering: employment history, criminal record, financial probity and identity verification.',
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <path
          d="M32 6L10 16v16c0 13.6 9.36 26.3 22 29.2C44.64 58.3 54 45.6 54 32V16L32 6z"
          fill="rgba(15,191,199,0.08)"
          stroke={B.cyan}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M22 32l7 7 13-14"
          stroke={B.cyan}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Last-Minute Cover in Minutes',
    subtitle:
      'Post a gap. Get a confirmed, licensed replacement before it becomes a crisis.',
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="22" stroke={B.cyan} strokeWidth="2.2" />
        <path
          d="M32 18v14l8 8"
          stroke={B.cyan}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M46 12l4-4M18 12l-4-4"
          stroke={B.cyan}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: 'Licence & Document Tracking',
    subtitle:
      'SIA expiry alerts, PLI reminders and Right to Work — all in one dashboard.',
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <rect
          x="12"
          y="8"
          width="40"
          height="48"
          rx="5"
          stroke={B.cyan}
          strokeWidth="2.2"
        />
        <path
          d="M20 24h24M20 34h24M20 44h16"
          stroke={B.cyan}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: 'Cut Agency Dependency Completely',
    subtitle:
      'No agency markups. No middlemen. Direct access to verified, self-employed guards.',
    icon: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
        <path
          d="M16 32c0-8.84 7.16-16 16-16 4.42 0 8.42 1.79 11.3 4.7L48 26"
          stroke={B.cyan}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M48 32c0 8.84-7.16 16-16 16-4.42 0-8.42-1.79-11.3-4.7L16 38"
          stroke={B.cyan}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M44 18v10h-10"
          stroke={B.cyan}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20 46v-10h10"
          stroke={B.cyan}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export const Scene09: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "Advanced security operations." — frame 0
  const h1y = spring({ frame, fps, from: 25, to: 0, config: SPRING });
  const h1op = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });

  // "Without the agency overhead." — frame 22+14=36
  const h2f = Math.max(0, frame - 36);
  const h2y = spring({ frame: h2f, fps, from: 25, to: 0, config: SPRING });
  const h2op = interpolate(frame, [36, 52], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <ZoomTransition>
      <AbsoluteFill
        style={{ background: B.bg, fontFamily: display, overflow: 'hidden' }}
      >
        <PatternBg opacity={0.03} speedMultiplier={0.2} />
        <CinematicGlow size={700} intensity={0.1} y={-300} />

        {/* Headline */}
        <div
          style={{
            position: 'absolute',
            top: 95,
            left: 0,
            right: 0,
            textAlign: 'center',
            zIndex: 3,
          }}
        >
          <div
            style={{
              fontSize: 60,
              fontWeight: 700,
              color: B.white,
              transform: `translateY(${h1y}px)`,
              opacity: h1op,
              lineHeight: 1.1,
            }}
          >
            Advanced security operations.
          </div>
          <div
            style={{
              fontSize: 60,
              fontWeight: 700,
              color: B.cyan,
              transform: `translateY(${h2y}px)`,
              opacity: h2op,
              lineHeight: 1.1,
            }}
          >
            Without the agency overhead.
          </div>
        </div>

        {/* 2×2 grid */}
        <div
          style={{
            position: 'absolute',
            top: 300,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'grid',
            gridTemplateColumns: '750px 750px',
            gap: 30,
            width: 1530,
            zIndex: 3,
          }}
        >
          {cards.map((card, i) => {
            const delay = 50 + i * 16;
            const f = Math.max(0, frame - delay);
            const sc = spring({ frame: f, fps, from: 0.88, to: 1, config: SPRING });
            const opacity = interpolate(f, [0, 14], [0, 1], { extrapolateRight: 'clamp' });
            return (
              <div
                key={card.title}
                style={{
                  background:
                    'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(15,191,199,0.03) 100%)',
                  border: '1px solid rgba(15,191,199,0.15)',
                  borderRadius: 20,
                  padding: '34px 38px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 28,
                  transform: `scale(${sc})`,
                  opacity,
                  boxShadow:
                    '0 20px 60px rgba(0,0,0,0.4), 0 0 80px rgba(15,191,199,0.10)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <ShimmerEffect startFrame={delay} duration={40} />
                <div style={{ flexShrink: 0 }}>{card.icon}</div>
                <div>
                  <div
                    style={{
                      fontSize: 30,
                      fontWeight: 700,
                      color: B.white,
                      marginBottom: 10,
                      lineHeight: 1.2,
                    }}
                  >
                    {card.title}
                  </div>
                  <div
                    style={{
                      fontSize: 17,
                      fontWeight: 400,
                      color: B.muted,
                      lineHeight: 1.55,
                      fontFamily: inter,
                    }}
                  >
                    {card.subtitle}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </ZoomTransition>
  );
};
