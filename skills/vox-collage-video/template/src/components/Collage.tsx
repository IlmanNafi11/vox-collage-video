import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FONTS } from "../theme";

/* ---------- deterministic pseudo-random from a seed ---------- */
const rand = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/* ---------- PaperBackground ---------- */
export const PaperBackground: React.FC<{
  color: string;
  halftoneColor?: string;
}> = ({ color, halftoneColor = "rgba(0,0,0,0.16)" }) => (
  <AbsoluteFill style={{ backgroundColor: color }}>
    <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <pattern id="ht" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r="3.2" fill={halftoneColor} />
        </pattern>
        <radialGradient id="vig" cx="50%" cy="42%" r="75%">
          <stop offset="55%" stopColor="rgba(0,0,0,0)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.22)" />
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#ht)" opacity="0.35" />
      <rect width="100%" height="100%" fill="url(#vig)" />
    </svg>
  </AbsoluteFill>
);

/* ---------- CameraRig ---------- */
export type CameraMove = "static" | "push_in" | "pull_out" | "pan" | "tilt";

export const CameraRig: React.FC<{
  move: CameraMove;
  durationInFrames: number;
  children: React.ReactNode;
}> = ({ move, durationInFrames, children }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (x) => x * x * (3 - 2 * x),
  });
  let scale = 1.06;
  let x = 0;
  let y = 0;
  if (move === "push_in") scale = 1.04 + t * 0.1;
  if (move === "pull_out") scale = 1.16 - t * 0.1;
  if (move === "pan") x = -26 + t * 52;
  if (move === "tilt") y = 30 - t * 60;
  return (
    <AbsoluteFill
      style={{ transform: `translate(${x}px, ${y}px) scale(${scale})` }}
    >
      {children}
    </AbsoluteFill>
  );
};

/* ---------- CutoutLayer ---------- */
export type Entrance = "fly_in" | "slap" | "drop" | "pop" | "slide" | "fade";

