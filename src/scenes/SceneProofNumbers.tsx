import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  staticFile,
} from 'remotion';
import { B, inter, display, SPRING, CinematicGlow, ZoomTransition } from '../shared';

export const SceneProofNumbers: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Headline — frame 0–20 (all animation preserved)
  const titleY = spring({ frame, fps, from: 20, to: 0, config: SPRING });
  const titleOp = interpolate(frame, [0, 16], [0, 1], { extrapolateRight: 'clamp' });

  // Stat 1 counter (preserved)
  const counter = Math.floor(
    interpolate(frame, [35, 115], [0, 847], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  // Footnote (preserved)
  const noteOp = interpolate(frame, [110, 126], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const statDelays = [35, 50, 65, 80];

  const statEntry = (delay: number) => {
    const f = Math.max(0, frame - delay);
    const sc = spring({ frame: f, fps, from: 0.88, to: 1, config: SPRING });
    const y = spring({ frame: f, fps, from: 30, to: 0, config: SPRING });
    const opacity = interpolate(f, [0, 14], [0, 1], { extrapolateRight: 'clamp' });
    const lineOp = interpolate(frame, [delay + 10, delay + 22], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    return { sc, y, opacity, lineOp };
  };

  const s1 = statEntry(statDelays[0]);
  const s2 = statEntry(statDelays[1]);
  const s3 = statEntry(statDelays[2]);

  const s4f = Math.max(0, frame - statDelays[3]);
  const s4sc = spring({ frame: s4f, fps, from: 0, to: 1, config: { damping: 10, stiffness: 200, mass: 0.6 } });
  const s4y = spring({ frame: s4f, fps, from: 30, to: 0, config: SPRING });
  const s4op = interpolate(frame, [statDelays[3], statDelays[3] + 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const s4lineOp = interpolate(frame, [statDelays[3] + 10, statDelays[3] + 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Dark-teal transition overlay for white→dark transition
  const fadeOp = interpolate(frame, [durationInFrames - 14, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const BODY_TEXT = '#4A6572';

  const statBlock = (
    numNode: React.ReactNode,
    subLine1: string,
    subLine2: string,
    entry: { sc: number; y: number; opacity: number; lineOp: number }
  ) => (
    <div
      style={{
        width: 340,
        textAlign: 'center',
        transform: `scale(${entry.sc}) translateY(${entry.y}px)`,
        opacity: entry.opacity,
      }}
    >
      <div style={{ marginBottom: 14, display: 'flex', justifyContent: 'center', alignItems: 'baseline', gap: 4 }}>
        {numNode}
      </div>
      <div
        style={{
          width: 48,
          height: 2,
          background: B.cyan,
          opacity: 0.6 * entry.lineOp,
          margin: '0 auto 16px',
        }}
      />
      <div style={{ fontSize: 18, fontWeight: 400, color: BODY_TEXT, lineHeight: 1.5, fontFamily: inter }}>
        {subLine1}
        <br />
        {subLine2}
      </div>
    </div>
  );

  return (
    <ZoomTransition>
      <AbsoluteFill
        style={{ background: '#F8FEFF', fontFamily: display, overflow: 'hidden' }}
      >
        {/* Black pattern at 3% — visible on near-white */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${staticFile('Doornet-Pattern-Black.png')})`,
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            opacity: 0.03,
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />

        {/* Very subtle glow on white */}
        <CinematicGlow size={800} intensity={0.07} />

        {/* Headline — dark on white */}
        <div
          style={{
            position: 'absolute',
            top: 110,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontSize: 52,
            fontWeight: 700,
            color: '#002F3A',
            transform: `translateY(${titleY}px)`,
            opacity: titleOp,
            zIndex: 3,
            fontFamily: display,
          }}
        >
          The numbers speak for themselves.
        </div>

        {/* Stat row */}
        <div
          style={{
            position: 'absolute',
            top: 280,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: 80,
            alignItems: 'flex-start',
            zIndex: 3,
          }}
        >
          {statBlock(
            <>
              <span style={{ fontSize: 88, fontWeight: 700, color: B.cyan, lineHeight: 1, fontFamily: display }}>{counter}</span>
              <span style={{ fontSize: 60, fontWeight: 700, color: B.cyan, fontFamily: display }}>+</span>
            </>,
            'BS7858-vetted guards',
            'on the Doornet network',
            s1
          )}

          {statBlock(
            <>
              <span style={{ fontSize: 88, fontWeight: 700, color: B.cyan, lineHeight: 1, fontFamily: display }}>4</span>
              <span style={{ fontSize: 48, fontWeight: 700, color: '#99ACB0', marginLeft: 4, fontFamily: display }}>min</span>
            </>,
            'average shift fill time',
            'from post to confirmed guard',
            s2
          )}

          {statBlock(
            <>
              <span style={{ fontSize: 88, fontWeight: 700, color: B.cyan, lineHeight: 1, fontFamily: display }}>100</span>
              <span style={{ fontSize: 48, fontWeight: 700, color: B.cyan, fontFamily: display }}>%</span>
            </>,
            'SIA-verified',
            'on every single booking',
            s3
          )}

          {/* Stat 4 — overshoot spring */}
          <div
            style={{
              width: 340,
              textAlign: 'center',
              transform: `scale(${s4sc}) translateY(${s4y}px)`,
              opacity: s4op,
            }}
          >
            <div style={{ marginBottom: 14, display: 'flex', justifyContent: 'center', alignItems: 'baseline' }}>
              <span style={{ fontSize: 88, fontWeight: 700, color: B.cyan, lineHeight: 1, fontFamily: display }}>£0</span>
            </div>
            <div
              style={{
                width: 48,
                height: 2,
                background: B.cyan,
                opacity: 0.6 * s4lineOp,
                margin: '0 auto 16px',
              }}
            />
            <div style={{ fontSize: 18, fontWeight: 400, color: BODY_TEXT, lineHeight: 1.5, fontFamily: inter }}>
              agency markup
              <br />
              Direct access. No middlemen.
            </div>
          </div>
        </div>

        {/* Footnote */}
        <p
          style={{
            position: 'absolute',
            bottom: 48,
            left: 0,
            right: 0,
            textAlign: 'center',
            margin: 0,
            fontSize: 15,
            fontWeight: 400,
            color: 'rgba(0,47,58,0.35)',
            opacity: noteOp,
            zIndex: 3,
            fontFamily: inter,
          }}
        >
          Based on Doornet platform data · UK network
        </p>

        {/* Dark-teal transition overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(0,47,58,0.95)',
            opacity: fadeOp,
            zIndex: 999,
            pointerEvents: 'none',
          }}
        />
      </AbsoluteFill>
    </ZoomTransition>
  );
};
