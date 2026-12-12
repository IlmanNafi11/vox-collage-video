import { staticFile } from "remotion";

export const FPS = 30;
export const WIDTH = 720;
export const HEIGHT = 1280;

export const FONT_CSS = `
@font-face { font-family: 'VoxAnton'; src: url('${staticFile("fonts/Anton-400.woff2")}') format('woff2'); font-weight: 400; }
@font-face { font-family: 'VoxArchivo'; src: url('${staticFile("fonts/Archivo-500.woff2")}') format('woff2'); font-weight: 500; }
@font-face { font-family: 'VoxArchivo'; src: url('${staticFile("fonts/Archivo-600.woff2")}') format('woff2'); font-weight: 600; }
@font-face { font-family: 'VoxPlayfair'; src: url('${staticFile("fonts/PlayfairDisplay-500-italic.woff2")}') format('woff2'); font-style: italic; font-weight: 500; }
`;

export const FONTS = {
  display: "VoxAnton, sans-serif",
  grotesque: "VoxArchivo, sans-serif",
  serifItalic: "VoxPlayfair, serif",
};
