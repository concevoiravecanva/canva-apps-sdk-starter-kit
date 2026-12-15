import type { Material } from "./catalog";

// Closed, single-contour paths work in both Canva shapes and SVG previews.
export type Piece = {
  x: number;
  y: number;
  w: number;
  h: number;
  d: string;
  solid: boolean;
};
export function geometry(kind: Material) {
  const pieces: Piece[] = [];
  function draw(
    x: number,
    y: number,
    w: number,
    h: number,
    d = "M0 0 L100 0 L100 100 L0 100 Z",
    solid = false,
  ) {
    pieces.push({ x, y, w, h, d, solid });
  }
  const circle = "M50 0 C117 0 117 100 50 100 C-17 100 -17 0 50 0 Z";
  const diamond = "M50 0 L100 50 L50 100 L0 50 Z";
  const triangle = "M50 0 L100 100 L0 100 Z";
  const house = "M0 42 L50 0 L100 42 L100 100 L0 100 Z";
  function cells(
    cols: number,
    rows: number,
    w: number,
    h: number,
    gap: number,
    paint: (x: number, y: number, i: number) => void,
  ) {
    const start = (660 - cols * w - (cols - 1) * gap) / 2;
    for (let i = 0; i < cols * rows; i++)
      paint(
        start + (i % cols) * (w + gap),
        Math.floor(i / cols) * (h + gap),
        i,
      );
  }
  switch (kind) {
    case "grid":
      cells(6, 6, 66, 66, 0, (x, y) => draw(x, y, 66, 66));
      break;
    case "score":
      cells(5, 5, 125, 35, 0, (x, y) => draw(x, y, 125, 35));
      break;
    case "dice":
      for (const x of [30, 360])
        for (const [a, b] of [
          [1, 0],
          [0, 1],
          [1, 1],
          [2, 1],
          [3, 1],
          [1, 2],
        ] as const)
          draw(x + a * 65, b * 65, 65, 65);
      break;
    case "maps":
      cells(3, 1, 55, 55, 160, (x, y, i) => {
        const left = x - 55;
        for (let n = 0; n < 9; n++)
          draw(left + (n % 3) * 55, y + Math.floor(n / 3) * 55, 55, 55);
        if (i === 0) {
          draw(left + 14, 124, 27, 27, circle);
          draw(left + 41, 134, 42, 7, undefined, true);
          draw(left + 79, 82, 7, 58, undefined, true);
        }
        if (i === 1) {
          draw(left + 79, 25, 7, 61, undefined, true);
          draw(left + 80, 24, 59, 7, undefined, true);
        }
        if (i === 2) {
          draw(left + 134, 24, 7, 94, undefined, true);
          draw(left + 118, 118, 39, 39, diamond);
        }
      });
      break;
    case "lake":
      draw(
        55,
        0,
        550,
        212,
        "M0 49 C0 5 30 0 43 14 C65 35 97 0 100 40 C100 100 67 83 44 95 C18 100 0 90 0 49 Z",
      );
      break;
    case "ability":
    case "village":
    case "player":
    case "promise":
    case "role":
    case "rule":
    case "blank":
      cells(3, 2, 200, 94, 12, (x, y) => {
        draw(x, y, 200, 94);
        if (kind !== "blank" && kind !== "rule")
          draw(
            x + 12,
            y + 12,
            21,
            21,
            kind === "village" ? house : kind === "promise" ? diamond : circle,
          );
      });
      break;
    case "characters":
      draw(
        170,
        0,
        122,
        155,
        "M30 0 L70 0 L70 25 L100 32 L100 65 L79 65 L79 100 L56 100 L50 75 L44 100 L21 100 L21 65 L0 65 L0 32 L30 25 Z",
      );
      draw(
        400,
        60,
        78,
        78,
        "M14 40 C-20 1 36 0 40 27 L60 27 C64 0 120 1 86 40 L50 100 Z",
      );
      break;
    default: {
      const large =
        kind === "buildings" || kind === "roads" || kind === "symbols";
      cells(
        large ? 6 : 9,
        2,
        large ? 86 : 60,
        large ? 86 : 60,
        10,
        (x, y, i) => {
          const size = large ? 86 : 60;
          draw(x, y, size, size, large ? undefined : circle);
          if (kind === "tokens")
            draw(
              x + 19,
              y + 19,
              22,
              22,
              [circle, diamond, triangle][i % 3],
              true,
            );
          else if (kind === "roads") draw(x + 32, y, 22, 86, undefined, true);
          else
            draw(
              x + size * 0.2,
              y + size * 0.2,
              size * 0.6,
              size * 0.6,
              kind === "fish"
                ? "M0 15 L26 40 C48 4 80 14 100 50 C80 86 48 96 26 60 L0 85 Z"
                : kind === "arrows"
                  ? "M0 36 L54 36 L54 0 L100 50 L54 100 L54 64 L0 64 Z"
                  : kind === "buildings"
                    ? house
                    : kind === "explorers"
                      ? "M50 0 L100 100 L50 72 L0 100 Z"
                      : [diamond, circle, triangle][i % 3],
              kind === "symbols" && i % 2 === 0,
            );
        },
      );
    }
  }
  return { pieces, height: Math.max(...pieces.map((p) => p.y + p.h)) };
}
