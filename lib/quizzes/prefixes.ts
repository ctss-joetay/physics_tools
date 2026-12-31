import type { Question, Quiz } from "./types";

const r = String.raw;

const LADDER = r`Put the prefixes in order of size, with the base unit in the middle:
$$\text{n} \;\to\; \mu \;\to\; \text{m} \;\to\; \textbf{base} \;\to\; \text{k} \;\to\; \text{M} \;\to\; \text{G} \;\to\; \text{T}$$`;

const TO_FACTOR = r`${LADDER}
Each step to the right multiplies by $10^{3}$ and each step to the left divides by $10^{3}$. Find the prefix, count its steps from the base unit, and that tells you the power.`;

const TO_PREFIX = r`${LADDER}
Look at the sign of the power first: negative means left of the base unit, positive means right. Then divide the power by 3 to get the number of steps to count.`;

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
  blurb: "Nano to tera: match each prefix and symbol to its factor, both ways.",
  questions: [
    ...pair(
      "nano (n)",
      -9,
      [
        [9, r`A positive power makes the unit bigger, and $10^{9}$ is the factor for giga (G). Nano is for things far smaller than the base unit, such as the wavelength of light.`],
        [-6, r`$10^{-6}$ is a millionth, which is micro ($\mu$). Nano is smaller than micro.`],
        [-12, r`$10^{-12}$ goes one step too far. That is pico (p), which is smaller than nano.`],
      ],
      [
        ["giga (G)", r`Giga makes a unit bigger, so its power is positive. The power here is negative, so the prefix must make the unit smaller.`],
        ["micro (μ)", r`Micro is a millionth, which is $10^{-6}$. The factor here is smaller than that.`],
        ["milli (m)", r`Milli is a thousandth, which is $10^{-3}$. The factor here is much smaller than that.`],
      ],
    ),
    ...pair(
      "micro (μ)",
      -6,
      [
        [-3, r`$10^{-3}$ is milli (m). The symbols m and $\mu$ are easy to mix up, but micro is smaller than milli.`],
        [6, r`A positive power makes the unit bigger, and $10^{6}$ is the factor for mega (M). Micro is for things smaller than the base unit.`],
        [-9, r`$10^{-9}$ is nano (n). Micro is not as small as nano.`],
      ],
      [
        ["mega (M)", r`Mega makes a unit bigger, so its power is positive. The power here is negative, so the prefix must make the unit smaller.`],
        ["micro (m)", r`Check the symbol as well as the name. The letter m already stands for milli, so $1\text{ mm}$ is a millimetre.`],
        ["nano (n)", r`Nano is $10^{-9}$, which is a thousand times smaller than the factor here.`],
      ],
    ),
    ...pair(
      "milli (m)",
      -3,
      [
        [-2, r`$10^{-2}$ is a hundredth, which is centi (c). Millimetres and centimetres sit side by side on a ruler, but they are not the same size.`],
        [-6, r`Milli sounds like "million", but it does not mean a millionth. $10^{-6}$ is micro ($\mu$).`],
        [3, r`A positive power makes the unit bigger, and $10^{3}$ is the factor for kilo (k). A millimetre is smaller than a metre.`],
      ],
      [
        ["milli (M)", r`Check the symbol as well as the name. Capital M stands for mega, which makes a unit bigger. Capital and small letters mean different things.`],
        ["micro (μ)", r`Micro is a millionth, which is $10^{-6}$. The factor here is a thousandth.`],
        ["kilo (k)", r`Kilo means a thousand times bigger, so its power is positive. The power here is negative.`],
      ],
    ),
    ...pair(
      "centi (c)",
      -2,
      [
        [2, r`A positive power means the unit is a hundred times bigger. A centimetre is smaller than a metre, not bigger.`],
        [-1, r`$10^{-1}$ is a tenth, which is deci (d). Ten centimetres do not make a metre.`],
        [-3, r`$10^{-3}$ is a thousandth, which is milli (m). A centimetre is bigger than a millimetre.`],
      ],
      [
        ["deci (d)", r`Deci is a tenth, which is $10^{-1}$. The factor here is smaller than that.`],
        ["milli (m)", r`Milli is a thousandth, which is $10^{-3}$. The factor here is bigger than that.`],
        ["kilo (k)", r`Kilo makes a unit a thousand times bigger. The power here is negative, so the prefix must make the unit smaller.`],
      ],
      [
        r`Centi does not sit on the $10^{3}$ steps, so link it to a ruler. Ask how many centimetres make one metre, then write one centimetre as a fraction of a metre:
$$1\text{ cm} = \frac{1}{\text{number of cm in 1 m}}\text{ m}$$
Turn that fraction into a power of ten.`,
        r`Turn the power into a fraction first:
$$10^{-2} = \frac{1}{100}$$
Then think of a length unit you know where 100 of them make one metre.`,
      ],
    ),
    ...pair(
      "deci (d)",
      -1,
      [
        [1, r`$10^{1}$ is ten times bigger, which is a different prefix, deca (da). Deci makes the unit smaller.`],
        [-2, r`$10^{-2}$ is a hundredth, which is centi (c). Deci is bigger than centi.`],
        [-10, r`Deci is linked to the number ten, but that ten is not the power. $10^{-10}$ means dividing by ten, ten times over.`],
      ],
      [
        ["deca (da)", r`Deca means ten times bigger, so its power is positive. The power here is negative.`],
        ["centi (c)", r`Centi is a hundredth, which is $10^{-2}$. The factor here is bigger than that.`],
        ["milli (m)", r`Milli is a thousandth, which is $10^{-3}$. The factor here is bigger than that.`],
      ],
      [
        r`Deci does not sit on the $10^{3}$ steps, so link it to a unit you know. A decimetre is the length of one side of a 1 litre cube. Ask how many of them fit along one metre:
$$1\text{ dm} = \frac{1}{\text{number of dm in 1 m}}\text{ m}$$
Turn that fraction into a power of ten.`,
        r`Turn the power into a fraction first:
$$10^{-1} = \frac{1}{10}$$
Then think of the prefix that means a tenth. It has the same root as the word "decimal".`,
      ],
    ),
    ...pair(
      "kilo (k)",
      3,
      [
        [2, r`$10^{2}$ is only a hundred. Think about how many metres there are in a kilometre.`],
        [-3, r`A negative power makes the unit smaller, and $10^{-3}$ is the factor for milli (m). A kilometre is longer than a metre.`],
        [6, r`$10^{6}$ is a million, which is mega (M). Kilo is smaller than mega.`],
      ],
      [
        ["kilo (K)", r`Check the symbol as well as the name. Capital K is the unit kelvin, used for temperature.`],
        ["mega (M)", r`Mega is a million, which is $10^{6}$. The factor here is smaller than that.`],
        ["milli (m)", r`Milli makes a unit smaller, so its power is negative. The power here is positive.`],
      ],
      [
        r`Start from a unit you know. Ask how many metres make one kilometre, or how many grams make one kilogram:
$$1\text{ km} = (\text{number of metres})\text{ m}$$
Then write that number as a power of ten by counting its zeros.`,
        TO_PREFIX,
      ],
    ),
    ...pair(
      "mega (M)",
      6,
      [
        [-3, r`$10^{-3}$ is the factor for small m, milli. Capital M is mega, which makes the unit bigger.`],
        [9, r`$10^{9}$ is giga (G). Mega is one step smaller than giga.`],
        [3, r`$10^{3}$ is a thousand, which is kilo (k). Mega is bigger than kilo.`],
      ],
      [
        ["mega (m)", r`Check the symbol as well as the name. Small m stands for milli, which makes a unit smaller.`],
        ["giga (G)", r`Giga is $10^{9}$, which is a thousand times bigger than the factor here.`],
        ["micro (μ)", r`Micro makes a unit smaller, so its power is negative. The power here is positive.`],
      ],
    ),
    ...pair(
      "giga (G)",
      9,
      [
        [6, r`$10^{6}$ is a million, which is mega (M). Giga is bigger than mega.`],
        [12, r`$10^{12}$ is tera (T). Giga is one step smaller than tera.`],
        [-9, r`A negative power makes the unit smaller, and $10^{-9}$ is the factor for nano (n). A gigawatt is much bigger than a watt.`],
      ],
      [
        ["tera (T)", r`Tera is $10^{12}$, which is a thousand times bigger than the factor here.`],
        ["mega (M)", r`Mega is a million, which is $10^{6}$. The factor here is bigger than that.`],
        ["nano (n)", r`Nano makes a unit smaller, so its power is negative. The power here is positive.`],
      ],
    ),
    ...pair(
      "tera (T)",
      12,
      [
        [9, r`$10^{9}$ is giga (G). Tera is bigger than giga.`],
        [3, r`T does not stand for "thousand". $10^{3}$ is a thousand, and that is kilo (k).`],
        [-12, r`A negative power makes the unit smaller. A terabyte is much bigger than a byte.`],
      ],
      [
        ["giga (G)", r`Giga is $10^{9}$. The factor here is a thousand times bigger than that.`],
        ["mega (M)", r`Mega is a million, which is $10^{6}$. The factor here is a million times bigger than that.`],
        ["kilo (k)", r`Kilo is a thousand, which is $10^{3}$. The 12 here is the power, so this number is far bigger than a thousand.`],
      ],
    ),
  ],
};
