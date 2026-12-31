import { conversionQuestion, type Conversion } from "./conversion";
import type { Quiz } from "./types";

const r = String.raw;

/** One prefix at a time, to and from the base unit. */
export const SIMPLE: Conversion[] = [
  // Prefix → base unit
  {
    from: ["20000", "mg"], to: "g", answer: "20",
    wrong: [
      ["200", r`This divides by 100, which is the factor for centi (c). Milli has a different factor.`],
      ["20000000", r`This multiplies by 1000. A gram is bigger than a milligram, so you need fewer grams, and the number should go down.`],
      ["2", r`The decimal point has moved one place too many. This divides by $10^{4}$, but milli is a thousandth.`],
    ],
    approach: r`Replace the prefix m with its factor, $10^{-3}$:
$$20\,000\text{ mg} = 20\,000 \times 10^{-3}\text{ g} = \frac{20\,000}{1000}\text{ g}$$`,
  },
  {
    from: ["5", "km"], to: "m", answer: "5000",
    wrong: [
      ["500", r`This multiplies by 100, which is the number of centimetres in a metre. Kilo has a bigger factor.`],
      ["0.005", r`This divides by 1000. A metre is shorter than a kilometre, so you need more metres, and the number should go up.`],
      ["50000", r`This has one zero too many. It multiplies by $10^{4}$, but kilo is a thousand.`],
    ],
    approach: r`Replace the prefix k with its factor, $10^{3}$:
$$5\text{ km} = 5 \times 10^{3}\text{ m}$$
Then write the number out in full.`,
  },
  {
    from: ["350", "cm"], to: "m", answer: "3.5",
    wrong: [
      ["35", r`This divides by 10, which is the factor for deci (d). Ten centimetres do not make a metre.`],
      ["0.35", r`This divides by 1000, which is the factor for milli (m). The question is in centimetres, not millimetres.`],
      ["35000", r`This multiplies by 100. A metre is longer than a centimetre, so you need fewer metres, and the number should go down.`],
    ],
    approach: r`Replace the prefix c with its factor, $10^{-2}$:
$$350\text{ cm} = 350 \times 10^{-2}\text{ m} = \frac{350}{100}\text{ m}$$`,
  },
  {
    from: ["8", "dm"], to: "m", answer: "0.8",
    wrong: [
      ["0.08", r`This divides by 100, which is the factor for centi (c). Deci has a different factor.`],
      ["80", r`This multiplies by 10. A decimetre is shorter than a metre, so 8 of them cannot be longer than 8 metres.`],
      ["0.008", r`This divides by 1000, which is the factor for milli (m). Deci has a different factor.`],
    ],
    approach: r`Replace the prefix d with its factor. Deci means a tenth:
$$8\text{ dm} = 8 \times 10^{-1}\text{ m} = \frac{8}{10}\text{ m}$$`,
  },
  {
    from: ["600", "nm"], to: "m", answer: "6e-7",
    wrong: [
      ["6e-9", r`The factor for nano is right, but 600 has been turned into 6 without keeping the $10^{2}$ that goes with it.`],
      ["6e-4", r`This uses $10^{-6}$, which is the factor for micro ($\mu$). Nano is smaller than micro.`],
      ["6e11", r`This multiplies by $10^{9}$, which is giga. A nanometre is tiny, so the answer in metres must be a very small number.`],
    ],
    approach: r`Replace the prefix n with its factor, and write 600 in standard form:
$$600\text{ nm} = 600 \times 10^{-9}\text{ m} = (6 \times 10^{2}) \times 10^{-9}\text{ m}$$
Then add the powers of ten.`,
  },
  {
    from: ["45", "µs"], to: "s", answer: "4.5e-5",
    wrong: [
      ["4.5e-6", r`The factor for micro is right, but 45 has been turned into 4.5 without keeping the $10^{1}$ that goes with it.`],
      ["4.5e-2", r`This uses $10^{-3}$, which is the factor for milli (m). The symbol $\mu$ is micro, which is smaller.`],
      ["4.5e7", r`This multiplies by $10^{6}$, which is mega. A microsecond is tiny, so the answer in seconds must be a very small number.`],
    ],
    approach: r`Replace the prefix $\mu$ with its factor, and write 45 in standard form:
$$45\ \mu\text{s} = 45 \times 10^{-6}\text{ s} = (4.5 \times 10^{1}) \times 10^{-6}\text{ s}$$
Then add the powers of ten.`,
  },
  {
    from: ["3", "MJ"], to: "J", answer: "3000000",
    wrong: [
      ["3000", r`This multiplies by a thousand, which is the factor for kilo (k). Mega is bigger than kilo.`],
      ["3000000000", r`This multiplies by $10^{9}$, which is the factor for giga (G). Mega is smaller than giga.`],
      ["0.000003", r`This divides instead of multiplying. A joule is much smaller than a megajoule, so you need many more of them.`],
    ],
    approach: r`Replace the prefix M with its factor. Mega is two steps of $10^{3}$ above the base unit:
$$3\text{ MJ} = 3 \times 10^{3} \times 10^{3}\text{ J}$$
Then write the number out in full.`,
  },
  {
    from: ["2.4", "GHz"], to: "Hz", answer: "2.4e9",
    wrong: [
      ["2.4e6", r`$10^{6}$ is the factor for mega (M). Giga is bigger than mega.`],
      ["2.4e-9", r`The negative power makes this a tiny number. A hertz is much smaller than a gigahertz, so the number of hertz must be very large.`],
      ["2.4e8", r`This comes from counting the zeros after writing the number out. The power of ten counts how many places the decimal point moves, not how many zeros you see.`],
    ],
    approach: r`Replace the prefix with its factor:
$$2.4\text{ GHz} = 2.4 \times (\text{factor for G})\text{ Hz}$$
Giga is three steps of $10^{3}$ above the base unit. The 2.4 is already in standard form, so it does not change.`,
  },
  {
    from: ["1.5", "TW"], to: "W", answer: "1.5e12",
    wrong: [
      ["1.5e9", r`$10^{9}$ is the factor for giga (G). Tera is bigger than giga.`],
      ["1.5e3", r`T does not stand for "thousand". A thousand is kilo (k).`],
      ["1.5e-12", r`The negative power makes this a tiny number. A watt is much smaller than a terawatt, so the number of watts must be very large.`],
    ],
    approach: r`Replace the prefix with its factor:
$$1.5\text{ TW} = 1.5 \times (\text{factor for T})\text{ W}$$
Tera is four steps of $10^{3}$ above the base unit: k, M, G, T.`,
  },
  // Base unit → prefix
  {
    from: ["0.25", "A"], to: "mA", answer: "250",
    wrong: [
      ["25", r`This multiplies by 100, which is the factor for centi (c). Milli has a different factor.`],
      ["0.00025", r`This divides by 1000. A milliampere is smaller than an ampere, so you need more of them, and the number should go up.`],
      ["2.5", r`This multiplies by 10 only. Count the places again: milli is a thousandth.`],
    ],
    approach: r`One ampere is $1000\text{ mA}$, so swap the A for that:
$$0.25\text{ A} = 0.25 \times 1000\text{ mA}$$`,
  },
  {
    from: ["75000", "N"], to: "kN", answer: "75",
    wrong: [
      ["750", r`This divides by 100. Kilo is a bigger factor than that.`],
      ["75000000", r`This multiplies by 1000. A kilonewton is bigger than a newton, so you need fewer of them, and the number should go down.`],
      ["7.5", r`This divides by $10^{4}$, which is one place too many. Kilo is a thousand.`],
    ],
    approach: r`There are $1000\text{ N}$ in every kN, so find how many thousands there are:
$$75\,000\text{ N} = \frac{75\,000}{1000}\text{ kN}$$`,
  },
  {
    from: ["1.8", "m"], to: "cm", answer: "180",
    wrong: [
      ["1800", r`This multiplies by 1000, which gives millimetres. The question asks for centimetres.`],
      ["0.018", r`This divides by 100. A centimetre is shorter than a metre, so you need more of them, and the number should go up.`],
      ["18", r`This multiplies by 10, which gives decimetres. A centimetre is smaller than that.`],
    ],
    approach: r`One metre is $100\text{ cm}$, so swap the m for that:
$$1.8\text{ m} = 1.8 \times 100\text{ cm}$$`,
  },
  {
    from: ["0.6", "m"], to: "dm", answer: "6",
    wrong: [
      ["60", r`This multiplies by 100, which gives centimetres. A decimetre is longer than a centimetre.`],
      ["0.06", r`This divides by 10. A decimetre is shorter than a metre, so you need more of them, and the number should go up.`],
      ["600", r`This multiplies by 1000, which gives millimetres. A decimetre is much longer than a millimetre.`],
    ],
    approach: r`Deci means a tenth, so one metre is $10\text{ dm}$. Swap the m for that:
$$0.6\text{ m} = 0.6 \times 10\text{ dm}$$`,
  },
  {
    from: ["0.0005", "m"], to: "µm", answer: "500",
    wrong: [
      ["0.5", r`This multiplies by 1000, which gives millimetres. The symbol $\mu$ is micro, not milli.`],
      ["5e-10", r`This multiplies by $10^{-6}$ when it should divide by it. A micrometre is tiny, so you need many of them, and the number should go up.`],
      ["50", r`This moves the decimal point five places. Count again: micro is a millionth.`],
    ],
    approach: r`One metre is $10^{6}\ \mu\text{m}$, so swap the m for that:
$$0.0005\text{ m} = 0.0005 \times 10^{6}\ \mu\text{m}$$`,
  },
  {
    from: ["3e-8", "s"], to: "ns", answer: "30",
    wrong: [
      ["0.3", r`This moves the decimal point the wrong way. $10^{-8}$ is bigger than $10^{-9}$, so there is more than one nanosecond for each $10^{-8}\text{ s}$.`],
      ["3e-17", r`This multiplies by $10^{-9}$ when it should divide by it. A nanosecond is tiny, so you need more of them, and the number should go up.`],
      ["0.03", r`This divides by $10^{-6}$, which gives microseconds. Nano is smaller than micro.`],
    ],
    approach: r`Divide by the factor for nano:
$$3 \times 10^{-8}\text{ s} = \frac{3 \times 10^{-8}}{10^{-9}}\text{ ns}$$
When you divide powers of ten, subtract them, and take care with the two minus signs: $-8 - (-9)$.`,
  },
  {
    from: ["9000000", "Ω"], to: "MΩ", answer: "9",
    wrong: [
      ["9000", r`This divides by 1000, which gives kilohms ($\text{k}\Omega$). Mega is bigger than kilo.`],
      ["0.009", r`This divides by $10^{9}$, which is the factor for giga (G). Mega is smaller than giga.`],
      ["9e12", r`This multiplies by $10^{6}$. A megohm is bigger than an ohm, so you need fewer of them, and the number should go down.`],
    ],
    approach: r`Mega is $10^{6}$, so find how many millions there are:
$$9\,000\,000\ \Omega = \frac{9\,000\,000}{10^{6}}\text{ M}\Omega$$`,
  },
  {
    from: ["5e10", "Hz"], to: "GHz", answer: "50",
    wrong: [
      ["5", r`This treats $10^{10}$ as if it were the factor for giga. Giga is $10^{9}$, so there is still a power of ten left over.`],
      ["50000", r`This divides by $10^{6}$, which gives megahertz (MHz). Giga is bigger than mega.`],
      ["5e19", r`This multiplies by $10^{9}$. A gigahertz is bigger than a hertz, so you need fewer of them, and the number should go down.`],
    ],
    approach: r`Divide by the factor for giga:
$$5 \times 10^{10}\text{ Hz} = \frac{5 \times 10^{10}}{10^{9}}\text{ GHz}$$
When you divide powers of ten, subtract them.`,
  },
  {
    from: ["7e11", "W"], to: "TW", answer: "0.7",
    wrong: [
      ["700", r`This divides by $10^{9}$, which gives gigawatts (GW). Tera is bigger than giga.`],
      ["7", r`This treats $10^{11}$ as if it were the factor for tera. Tera is $10^{12}$, so the powers do not cancel completely.`],
      ["7e23", r`This multiplies by $10^{12}$. A terawatt is bigger than a watt, so you need fewer of them, and the number should go down.`],
    ],
    approach: r`Divide by the factor for tera:
$$7 \times 10^{11}\text{ W} = \frac{7 \times 10^{11}}{10^{12}}\text{ TW}$$
When you divide powers of ten, subtract them. The answer can be less than 1.`,
  },
];

export const simpleConversions: Quiz = {
  slug: "simple-conversions",
  title: "Simple conversions",
  blurb: "Change to and from the base unit, such as mg to g, from nano to tera.",
  questions: SIMPLE.map(conversionQuestion),
};
