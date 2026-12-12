import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import {
  CameraRig,
  CaptionBar,
  Confetti,
  CutoutLayer,
  HalftoneField,
  HeadlineBanner,
  PaperBackground,
  Starburst,
  TapeStrip,
} from "../../components/Collage";
import { FONT_CSS } from "../../theme";

/*
 * Worked example: "Kenapa kopi makin mahal?" (Why does coffee keep getting
 * more expensive?) 9:16, 6 beats x 5s = 30s, newsprint-editorial theme.
 * Elements are generated cut-outs in public/elements/ (see script.md).
 * Captions carry the story muted; narration audio drops in per beat.
 */

export const BEAT_FRAMES = 150;
export const TOTAL_FRAMES = BEAT_FRAMES * 6;

const Beat: React.FC<{
  bg: string;
  camera: "static" | "push_in" | "pull_out" | "pan" | "tilt";
  caption: string;
  children: React.ReactNode;
}> = ({ bg, camera, caption, children }) => (
  <AbsoluteFill>
    <PaperBackground color={bg} />
    <CameraRig move={camera} durationInFrames={BEAT_FRAMES}>
      {children}
    </CameraRig>
    <CaptionBar text={caption} />
  </AbsoluteFill>
);

/* code-drawn price coin */
const Coin: React.FC<{ x: number; y: number; r: number; delay: number }> = ({
  x,
  y,
  r,
  delay,
}) => (
  <CutoutLayer
    src="elements/coin.svg"
    x={x}
    y={y}
    w={r * 2}
    entrance="drop"
    delay={delay}
    swaySeed={9}
  />
);

export const KopiVideo: React.FC = () => (
  <AbsoluteFill>
    <style>{FONT_CSS}</style>

    {/* Beat 1 - hook */}
    <Sequence from={0} durationInFrames={BEAT_FRAMES}>
      <Beat
        bg="#e8dcc3"
        camera="push_in"
        caption="Kopi pagi kamu makin mahal. Ini sebabnya."
      >
        <HalftoneField x={430} y={90} w={260} h={260} color="rgba(160,40,30,0.55)" />
        <CutoutLayer src="elements/cup.png" x={90} y={330} w={540} entrance="fly_in" from="left" delay={4} swaySeed={1} />
        <Coin x={470} y={300} r={78} delay={26} />
        <TapeStrip x={120} y={330} rotate={-28} delay={30} />
        <HeadlineBanner text="KOPI MAKIN MAHAL" sub="dan bukan salah kafe langgananmu" y={96} delay={14} seed={11} />
      </Beat>
    </Sequence>

    {/* Beat 2 - history */}
    <Sequence from={BEAT_FRAMES} durationInFrames={BEAT_FRAMES}>
      <Beat
        bg="#2e4a8f"
        camera="pan"
        caption="Dulu kopi barang mewah, diangkut kapal berbulan-bulan."
      >
        <CutoutLayer src="elements/ship.png" x={60} y={360} w={600} entrance="fly_in" from="right" delay={4} swaySeed={2} depth={1} />
        <CutoutLayer src="elements/sack.png" x={400} y={760} w={280} entrance="drop" delay={30} swaySeed={3} />
        <HeadlineBanner text="DULU BARANG MEWAH" y={110} delay={16} bg="#f4ead2" seed={12} />
      </Beat>
    </Sequence>

    {/* Beat 3 - farmer */}
    <Sequence from={BEAT_FRAMES * 2} durationInFrames={BEAT_FRAMES}>
      <Beat
        bg="#1d6f6a"
        camera="tilt"
        caption="Sekarang pun, petani hanya menerima sebagian kecil harganya."
      >
        <HalftoneField x={30} y={760} w={240} h={240} color="rgba(244,234,210,0.5)" />
        <CutoutLayer src="elements/farmer.png" x={200} y={270} w={320} entrance="fly_in" from="bottom" delay={4} swaySeed={4} />
        <TapeStrip x={470} y={350} rotate={22} delay={34} />
        <HeadlineBanner text="PETANI DI UJUNG" sub="rantai yang sangat panjang" y={100} delay={16} seed={13} />
      </Beat>
    </Sequence>

    {/* Beat 4 - weather shock */}
    <Sequence from={BEAT_FRAMES * 3} durationInFrames={BEAT_FRAMES}>
      <Beat
        bg="#3a3f4a"
        camera="push_in"
        caption="Cuaca ekstrem di negara produsen memangkas panen dunia."
      >
        <CutoutLayer src="elements/farmer.png" x={70} y={470} w={260} entrance="slide" from="left" delay={4} swaySeed={5} />
        <CutoutLayer src="elements/sack.png" x={390} y={720} w={270} rotate={8} entrance="drop" delay={22} swaySeed={6} />
        <HeadlineBanner text="PANEN MENYUSUT" sub="permintaan tetap naik" y={120} delay={14} bg="#f2b705" seed={14} />
      </Beat>
    </Sequence>

    {/* Beat 5 - price climbs */}
    <Sequence from={BEAT_FRAMES * 4} durationInFrames={BEAT_FRAMES}>
      <Beat
        bg="#a0281e"
        camera="pull_out"
        caption="Pasokan turun, permintaan naik. Harga pun melambung."
      >
        <Starburst x={360} y={640} r={300} color="#f2b705" delay={6} />
        <CutoutLayer src="elements/cup.png" x={170} y={430} w={380} entrance="pop" delay={10} swaySeed={7} />
        <Coin x={90} y={820} r={62} delay={30} />
        <Coin x={500} y={850} r={52} delay={40} />
        <HeadlineBanner text="HARGA MELAMBUNG" y={110} delay={16} seed={15} />
      </Beat>
    </Sequence>

    {/* Beat 6 - payoff, static camera */}
    <Sequence from={BEAT_FRAMES * 5} durationInFrames={BEAT_FRAMES}>
      <Beat
        bg="#e8dcc3"
        camera="static"
        caption="Setiap cangkir menyimpan perjalanan yang panjang."
      >
        <Confetti seed={5} count={36} />
        <CutoutLayer src="elements/sack.png" x={30} y={700} w={330} entrance="slide" from="left" delay={6} swaySeed={8} />
        <CutoutLayer src="elements/cup.png" x={280} y={330} w={430} entrance="fly_in" from="right" delay={14} swaySeed={1} />
        <TapeStrip x={330} y={400} rotate={-20} delay={40} />
        <HeadlineBanner text="SETIAP CANGKIR, CERITA" y={110} delay={20} seed={16} />
      </Beat>
    </Sequence>
  </AbsoluteFill>
);