export const CutoutLayer: React.FC<{
  src: string;
  x: number;
  y: number;
  w: number;
  rotate?: number;
  entrance?: Entrance;
  delay?: number;
  from?: "left" | "right" | "top" | "bottom";
  swaySeed?: number;
  depth?: number;
}> = ({
  src,
  x,
  y,
  w,
  rotate = 0,
  entrance = "pop",
  delay = 0,
  from = "bottom",
  swaySeed = 1,
  depth = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const local = frame - delay;
  const settle = spring({
    frame: Math.max(0, local),
    fps,
    config: { damping: 17, stiffness: 210, mass: 0.9 },
  });
  const fadeIn = interpolate(local, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  let dx = 0;
  let dy = 0;
  let scale = 1;
  let spin = 0;
  let opacity = fadeIn;
  const travel = 620;
  if (entrance === "fly_in" || entrance === "slide") {
    const k = 1 - settle;
    if (from === "left") dx = -travel * k;
    if (from === "right") dx = travel * k;
    if (from === "top") dy = -travel * k;
    if (from === "bottom") dy = travel * k;
    if (entrance === "fly_in") spin = (from === "left" ? -14 : 14) * k;
  } else if (entrance === "slap") {
    scale = 1.9 - 0.9 * settle;
  } else if (entrance === "drop") {
    const bounce = spring({
      frame: Math.max(0, local),
      fps,
      config: { damping: 11, stiffness: 160, mass: 1 },
    });
    dy = -560 * (1 - bounce);
  } else if (entrance === "pop") {
    scale = 0.6 + 0.4 * settle;
  } else if (entrance === "fade") {
    opacity = interpolate(local, [0, 22], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  // resting paper wobble, independent phase per layer
  const phase = swaySeed * 1.7;
  const swayR = Math.sin(frame / 34 + phase) * 1.1;
  const swayY = Math.sin(frame / 27 + phase * 2) * 4;
  const parallaxX = depth * Math.sin(frame / 90 + phase) * 10;

  return (
    <Img
      src={staticFile(src)}
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        opacity,
        transform: `translate(${dx + parallaxX}px, ${dy + swayY}px) rotate(${rotate + spin + swayR}deg) scale(${scale})`,
        filter: "drop-shadow(10px 14px 6px rgba(0,0,0,0.35))",
      }}
    />
  );
};

/* ---------- torn-paper banner ---------- */
const tornClip = (seed: number) => {
  const pts: string[] = [];
  const n = 14;
  for (let i = 0; i <= n; i++)
    pts.push(`${(i / n) * 100}% ${2 + rand(seed + i) * 7}%`);
  for (let i = n; i >= 0; i--)
    pts.push(`${(i / n) * 100}% ${91 + rand(seed + 40 + i) * 7}%`);
  return `polygon(${pts.join(",")})`;
};

export const HeadlineBanner: React.FC<{
  text: string;
  sub?: string;
  x?: number;
  y: number;
  w?: number;
  rotate?: number;
  delay?: number;
  bg?: string;
  fg?: string;
  seed?: number;
}> = ({
  text,
  sub,
  x = 36,
  y,
  w = 648,
  rotate = -2,
  delay = 10,
  bg = "#f4ead2",
  fg = "#1d1a16",
  seed = 7,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const settle = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 16, stiffness: 230, mass: 0.9 },
  });
  const scale = 1.8 - 0.8 * settle;
  const opacity = interpolate(frame - delay, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fontSize = Math.min(96, (w * 1.72) / Math.max(6, text.length));
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        opacity,
        transform: `rotate(${rotate}deg) scale(${scale})`,
        filter: "drop-shadow(8px 12px 5px rgba(0,0,0,0.35))",
      }}
    >
      <div
        style={{
          backgroundColor: bg,
          clipPath: tornClip(seed),
          padding: "30px 34px 34px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.display,
            fontSize,
            lineHeight: 1.02,
            letterSpacing: 1,
            color: fg,
            textTransform: "uppercase",
          }}
        >
          {text}
        </div>
        {sub ? (
          <div
            style={{
              fontFamily: FONTS.serifItalic,
              fontSize: 34,
              color: fg,
              opacity: 0.85,
              marginTop: 6,
            }}
          >
            {sub}
          </div>
        ) : null}
      </div>
    </div>
  );
};

/* ---------- TapeStrip ---------- */
export const TapeStrip: React.FC<{
  x: number;
  y: number;
  w?: number;
  rotate?: number;
  delay?: number;
}> = ({ x, y, w = 150, rotate = -24, delay = 0 }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame - delay, [0, 10], [0, 0.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const flutter = Math.sin(frame / 22 + x) * 1.4;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: 42,
        backgroundColor: "#e9d9a8",
        opacity,
        transform: `rotate(${rotate + flutter}deg)`,
        clipPath:
          "polygon(2% 12%, 98% 0%, 100% 84%, 96% 100%, 3% 92%, 0% 30%)",
        boxShadow: "2px 3px 4px rgba(0,0,0,0.18)",
      }}
    />
  );
};

/* ---------- HalftoneField ---------- */
export const HalftoneField: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  color?: string;
  delay?: number;
}> = ({ x, y, w, h, color = "rgba(0,0,0,0.4)", delay = 0 }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame - delay, [0, 18], [0, 0.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = 1 + Math.sin(frame / 30) * 0.05;
  return (
    <svg
      width={w}
      height={h}
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity,
        transform: `scale(${pulse})`,
      }}
    >
      <defs>
        <pattern id="htf" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="7" r="5" fill={color} />
        </pattern>
      </defs>
      <rect width={w} height={h} fill="url(#htf)" />
    </svg>
  );
};

