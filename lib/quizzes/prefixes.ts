import type { Question, Quiz } from "./types";

const r = String.raw;

/** Each arrow shows its power of ten, because centi and deci are not 3 apart. */
const LADDER = r`$$\footnotesize \text{n}\mkern1mu{\overset{3}{\to}}\mkern1mu \mu\mkern1mu{\overset{3}{\to}}\mkern1mu \text{m}\mkern1mu{\overset{1}{\to}}\mkern1mu \text{c}\mkern1mu{\overset{1}{\to}}\mkern1mu \text{d}\mkern1mu{\overset{1}{\to}}\mkern1mu \textbf{base}\mkern1mu{\overset{3}{\to}}\mkern1mu \text{k}\mkern1mu{\overset{3}{\to}}\mkern1mu \text{M}\mkern1mu{\overset{3}{\to}}\mkern1mu \text{G}\mkern1mu{\overset{3}{\to}}\mkern1mu \text{T}$$`;

const TO_FACTOR = r`Start at base. Add the powers. Left is negative.${LADDER}`;

const TO_PREFIX = r`Start at base. Count the powers. Negative goes left.${LADDER}`;

/** Prefix → factor, then factor → prefix, for one row of the table. */
function pair(
  prefix: string,
  power: number,
  toFactor: [number, string][],
  toPrefix: [string, string][],
  approach: [string, string] = [TO_FACTOR, TO_PREFIX],
): Question[] {
  const factor = (n: number) => `$10^{${n}}$`;
  const wrong = (rows: [string, string][]) => {
    const [a, b, c] = rows.map(([label, why]) => ({ label, why }));
    return [a, b, c] as Question["wrong"];
  };
  return [
    {
      id: `${prefix} to factor`,
      prompt: prefix,
      answer: factor(power),
      wrong: wrong(toFactor.map(([n, why]) => [factor(n), why])),
      approach: approach[0],
    },
    {
      id: `factor to ${prefix}`,
      prompt: factor(power),
      answer: prefix,
      wrong: wrong(toPrefix),
      approach: approach[1],
    },
  ];
}

export const prefixes: Quiz = {
  slug: "prefixes",
  title: "Physics prefixes",
  blurb: "Match prefixes to factors, nano to tera.",
  questions: [
    ...pair(
      "nano (n)",
      -9,
      [
        [9, r`This makes the unit bigger, not smaller.`],
        [-6, r`That is micro ($\mu$).`],
        [-12, r`Too small. Count the steps again.`],
      ],
      [
        ["giga (G)", r`This makes the unit bigger, not smaller.`],
        ["micro (μ)", r`Micro is $10^{-6}$.`],
        ["milli (m)", r`Milli is $10^{-3}$.`],
      ],
    ),
    ...pair(
      "micro (μ)",
      -6,
      [
        [-3, r`That is milli (m), not $\mu$.`],
        [6, r`This makes the unit bigger, not smaller.`],
        [-9, r`That is nano (n).`],
      ],
      [
        ["mega (M)", r`This makes the unit bigger, not smaller.`],
        ["micro (m)", r`The symbol m means milli.`],
        ["nano (n)", r`Nano is $10^{-9}$.`],
      ],
    ),
    ...pair(
      "milli (m)",
      -3,
      [
        [-2, r`That is centi (c).`],
        [-6, r`That is micro ($\mu$). Milli is not a millionth.`],
        [3, r`This makes the unit bigger, not smaller.`],
      ],
      [
        ["milli (M)", r`Capital M means mega.`],
        ["micro (μ)", r`Micro is $10^{-6}$.`],
        ["kilo (k)", r`This makes the unit bigger, not smaller.`],
      ],
    ),
    ...pair(
      "centi (c)",
      -2,
      [
        [2, r`This makes the unit bigger, not smaller.`],
        [-1, r`That is deci (d).`],
        [-3, r`That is milli (m).`],
      ],
      [
        ["deci (d)", r`Deci is $10^{-1}$.`],
        ["milli (m)", r`Milli is $10^{-3}$.`],
        ["kilo (k)", r`This makes the unit bigger, not smaller.`],
      ],
      [
        r`How many cm are in 1 m?$$1\text{ cm} = \frac{1}{\text{number of cm in 1 m}}\text{ m}$$`,
        r`Which unit fits 100 times into 1 m?$$10^{-2} = \frac{1}{100}$$`,
      ],
    ),
    ...pair(
      "kilo (k)",
      3,
      [
        [2, r`That is only a hundred.`],
        [-3, r`This makes the unit smaller, not bigger.`],
        [6, r`That is mega (M).`],
      ],
      [
        ["kilo (K)", r`Capital K means kelvin.`],
        ["mega (M)", r`Mega is $10^{6}$.`],
        ["milli (m)", r`This makes the unit smaller, not bigger.`],
      ],
      [
        r`How many metres are in 1 km? Count the zeros.`,
        TO_PREFIX,
      ],
    ),
    ...pair(
      "mega (M)",
      6,
      [
        [-3, r`That is small m, milli.`],
        [9, r`That is giga (G).`],
        [3, r`That is kilo (k).`],
      ],
      [
        ["mega (m)", r`Small m means milli.`],
        ["giga (G)", r`Giga is $10^{9}$.`],
        ["micro (μ)", r`This makes the unit smaller, not bigger.`],
      ],
    ),
    ...pair(
      "giga (G)",
      9,
      [
        [6, r`That is mega (M).`],
        [12, r`That is tera (T).`],
        [-9, r`This makes the unit smaller, not bigger.`],
      ],
      [
        ["tera (T)", r`Tera is $10^{12}$.`],
        ["mega (M)", r`Mega is $10^{6}$.`],
        ["nano (n)", r`This makes the unit smaller, not bigger.`],
      ],
    ),
    ...pair(
      "tera (T)",
      12,
      [
        [9, r`That is giga (G).`],
        [3, r`That is kilo (k). T is not for thousand.`],
        [-12, r`This makes the unit smaller, not bigger.`],
      ],
      [
        ["giga (G)", r`Giga is $10^{9}$.`],
        ["mega (M)", r`Mega is $10^{6}$.`],
        ["kilo (k)", r`Kilo is $10^{3}$.`],
      ],
    ),
  ],
};
