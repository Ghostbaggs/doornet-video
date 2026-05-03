import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { loadFont } from "@remotion/google-fonts/PlayfairDisplay";

const { fontFamily } = loadFont();

export const MyFirstClip: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const fadeInFrames = fps * 1;
  const fadeOutStart = durationInFrames - fps * 1;
  const subtitleDelay = Math.round(fps * 0.8);

  const mainOpacity = interpolate(
    frame,
    [0, fadeInFrames, fadeOutStart, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const scale = spring({
    frame,
    fps,
    from: 0.9,
    to: 1,
    config: { damping: 10, stiffness: 180, mass: 0.5 },
  });

  const subtitleOpacity = interpolate(
    frame,
    [subtitleDelay, subtitleDelay + fadeInFrames, fadeOutStart, durationInFrames],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "black",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: 28,
      }}
    >
      <span
        style={{
          fontFamily,
          color: "#FFD700",
          fontSize: 140,
          fontWeight: "bold",
          opacity: mainOpacity,
          transform: `scale(${scale})`,
          display: "block",
          textShadow:
            "0 0 30px rgba(255, 215, 0, 0.7), 0 0 70px rgba(255, 215, 0, 0.35), 0 0 120px rgba(255, 215, 0, 0.15)",
        }}
      >
        Hello Michael
      </span>

      <span
        style={{
          fontFamily,
          color: "#FFD700",
          fontSize: 44,
          fontWeight: 400,
          letterSpacing: "0.2em",
          opacity: subtitleOpacity,
          display: "block",
          textShadow: "0 0 20px rgba(255, 215, 0, 0.5)",
        }}
      >
        Welcome to Doornet
      </span>
    </AbsoluteFill>
  );
};