/* ---------- Starburst (opt-in: reveal/payoff beats only) ---------- */
export const Starburst: React.FC<{
  x: number;
  y: number;
  r: number;
  color?: string;
  delay?: number;
}> = ({ x, y, r, color = "#f2b705", delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const settle = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 15, stiffness: 190 },
  });
  const rays = 18;
  const pts: string[] = [];
  for (let i = 0; i < rays * 2; i++) {
    const ang = (i / (rays * 2)) * Math.PI * 2;
    const rad = i % 2 === 0 ? r : r * 0.72;
    pts.push(`${r + Math.cos(ang) * rad},${r + Math.sin(ang) * rad}`);
  }
  return (
    <svg
      width={r * 2}
      height={r * 2}
      style={{
        position: "absolute",
        left: x - r,
        top: y - r,
        transform: `rotate(${frame * 0.12}deg) scale(${settle})`,
        opacity: 0.92,
      }}
    >
      <polygon points={pts.join(" ")} fill={color} />
    </svg>
  );
};

/* ---------- Confetti (opt-in) ---------- */
export const Confetti: React.FC<{
  seed?: number;
  count?: number;
  colors?: string[];
}> = ({
  seed = 3,
  count = 42,
  colors = ["#c0392b", "#f2b705", "#1d6f6a", "#f4ead2", "#2e4a8f"],
}) => {
  const frame = useCurrentFrame();
  const pieces = Array.from({ length: count }, (_, i) => {
    const sx = rand(seed + i * 3) * 720;
    const speed = 1.1 + rand(seed + i * 5) * 1.8;
    const y = ((rand(seed + i * 7) * 1400 + frame * speed) % 1400) - 60;
    const rot = frame * (1 + rand(seed + i) * 3) + i * 40;
    const w = 9 + rand(seed + i * 11) * 12;
    return (
      <div
        key={i}
        style={{
          position: "absolute",
          left: sx + Math.sin(frame / 18 + i) * 16,
          top: y,
          width: w,
          height: w * 0.45,
          backgroundColor: colors[i % colors.length],
          transform: `rotate(${rot}deg)`,
          opacity: 0.9,
        }}
      />
    );
  });
  return <AbsoluteFill style={{ overflow: "hidden" }}>{pieces}</AbsoluteFill>;
};

/* ---------- CaptionBar ---------- */
export const CaptionBar: React.FC<{ text: string; paper?: boolean }> = ({
  text,
  paper = true,
}) => (
  <div
    style={{
      position: "absolute",
      left: 40,
      right: 40,
      bottom: 54,
      textAlign: "center",
    }}
  >
    <span
      style={{
        display: "inline-block",
        fontFamily: FONTS.grotesque,
        fontWeight: 600,
        fontSize: 37,
        lineHeight: 1.28,
        color: paper ? "#1d1a16" : "#ffffff",
        backgroundColor: paper ? "rgba(244,234,210,0.94)" : "transparent",
        textShadow: paper ? "none" : "0 2px 10px rgba(0,0,0,0.75)",
        padding: paper ? "12px 22px" : 0,
        clipPath: paper ? tornClip(21) : undefined,
        boxShadow: paper ? "6px 8px 5px rgba(0,0,0,0.3)" : undefined,
      }}
    >
      {text}
    </span>
  </div>
);

/* ---------- ImpactShake: decaying shake on slap landings ---------- */
export const ImpactShake: React.FC<{
  hits: number[];
  amplitude?: number;
  children: React.ReactNode;
}> = ({ hits, amplitude = 14, children }) => {
  const frame = useCurrentFrame();
  let sx = 0;
  let sy = 0;
  for (const hit of hits) {
    const d = frame - hit;
    if (d >= 0 && d < 26) {
      const amp = amplitude * Math.exp(-0.32 * d);
      sx += amp * Math.sin(d * 2.1);
      sy += amp * Math.cos(d * 1.9);
    }
  }
  return (
    <AbsoluteFill style={{ transform: `translate(${sx}px, ${sy}px)` }}>
      {children}
    </AbsoluteFill>
  );
};

