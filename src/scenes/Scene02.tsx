import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';
import { B, display, SPRING, PatternBg, Vignette, ZoomTransition } from '../shared';

const LINE1 = ['Running', 'a', 'secure', 'operation'];
const LINE2 = ['means', 'zero', 'room', 'for', 'error.'];

const AnimWord: React.FC<{
  word: string;
  delay: number;
  frame: number;
  fps: number;
  color?: string;
}> = ({ word, delay, frame, fps, color }) => {
  const f = Math.max(0, frame - delay);
  const y = spring({ frame: f, fps, from: 18, to: 0, config: SPRING });
  const opacity = interpolate(f, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
  return (
    <span
      style={{
        display: 'inline-block',
        transform: `translateY(${y}px)`,
        opacity,
        color: color ?? B.white,
        marginRight: 20,
      }}
    >
      {word}
    </span>
  );
};

const PainRow: React.FC<{
  text: string;
  delay: number;
  frame: number;
  fps: number;
}> = ({ text, delay, frame, fps }) => {
  const f = Math.max(0, frame - delay);
  const x = spring({ frame: f, fps, from: -50, to: 0, config: SPRING });
  const opacity = interpolate(f, [0, 14], [0, 1], { extrapolateRight: 'clamp' });
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 18,
        transform: `translateX(${x}px)`,
        opacity,
      }}
    >
      <div
        style={{
          width: 28,
          height: 28,
          borderRadius: '50%',
          background: '#E5484D',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          marginTop: 2,
        }}
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2 2l8 8M10 2l-8 8" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>
      <span style={{ fontSize: 26, fontWeight: 500, color: B.muted, lineHeight: 1.5 }}>
        {text}
      </span>
    </div>
  );
};

export const Scene02: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const HOLD = 8;

  // Cyan underline draws left to right, frame 50–75
  const lineW = interpolate(frame, [50, 75], [0, 580], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Footnote
  const noteOpacity = interpolate(frame, [140, 158], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <ZoomTransition>
      <AbsoluteFill
        style={{ background: B.bgDeep, fontFamily: display, overflow: 'hidden' }}
      >
        <PatternBg opacity={0.03} speedMultiplier={0.2} />
        <Vignette />

        {/* Headline line 1 */}
        <div
          style={{
            position: 'absolute',
            top: 200,
            left: 140,
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.06,
            display: 'flex',
            flexWrap: 'wrap',
            width: 1180,
            zIndex: 3,
          }}
        >
          {LINE1.map((w, i) => (
            <AnimWord
              key={w + i}
              word={w}
              delay={HOLD + i * 6}
              frame={frame}
              fps={fps}
            />
          ))}
        </div>

        {/* Headline line 2 */}
        <div
          style={{
            position: 'absolute',
            top: 295,
            left: 140,
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.06,
            display: 'flex',
            flexWrap: 'wrap',
            width: 1180,
            zIndex: 3,
          }}
        >
          {LINE2.map((w, i) => (
            <AnimWord
              key={w + i}
              word={w}
              delay={HOLD + (LINE1.length + i) * 6}
              frame={frame}
              fps={fps}
              color={w === 'error.' ? B.cyan : B.white}
            />
          ))}
        </div>

        {/* Cyan underline */}
        <div
          style={{
            position: 'absolute',
            top: 388,
            left: 140,
            width: lineW,
            height: 2,
            background: B.cyan,
            opacity: 0.7,
            zIndex: 3,
          }}
        />

        {/* Pain items */}
        <div
          style={{
            position: 'absolute',
            top: 440,
            left: 140,
            display: 'flex',
            flexDirection: 'column',
            gap: 30,
            zIndex: 3,
          }}
        >
          <PainRow
            text="Agencies that cannot confirm SIA licence validity before the shift starts"
            delay={55}
            frame={frame}
            fps={fps}
          />
          <PainRow
            text="No BS7858 vetting evidence — just their word for it"
            delay={77}
            frame={frame}
            fps={fps}
          />
          <PainRow
            text="Last-minute no-shows with no licensed replacement available"
            delay={99}
            frame={frame}
            fps={fps}
          />
        </div>

        {/* Footnote */}
        <p
          style={{
            position: 'absolute',
            bottom: 52,
            left: 140,
            margin: 0,
            fontSize: 16,
            fontStyle: 'italic',
            color: 'rgba(153,172,176,0.5)',
            opacity: noteOpacity,
            zIndex: 3,
          }}
        >
          The Security Industry Authority (SIA) requires all door supervisors, security officers and CCTV operators to hold a valid licence before working any assignment.
        </p>
      </AbsoluteFill>
    </ZoomTransition>
  );
};
