import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  staticFile,
} from 'remotion';
import { B, display, SPRING, PatternBg, CinematicGlow, Vignette } from '../shared';

// Scene 11 handles its own transition (fade out + logo scale)
const trustItems = [
  {
    label: 'SIA-licensed guards only',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M8 1.5L2.5 4v5.5c0 3.6 2.57 6.97 5.5 7.84C10.93 16.47 13.5 13.1 13.5 9.5V4L8 1.5z"
          stroke={B.cyan}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M5.5 8l2 2 3-3"
          stroke={B.cyan}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: 'BS7858 vetting standard',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="8" r="6" stroke={B.cyan} strokeWidth="1.4" />
        <path
          d="M5.5 8l2 2 3-3"
          stroke={B.cyan}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: 'No agency contracts',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect x="2" y="3" width="12" height="10" rx="2" stroke={B.cyan} strokeWidth="1.4" />
        <path
          d="M5 7h6M5 10h4"
          stroke={B.cyan}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: 'Same-day guard payment',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <circle cx="8" cy="8" r="6" stroke={B.cyan} strokeWidth="1.4" />
        <path
          d="M8 4.5v3.5l2.5 2.5"
          stroke={B.cyan}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export const Scene11: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const HOLD = 8;

  // Glow pulse
  const glowScale = 1 + Math.sin(frame / 100) * 0.08;

  // Logo — frame 8–32
  const lf = Math.max(0, frame - HOLD);
  const logoScale = spring({ frame: lf, fps, from: 0.78, to: 1, config: { damping: 20, stiffness: 60 } });
  const logoOp = interpolate(frame, [HOLD, HOLD + 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const logoFloat = Math.sin(frame / 100) * 7;

  // End fade — logo scales down
  const endScale = interpolate(frame, [330, durationInFrames], [1, 0.95], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const endFade = interpolate(frame, [330, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Thin horizontal line — frame 28, draws from centre
  const lineHalf = interpolate(frame, [28, 58], [0, 960], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Headline — frame 48
  const hf = Math.max(0, frame - 48);
  const hy = spring({ frame: hf, fps, from: 28, to: 0, config: SPRING });
  const hop = interpolate(frame, [48, 64], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "today." — frame 62
  const tf = Math.max(0, frame - 62);
  const ty = spring({ frame: tf, fps, from: 28, to: 0, config: SPRING });
  const top2 = interpolate(frame, [62, 78], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Buttons — frame 80
  const bf = Math.max(0, frame - 80);
  const by = spring({ frame: bf, fps, from: 20, to: 0, config: SPRING });
  const bop = interpolate(frame, [80, 96], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const btn1Pulse = 1 + Math.sin(frame / 55) * 0.018;
  const btn2Pulse = 1 + Math.sin((frame + 28) / 55) * 0.018;

  // Phone mockup — frame 130
  const phonef = Math.max(0, frame - 130);
  const phoneSc = spring({ frame: phonef, fps, from: 0.8, to: 1, config: SPRING });
  const phoneOp = interpolate(frame, [130, 148], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const phoneFloat = Math.sin(frame / 80) * 4;

  return (
    <AbsoluteFill
      style={{
        background: B.bg,
        fontFamily: display,
        overflow: 'hidden',
        opacity: endFade,
      }}
    >
      <Vignette />
      <PatternBg opacity={0.05} speedMultiplier={0.35} />

      {/* Glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${glowScale})`,
          zIndex: 1,
        }}
      >
        <CinematicGlow size={1000} intensity={0.17} />
      </div>

      {/* Logo */}
      <div
        style={{
          position: 'absolute',
          top: 190,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 3,
          opacity: logoOp,
        }}
      >
        <img
          src={staticFile('Doornet-Full-Logo-White.svg')}
          style={{
            width: 460,
            transform: `scale(${logoScale * endScale}) translateY(${logoFloat}px)`,
          }}
          alt="Doornet"
        />
      </div>

      {/* Thin line — draws from centre */}
      <div
        style={{
          position: 'absolute',
          top: 420,
          left: 0,
          right: 0,
          height: 1,
          zIndex: 3,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: '50%',
            top: 0,
            width: lineHalf,
            height: 1,
            background: 'rgba(15,191,199,0.12)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            width: lineHalf,
            height: 1,
            background: 'rgba(15,191,199,0.12)',
          }}
        />
      </div>

      {/* Headline */}
      <div
        style={{
          position: 'absolute',
          top: 450,
          left: 0,
          right: 0,
          textAlign: 'center',
          zIndex: 3,
        }}
      >
        <span
          style={{
            fontSize: 66,
            fontWeight: 700,
            color: B.white,
            opacity: hop,
            transform: `translateY(${hy}px)`,
            display: 'inline-block',
          }}
        >
          Streamline your security operations
        </span>
        {' '}
        <span
          style={{
            fontSize: 66,
            fontWeight: 700,
            color: B.cyan,
            opacity: top2,
            transform: `translateY(${ty}px)`,
            display: 'inline-block',
          }}
        >
          today.
        </span>
      </div>

      {/* Buttons */}
      <div
        style={{
          position: 'absolute',
          top: 600,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          gap: 28,
          opacity: bop,
          transform: `translateY(${by}px)`,
          zIndex: 3,
        }}
      >
        <div
          style={{
            background: B.cyan,
            color: B.bg,
            fontWeight: 700,
            fontSize: 25,
            padding: '22px 46px',
            borderRadius: 999,
            transform: `scale(${btn1Pulse})`,
            boxShadow:
              '0 0 70px rgba(15,191,199,0.45), 0 20px 50px rgba(0,0,0,0.3)',
            cursor: 'default',
          }}
        >
          Post your first shift free
        </div>
        <div
          style={{
            border: '2px solid rgba(15,191,199,0.55)',
            color: B.cyan,
            fontWeight: 700,
            fontSize: 25,
            padding: '22px 46px',
            borderRadius: 999,
            transform: `scale(${btn2Pulse})`,
            cursor: 'default',
          }}
        >
          doornet.co.uk
        </div>
      </div>

      {/* Trust badges */}
      <div
        style={{
          position: 'absolute',
          top: 730,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          gap: 52,
          zIndex: 3,
        }}
      >
        {trustItems.map((t, i) => {
          const delay = 118 + i * 12;
          const opacity = interpolate(frame, [delay, delay + 16], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <div
              key={t.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontSize: 17,
                fontWeight: 400,
                color: B.muted,
                opacity,
              }}
            >
              {t.icon}
              {t.label}
            </div>
          );
        })}
      </div>

      {/* Phone mockup */}
      <div
        style={{
          position: 'absolute',
          bottom: 24,
          left: '50%',
          transform: `translateX(-50%) scale(${phoneSc}) translateY(${phoneFloat}px)`,
          opacity: phoneOp,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          zIndex: 3,
        }}
      >
        <div
          style={{
            width: 180,
            height: 280,
            borderRadius: 36,
            background: '#000D14',
            border: '2px solid rgba(255,255,255,0.12)',
            overflow: 'hidden',
          }}
        >
          <img
            src={staticFile('Post a shift (1).png')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              borderRadius: 34,
              display: 'block',
            }}
            alt=""
          />
        </div>
        <span style={{ fontSize: 16, fontWeight: 400, color: B.muted }}>
          Available on iOS &amp; Android
        </span>
      </div>

      {/* Final fade to black */}
      {frame >= 330 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'black',
            opacity: interpolate(frame, [330, durationInFrames], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            zIndex: 999,
            pointerEvents: 'none',
          }}
        />
      )}
    </AbsoluteFill>
  );
};
