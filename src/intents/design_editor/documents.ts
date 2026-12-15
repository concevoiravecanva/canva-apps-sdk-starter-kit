import type { ElementAtPoint } from "@canva/design";
import type { IntlShape } from "react-intl";
import { colors, info, parts, sections, ui, type Challenge } from "./catalog";
import { geometry } from "./materials";

export const documents = ["card", "guide", "print", "rules"] as const;
export type Sheet = (typeof documents)[number];
const ink = "#263F56";
export function renderPage(kind: Sheet, c: Challenge, intl: IntlShape) {
  const f = intl.formatMessage;
  const elements: ElementAtPoint[] = [];
  const accent = colors[c.theme];
  function text(top: number, value: string, fontSize = 17, bold = false) {
    elements.push({
      type: "text",
      children: [value],
      top,
      left: 67,
      width: 660,
      fontSize,
      fontWeight: bold ? "bold" : "normal",
      color: ink,
    });
  }
  function shape(
    left: number,
    top: number,
    width: number,
    height: number,
    color: string,
    d = "M0 0 L100 0 L100 100 L0 100 Z",
    solid = true,
  ) {
    elements.push({
      type: "shape",
      left,
      top,
      width,
      height,
      viewBox: { top: 0, left: 0, width: 100, height: 100 },
      paths: [
        {
          d,
          fill: { color: solid ? color : "#FFFFFF" },
          stroke: solid
            ? undefined
            : { weight: 1.5, color, strokeAlign: "inset" },
        },
      ],
    });
  }
  text(
    48,
    f(ui.meta, { brand: f(ui.brand), id: c.id, theme: f(ui[c.theme]) }),
    14,
    true,
  );
  shape(67, 85, 660, 4, accent);
  function childCard() {
    text(120, f(c.title), 30, true);
    text(245, f(ui.details, info(intl, c)), 15);
    for (let i = 0; i < 5; i++)
      shape(
        170 + i * 96,
        350,
        68,
        68,
        accent,
        i % 2 ? "M50 0 L100 50 L50 100 L0 50 Z" : undefined,
        i === 2,
      );
    text(490, f(ui.start), 16, true);
    text(533, f(c.story), 19);
    text(720, f(ui.task), 16, true);
    text(765, f(c.task), 20, true);
    shape(67, 1000, 660, 2, accent);
    text(1024, f(ui.footer), 16, true);
  }
  function adultGuide() {
    text(110, f(c.title), 24, true);
    let y = 225;
    for (const [heading, ...body] of sections(c)) {
      if (!heading) continue;
      text(y, f(heading), 15, true);
      y += 38;
      for (const line of body) {
        const value = f(line);
        text(y, value, 15);
        y += Math.ceil(value.length / 53) * 28 + 9;
      }
      y += 14;
    }
  }
  function printable() {
    let y = 120;
    for (const key of c.materials) {
      const { pieces, height } = geometry(key);
      text(y, f(parts[key]), 14, true);
      y += 42;
      for (const p of pieces)
        shape(67 + p.x, y + p.y, p.w, p.h, ink, p.d, p.solid);
      y += height + 32;
    }
  }
  function rulesSheet() {
    text(115, f(ui.rules), 26, true);
    const labels = [
      ui.name,
      ui.goal,
      ui.people,
      ui.actions,
      ui.limits,
      ui.result,
      ui.next,
    ];
    let y = 200;
    labels.forEach((label, i) => {
      text(y, f(label), 15, true);
      const rows = i < 3 ? 1 : i === 4 ? 4 : 2;
      for (let j = 0; j < rows; j++)
        shape(67, y + 65 + 40 * j, 660, 1, "#9DAEB9");
      y += 55 + 40 * rows;
    });
  }
  const renderers = {
    card: childCard,
    guide: adultGuide,
    print: printable,
    rules: rulesSheet,
  };
  renderers[kind]();
  return {
    title: f(ui[kind]),
    dimensions: { width: 794, height: 1123 },
    background: { color: "#FFFFFF" },
    elements,
  };
}
