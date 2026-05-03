import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  staticFile,
} from 'remotion';
import { B, inter, display, SPRING, PatternBg, CinematicGlow, ZoomTransition } from '../shared';

const quoteWords = [
  'In', '20', 'years', 'of', 'running', 'security', 'operations,', "I've", 'never',
  'had', 'a', 'tool', 'that', 'gives', 'me', 'this', 'level', 'of', 'compliance',
  'visibility', 'and', 'last-minute', 'cover', 'confidence.',
];

export const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // "Doornet is what..." — frame 105
  const gameF = Math.max(0, frame - 105);
  const gameSc = spring({ frame: gameF, fps, from: 0.95, to: 1, config: SPRING });
  const gameOp = interpolate(frame, [105, 120], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Attribution — frame 130
  const attrOp = interpolate(frame, [130, 145], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Logomark — frame 148
  const logoOp = interpolate(frame, [148, 162], [0, 0.65], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <ZoomTransition>
      <AbsoluteFill
        style={{ background: B.bg, fontFamily: display, overflow: 'hidden' }}
      >
        <PatternBg opacity={0.03} speedMultiplier={0.2} />
        <CinematicGlow size={600} intensity={0.09} x={-350} />

        {/* Stars */}
        <div
          style={{
            position: 'absolute',
            top: 110,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            gap: 14,
            zIndex: 3,
          }}
        >
          {Array.from({ length: 5 }).map((_, i) => {
            const f = Math.max(0, frame - i * 8);
            const sc = spring({ frame: f, fps, from: 0, to: 1, config: { damping: 18, stiffness: 120 } });
            const op = interpolate(f, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
            return (
              <div key={i} style={{ transform: `scale(${sc})`, opacity: op }}>
                <svg width="46" height="46" viewBox="0 0 46 46" fill={B.cyan}>
                  <path d="M23 3.5l4.9 9.9 10.9 1.6-7.9 7.7 1.9 10.9-9.8-5.2-9.8 5.2 1.9-10.9L7 14.9l10.9-1.6L23 3.5z" />
                </svg>
              </div>
            );
          })}
        </div>

        {/* Decorative quote mark */}
        <div
          style={{
            position: 'absolute',
            top: 200,
            left: 260,
            fontSize: 180,
            color: B.cyan,
            opacity: 0.07,
            lineHeight: 1,
            fontWeight: 900,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        >
          &ldquo;
        </div>

        {/* Quote words */}
        <div
          style={{
            position: 'absolute',
            top: 240,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 1280,
            textAlign: 'center',
            fontSize: 42,
            fontWeight: 600,
            color: B.white,
            lineHeight: 1.28,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '0 11px',
            zIndex: 3,
          }}
        >
          {quoteWords.map((word, i) => {
            const delay = 45 + i * 3;
            const f = Math.max(0, frame - delay);
            const wordY = spring({ frame: f, fps, from: 8, to: 0, config: SPRING });
            const opacity = interpolate(f, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
            return (
              <span
                key={i}
                style={{
                  opacity,
                  transform: `translateY(${wordY}px)`,
                  display: 'inline-block',
                }}
              >
                {word}
              </span>
            );
          })}
        </div>

        {/* "Doornet is what..." */}
        <div
          style={{
            position: 'absolute',
            top: 580,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontSize: 42,
            fontWeight: 700,
            color: B.cyan,
            opacity: gameOp,
            transform: `scale(${gameSc})`,
            zIndex: 3,
          }}
        >
          Doornet is what the industry has needed for a long time.
        </div>

        {/* Attribution */}
        <p
          style={{
            position: 'absolute',
            top: 660,
            left: 0,
            right: 0,
            textAlign: 'center',
            margin: 0,
            fontSize: 20,
            fontWeight: 400,
            color: B.muted,
            opacity: attrOp,
            zIndex: 3,
          }}
        >
          <span style={{ fontFamily: inter }}>— Operations Director, Licensed Venue Group, Manchester</span>
        </p>

        {/* Logomark */}
        <div
          style={{
            position: 'absolute',
            bottom: 60,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'center',
            opacity: logoOp,
            zIndex: 3,
          }}
        >
          <img
            src={staticFile('Doornetjpg01.png')}
            style={{ width: 68, height: 68, objectFit: 'contain' }}
            alt=""
          />
        </div>
      </AbsoluteFill>
    </ZoomTransition>
  );
};
