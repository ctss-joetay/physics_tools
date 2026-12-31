import type { Question } from "./types";

type Unit = { tex: string; si: number };

const text = (t: string, si: number): Unit => ({ tex: `\\text{${t}}`, si });
const power = (t: string, n: number, si: number): Unit => ({
  tex: `\\text{${t}}^${n}`,
  si,
});
const micro = (t: string): Unit => ({ tex: `\\mu\\text{${t}}`, si: 1e-6 });

/** Every unit the conversion quizzes use, with its size in base units. */
export const UNITS = {
  nm: text("nm", 1e-9),
  µm: micro("m"),
  cm: text("cm", 1e-2),
  dm: text("dm", 1e-1),
  m: text("m", 1),
  km: text("km", 1e3),
  mg: text("mg", 1e-3),
  g: text("g", 1),
  kg: text("kg", 1e3),
  ns: text("ns", 1e-9),
  µs: micro("s"),
  s: text("s", 1),
  µA: micro("A"),
  mA: text("mA", 1e-3),
  A: text("A", 1),
  N: text("N", 1),
  kN: text("kN", 1e3),
  Ω: { tex: "\\Omega", si: 1 },
  MΩ: { tex: "\\text{M}\\Omega", si: 1e6 },
  Hz: text("Hz", 1),
  GHz: text("GHz", 1e9),
  J: text("J", 1),
  kJ: text("kJ", 1e3),
  MJ: text("MJ", 1e6),
  TJ: text("TJ", 1e12),
  kWh: text("kWh", 3.6e6),
  W: text("W", 1),
  MW: text("MW", 1e6),
  GW: text("GW", 1e9),
  TW: text("TW", 1e12),
  "mm²": power("mm", 2, 1e-6),
  "cm²": power("cm", 2, 1e-4),
  "m²": power("m", 2, 1),
  "km²": power("km", 2, 1e6),
  "mm³": power("mm", 3, 1e-9),
  "cm³": power("cm", 3, 1e-6),
  "dm³": power("dm", 3, 1e-3),
  "m³": power("m", 3, 1),
  "m/s": text("m/s", 1),
  "km/h": text("km/h", 1 / 3.6),
  "km/min": text("km/min", 1000 / 60),
  "g/cm³": power("g/cm", 3, 1e3),
  "kg/m³": power("kg/m", 3, 1),
  "N/cm²": power("N/cm", 2, 1e4),
  Pa: text("Pa", 1),
} satisfies Record<string, Unit>;

export type UnitName = keyof typeof UNITS;

/** "20000" → 20\,000 and "2.5e-4" → 2.5 \times 10^{-4}. */
export function numberTex(n: string): string {
  const [digits, exponent] = n.split("e");
  const [whole, decimals = ""] = digits.split(".");
  const left =
    whole.length > 4 ? whole.replace(/\B(?=(\d{3})+$)/g, "\\,") : whole;
  const right =
    decimals.length > 4 ? decimals.replace(/(\d{3})(?=\d)/g, "$1\\,") : decimals;
  const mantissa = right ? `${left}.${right}` : left;
  return exponent ? `${mantissa} \\times 10^{${exponent}}` : mantissa;
}

export const quantityTex = (n: string, unit: UnitName) =>
  `${numberTex(n)}\\ ${UNITS[unit].tex}`;

export type Conversion = {
  from: [value: string, unit: UnitName];
  to: UnitName;
  answer: string;
  /** Wrong value, then the misconception that leads to it. */
  wrong: [[string, string], [string, string], [string, string]];
  approach: string;
};

export function conversionQuestion(c: Conversion): Question {
  const option = (n: string) => `$${quantityTex(n, c.to)}$`;
  const [a, b, d] = c.wrong.map(([n, why]) => ({ label: option(n), why }));
  return {
    id: `${c.from[0]} ${c.from[1]} to ${c.to}`,
    prompt: `$${quantityTex(...c.from)} =\\ ?$`,
    answer: option(c.answer),
    wrong: [a, b, d],
    approach: c.approach,
  };
}
