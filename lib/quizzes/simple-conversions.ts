import { conversionQuestion, type Conversion } from "./conversion";
import type { Quiz } from "./types";

const r = String.raw;

/** One prefix at a time, to and from the base unit. */
export const SIMPLE: Conversion[] = [
  // Prefix → base unit
  {
    from: ["20000", "mg"], to: "g", answer: "20",
    wrong: [
      ["200", r`That divides by 100, which is centi.`],
      ["20000000", r`Bigger unit, so the number goes down.`],
      ["2", r`One decimal place too many.`],
    ],
    approach: r`$$20\,000\text{ mg} = 20\,000 \times 10^{-3}\text{ g}$$`,
  },
  {
    from: ["5", "km"], to: "m", answer: "5000",
    wrong: [
      ["500", r`Kilo is not 100.`],
      ["0.005", r`Smaller unit, so the number goes up.`],
      ["50000", r`One zero too many.`],
    ],
    approach: r`$$5\text{ km} = 5 \times 10^{3}\text{ m}$$`,
  },
  {
    from: ["350", "cm"], to: "m", answer: "3.5",
    wrong: [
      ["35", r`That divides by 10, which is deci.`],
      ["0.35", r`That divides by 1000, which is milli.`],
      ["35000", r`Bigger unit, so the number goes down.`],
    ],
    approach: r`$$350\text{ cm} = 350 \times 10^{-2}\text{ m}$$`,
  },
  {
    from: ["8", "dm"], to: "m", answer: "0.8",
    wrong: [
      ["0.08", r`That divides by 100, which is centi.`],
      ["80", r`Bigger unit, so the number goes down.`],
      ["0.008", r`That divides by 1000, which is milli.`],
    ],
    approach: r`$$8\text{ dm} = 8 \times 10^{-1}\text{ m}$$`,
  },
  {
    from: ["600", "nm"], to: "m", answer: "6e-7",
    wrong: [
      ["6e-9", r`$600$ is $6 \times 10^{2}$, not 6.`],
      ["6e-4", r`That uses $10^{-6}$, which is micro.`],
      ["6e11", r`Bigger unit, so the number goes down.`],
    ],
    approach: r`$$600\text{ nm} = 6 \times 10^{2} \times 10^{-9}\text{ m}$$Add the powers.`,
  },
  {
    from: ["45", "µs"], to: "s", answer: "4.5e-5",
    wrong: [
      ["4.5e-6", r`$45$ is $4.5 \times 10^{1}$, not 4.5.`],
      ["4.5e-2", r`That uses $10^{-3}$, which is milli.`],
      ["4.5e7", r`Bigger unit, so the number goes down.`],
    ],
    approach: r`$$45\ \mu\text{s} = 4.5 \times 10^{1} \times 10^{-6}\text{ s}$$Add the powers.`,
  },
  {
    from: ["3", "MJ"], to: "J", answer: "3000000",
    wrong: [
      ["3000", r`That is kilo, not mega.`],
      ["3000000000", r`That is giga, not mega.`],
      ["0.000003", r`Smaller unit, so the number goes up.`],
    ],
    approach: r`$$3\text{ MJ} = 3 \times (\text{factor for M})\text{ J}$$`,
  },
  {
    from: ["2.4", "GHz"], to: "Hz", answer: "2.4e9",
    wrong: [
      ["2.4e6", r`$10^{6}$ is mega.`],
      ["2.4e-9", r`Smaller unit, so the number goes up.`],
      ["2.4e8", r`Count decimal places moved, not zeros.`],
    ],
    approach: r`$$2.4\text{ GHz} = 2.4 \times (\text{factor for G})\text{ Hz}$$`,
  },
  {
    from: ["1.5", "TW"], to: "W", answer: "1.5e12",
    wrong: [
      ["1.5e9", r`$10^{9}$ is giga.`],
      ["1.5e3", r`$10^{3}$ is kilo. T is not for thousand.`],
      ["1.5e-12", r`Smaller unit, so the number goes up.`],
    ],
    approach: r`$$1.5\text{ TW} = 1.5 \times (\text{factor for T})\text{ W}$$`,
  },
  // Base unit → prefix
  {
    from: ["0.25", "A"], to: "mA", answer: "250",
    wrong: [
      ["25", r`That multiplies by 100, which is centi.`],
      ["0.00025", r`Smaller unit, so the number goes up.`],
      ["2.5", r`That multiplies by 10 only.`],
    ],
    approach: r`$$0.25\text{ A} = 0.25 \times 1000\text{ mA}$$`,
  },
  {
    from: ["75000", "N"], to: "kN", answer: "75",
    wrong: [
      ["750", r`That divides by 100 only.`],
      ["75000000", r`Bigger unit, so the number goes down.`],
      ["7.5", r`One decimal place too many.`],
    ],
    approach: r`$$75\,000\text{ N} = \frac{75\,000}{1000}\text{ kN}$$`,
  },
  {
    from: ["1.8", "m"], to: "cm", answer: "180",
    wrong: [
      ["1800", r`That is in mm.`],
      ["0.018", r`Smaller unit, so the number goes up.`],
      ["18", r`That is in dm.`],
    ],
    approach: r`$$1.8\text{ m} = 1.8 \times 100\text{ cm}$$`,
  },
  {
    from: ["0.6", "m"], to: "dm", answer: "6",
    wrong: [
      ["60", r`That is in cm.`],
      ["0.06", r`Smaller unit, so the number goes up.`],
      ["600", r`That is in mm.`],
    ],
    approach: r`$$0.6\text{ m} = 0.6 \times 10\text{ dm}$$`,
  },
  {
    from: ["0.0005", "m"], to: "µm", answer: "500",
    wrong: [
      ["0.5", r`That is in mm.`],
      ["5e-10", r`Smaller unit, so the number goes up.`],
      ["50", r`One decimal place too few.`],
    ],
    approach: r`$$0.0005\text{ m} = 0.0005 \times 10^{6}\ \mu\text{m}$$`,
  },
  {
    from: ["3e-8", "s"], to: "ns", answer: "30",
    wrong: [
      ["0.3", r`Check the signs: $-8 - (-9)$.`],
      ["3e-17", r`Smaller unit, so the number goes up.`],
      ["0.03", r`That is in $\mu\text{s}$.`],
    ],
    approach: r`$$3 \times 10^{-8}\text{ s} = \frac{3 \times 10^{-8}}{10^{-9}}\text{ ns}$$`,
  },
  {
    from: ["9000000", "Ω"], to: "MΩ", answer: "9",
    wrong: [
      ["9000", r`That is in $\text{k}\Omega$.`],
      ["0.009", r`That is in $\text{G}\Omega$.`],
      ["9e12", r`Bigger unit, so the number goes down.`],
    ],
    approach: r`$$9\,000\,000\ \Omega = \frac{9\,000\,000}{10^{6}}\text{ M}\Omega$$`,
  },
  {
    from: ["5e10", "Hz"], to: "GHz", answer: "50",
    wrong: [
      ["5", r`Giga is $10^{9}$, not $10^{10}$.`],
      ["50000", r`That is in MHz.`],
      ["5e19", r`Bigger unit, so the number goes down.`],
    ],
    approach: r`$$5 \times 10^{10}\text{ Hz} = \frac{5 \times 10^{10}}{10^{9}}\text{ GHz}$$`,
  },
  {
    from: ["7e11", "W"], to: "TW", answer: "0.7",
    wrong: [
      ["700", r`That is in GW.`],
      ["7", r`Tera is $10^{12}$, not $10^{11}$.`],
      ["7e23", r`Bigger unit, so the number goes down.`],
    ],
    approach: r`$$7 \times 10^{11}\text{ W} = \frac{7 \times 10^{11}}{10^{12}}\text{ TW}$$`,
  },
];

export const simpleConversions: Quiz = {
  slug: "simple-conversions",
  title: "Simple conversions",
  blurb: "Change to and from the base unit, such as mg to g, from nano to tera.",
  questions: SIMPLE.map(conversionQuestion),
};
