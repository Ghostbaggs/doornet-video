import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  staticFile,
} from 'remotion';
import { B, inter, display, SPRING, ZoomTransition } from '../shared';

const DARK_TEXT = '#002F3A';
const BODY_TEXT = '#4A6572';

const steps = [
  {
    num: '01',
    title: 'Post Your Shift',
    desc: 'Specify role, venue, date and urgency. Standard cover or emergency last-minute — both handled the same way.',
  },
  {
    num: '02',
    title: 'Get Matched Instantly',
    desc: 'Doornet scans 847+ BS7858-vetted, SIA-licensed guards. You see ranked matches within minutes — not days.',
  },
  {
    num: '03',
    title: 'Shift Confirmed',
    desc: 'Guard accepts, clocks in via GPS, you track live. Payment processed automatically on completion.',
  },
];

const STEP_DELAYS = [35, 55, 75];
const STEP_WIDTH = 480;
const STEP_GAP = 40;

export const SceneHowItWorks: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Logomark — fade in frame 0–15
  const logoOp = interpolate(frame, [0, 15], [0, 0.7], { extrapolateRight: 'clamp' });

  // Headline — frame 0–22
  const titleY = spring({ frame, fps, from: 20, to: 0, config: SPRING });
  const titleOp = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: 'clamp' });

  // Underline under "works." — draws frame 25–45
  const underlineW = interpolate(frame, [25, 45], [0, 230], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Connecting lines — frame 80–120
  const lineProgress = interpolate(frame, [80, 120], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const segmentW = (STEP_WIDTH + STEP_GAP) * lineProgress;

  // Footnote — frame 125
  const noteOp = interpolate(frame, [125, 140], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Dark-teal fade out for smooth transition to dark next scene
  const fadeOp = interpolate(frame, [durationInFrames - 12, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Row start x so the row is centered at 960px
  const rowW = 3 * STEP_WIDTH + 2 * STEP_GAP;
  const rowLeft = (1920 - rowW) / 2;

  return (
    <ZoomTransition>
      <AbsoluteFill
        style={{
          background: '#FFFFFF',
          fontFamily: display,
          overflow: 'hidden',
        }}
      >
        {/* Pattern (black pattern visible on white) */}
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

        {/* Logomark top-left */}
        <img
          src={staticFile('Doornetjpg01.png')}
          style={{
            position: 'absolute',
            top: 48,
            left: 80,
            width: 48,
            height: 48,
            objectFit: 'contain',
            opacity: logoOp,
            zIndex: 3,
          }}
          alt=""
        />

        {/* Headline */}
        <div
          style={{
            position: 'absolute',
            top: 120,
            left: 0,
            right: 0,
            textAlign: 'center',
            zIndex: 3,
            opacity: titleOp,
            transform: `translateY(${titleY}px)`,
          }}
        >
          <span style={{ fontSize: 64, fontWeight: 700, color: DARK_TEXT }}>
            How it works.
          </span>
          {/* Underline under "works." */}
          <div
            style={{
              margin: '8px auto 0',
              width: underlineW,
              height: 5,
              background: B.cyan,
              borderRadius: 999,
            }}
          />
        </div>

        {/* Step blocks */}
        <div
          style={{
            position: 'absolute',
            top: 280,
            left: rowLeft,
            width: rowW,
            display: 'flex',
            gap: STEP_GAP,
            zIndex: 3,
          }}
        >
          {steps.map((step, i) => {
            const delay = STEP_DELAYS[i];
            const f = Math.max(0, frame - delay);
            const sc = spring({ frame: f, fps, from: 0.9, to: 1, config: { damping: 18, stiffness: 160, mass: 0.6 } });
            const opacity = interpolate(f, [0, 16], [0, 1], { extrapolateRight: 'clamp' });
            const circleF = Math.max(0, frame - delay);
            const circleSc = spring({ frame: circleF, fps, from: 0, to: 1, config: { damping: 10, stiffness: 200, mass: 0.5 } });

            return (
              <div
                key={step.num}
                style={{
                  width: STEP_WIDTH,
                  textAlign: 'center',
                  transform: `scale(${sc})`,
                  opacity,
                }}
              >
                {/* Number circle */}
                <div
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: 999,
                    background: B.cyan,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto',
                    transform: `scale(${circleSc})`,
                  }}
                >
                  <span
                    style={{
                      fontSize: 32,
                      fontWeight: 700,
                      color: B.white,
                      fontFamily: display,
                    }}
                  >
                    {step.num}
                  </span>
                </div>

                {/* Title */}
                <div
                  style={{
                    marginTop: 28,
                    fontSize: 32,
                    fontWeight: 700,
                    color: DARK_TEXT,
                    lineHeight: 1.2,
                    fontFamily: display,
                  }}
                >
                  {step.title}
                </div>

                {/* Description */}
                <p
                  style={{
                    margin: '14px auto 0',
                    width: 380,
                    fontSize: 19,
                    fontWeight: 400,
                    color: BODY_TEXT,
                    lineHeight: 1.65,
                    fontFamily: inter,
                  }}
                >
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Connecting lines between steps — draws left to right */}
        <div
          style={{
            position: 'absolute',
            top: 280 + 40, // vertically centred on the number circles (80px/2 = 40)
            left: rowLeft + STEP_WIDTH,
            width: 2 * (STEP_GAP + STEP_WIDTH) - STEP_WIDTH,
            height: 2,
            overflow: 'hidden',
            zIndex: 2,
          }}
        >
          <div
            style={{
              width: segmentW * 2,
              height: 2,
              background: B.cyan,
              opacity: 0.25,
            }}
          />
        </div>

        {/* Footnote */}
        <div
          style={{
            position: 'absolute',
            bottom: 56,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontSize: 22,
            fontWeight: 500,
            color: B.cyan,
            letterSpacing: '1px',
            opacity: noteOp,
            fontFamily: display,
            zIndex: 3,
          }}
        >
          No agency calls. No contracts. No compliance risk.
        </div>

        {/* Dark-teal transition overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: B.bg,
            opacity: fadeOp,
            zIndex: 999,
            pointerEvents: 'none',
          }}
        />
      </AbsoluteFill>
    </ZoomTransition>
  );
};
