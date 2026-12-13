import { mkdirSync, writeFileSync } from "node:fs";

const formula =
  "Formula: Studio e-commerce hero photo of [product] in [material/color], centered on [surface] against a seamless [background color] backdrop, [lighting: softbox key light left + weak fill right], [angle: eye-level 45-degree three-quarter], [lens: 85mm at f/8], [style: clean minimal], sharp true-color detail, soft contact shadow, subtle reflection, no text, logo, watermark, hands, props or clutter.";
const example =
  "Example: Studio e-commerce hero photo of a matte sage ceramic mug, centered on pale oak against a seamless warm-white backdrop, softbox key light left + weak fill right, eye-level 45-degree three-quarter, 85mm at f/8, clean minimal style, sharp glaze texture, true sage color, soft contact shadow, faint reflection, no text, logo, watermark, hands, props or clutter.";

const text = `${formula}\n${example}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(text);