/* ---------- LabelTag: paper tag with leader line for mechanism beats ---------- */
export const LabelTag: React.FC<{
  text: string;
  x: number;
  y: number;
  pointX: number;
  pointY: number;
  delay?: number;
  rotate?: number;
}> = ({ text, x, y, pointX, pointY, delay = 0, rotate = -2 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const settle = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 16, stiffness: 230 },
  });
  const opacity = interpolate(frame - delay, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <>
      <svg
        width="720"
        height="1280"
        style={{ position: "absolute", inset: 0, opacity }}
      >
        <line
          x1={x + 70}
          y1={y + 26}
          x2={pointX}
          y2={pointY}
          stroke="#1d1a16"
          strokeWidth="4"
          strokeDasharray="2 9"
          strokeLinecap="round"
        />
        <circle cx={pointX} cy={pointY} r="9" fill="#c0392b" stroke="#f4ead2" strokeWidth="3" />
      </svg>
      <div
        style={{
          position: "absolute",
          left: x,
          top: y,
          opacity,
          transform: `rotate(${rotate}deg) scale(${1.6 - 0.6 * settle})`,
          backgroundColor: "#f4ead2",
          color: "#1d1a16",
          fontFamily: FONTS.grotesque,
          fontWeight: 600,
          fontSize: 32,
          padding: "10px 20px",
          clipPath: tornClip(x + y),
          filter: "drop-shadow(5px 7px 4px rgba(0,0,0,0.3))",
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </div>
    </>
  );
};

/* ---------- StatNumber: huge figure, optional count-up ---------- */
export const StatNumber: React.FC<{
  value: number;
  format?: (n: number) => string;
  label: string;
  x?: number;
  y: number;
  delay?: number;
  countUp?: boolean;
  color?: string;
}> = ({
  value,
  format = (n) => Math.round(n).toLocaleString("id-ID"),
  label,
  x = 36,
  y,
  delay = 10,
  countUp = false,
  color = "#f4ead2",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const settle = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 15, stiffness: 210 },
  });
  const shown = countUp
    ? value *
      interpolate(frame - delay, [0, 42], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: (t) => 1 - Math.pow(1 - t, 3),
      })
    : value;
  const opacity = interpolate(frame - delay, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: 648,
        textAlign: "center",
        opacity,
        transform: `scale(${1.7 - 0.7 * settle})`,
      }}
    >
      <div
        style={{
          fontFamily: FONTS.display,
          fontSize: 168,
          lineHeight: 1,
          color,
          textShadow: "7px 9px 0 rgba(0,0,0,0.35)",
        }}
      >
        {format(shown)}
      </div>
      <div
        style={{
          fontFamily: FONTS.grotesque,
          fontWeight: 600,
          fontSize: 36,
          letterSpacing: 3,
          textTransform: "uppercase",
          color,
          marginTop: 10,
        }}
      >
        {label}
      </div>
    </div>
  );
};

/* ---------- ScrapbookCard: tilted photo card with tape, for anchored photos ---------- */
export const ScrapbookCard: React.FC<{
  src: string;
  x: number;
  y: number;
  w: number;
  rotate?: number;
  delay?: number;
}> = ({ src, x, y, w, rotate = -3, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const settle = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 16, stiffness: 200 },
  });
  const opacity = interpolate(frame - delay, [0, 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sway = Math.sin(frame / 36 + x) * 0.8;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        opacity,
        transform: `translateY(${(1 - settle) * 480}px) rotate(${rotate + sway}deg)`,
        backgroundColor: "#f7f1de",
        padding: "18px 18px 54px",
        boxShadow: "12px 16px 10px rgba(0,0,0,0.38)",
      }}
    >
      <Img src={staticFile(src)} style={{ width: "100%", display: "block" }} />
    </div>
  );
};
