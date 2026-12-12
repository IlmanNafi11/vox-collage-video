import React from "react";
import { Composition } from "remotion";
import { KopiVideo, TOTAL_FRAMES } from "./examples/kopi/KopiVideo";
import { FPS, HEIGHT, WIDTH } from "./theme";

export const Root: React.FC = () => (
  <Composition
    id="VoxCollageExample"
    component={KopiVideo}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);
