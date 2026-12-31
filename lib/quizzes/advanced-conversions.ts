import { conversionQuestion, type Conversion } from "./conversion";
import type { Quiz } from "./types";

const r = String.raw;

export const ADVANCED: Conversion[] = [
  // Area
  {
    from: ["5", "m²"], to: "cm²", answer: "50000",
    wrong: [
      ["500", r`This multiplies by 100 once. That works for length, but an area has two lengths multiplied together, and both must be converted.`],
      ["0.0005", r`This divides when it should multiply. A square centimetre is much smaller than a square metre, so you need more of them.`],
      ["5000000", r`This multiplies by 100 three times. That is for a volume. An area has only two lengths.`],
    ],
    approach: r`Start with the length, then square both sides, including the number:
$$1\text{ m} = 100\text{ cm}$$
$$1\text{ m}^2 = (100\text{ cm})^2 = 100 \times 100\text{ cm}^2$$
Then multiply by 5.`,
  },
  {
    from: ["300", "mm²"], to: "cm²", answer: "3",
    wrong: [
      ["30", r`This divides by 10 once. That works for length, but an area has two lengths multiplied together, and both must be converted.`],
      ["30000", r`This multiplies when it should divide. A square centimetre is bigger than a square millimetre, so you need fewer of them.`],
      ["0.3", r`This divides by 10 three times. That is for a volume. An area has only two lengths.`],
    ],
    approach: r`Start with the length, then square both sides, including the number:
$$1\text{ cm} = 10\text{ mm}$$
$$1\text{ cm}^2 = (10\text{ mm})^2 = 10 \times 10\text{ mm}^2$$
Then find how many of these fit into $300\text{ mm}^2$.`,
  },
  {
    from: ["25", "cm²"], to: "m²", answer: "0.0025",
    wrong: [
      ["0.25", r`This divides by 100 once. The square applies to the prefix as well as the metre, so the factor for centi must be squared too.`],
      ["250000", r`This multiplies when it should divide. $25\text{ cm}^2$ is smaller than your palm, so it cannot be thousands of square metres.`],
      ["0.000025", r`This divides by 100 three times. That is for a volume. An area has only two lengths.`],
    ],
    approach: r`Replace the prefix c with its factor, and keep it inside the square:
$$25\text{ cm}^2 = 25 \times (10^{-2}\text{ m})^2 = 25 \times 10^{-2 \times 2}\text{ m}^2$$`,
  },
  {
    from: ["2", "km²"], to: "m²", answer: "2e6",
    wrong: [
      ["2e3", r`This uses $1\text{ km} = 10^{3}\text{ m}$ without squaring it. An area has two lengths, and both must be converted.`],
      ["4e6", r`The 2 has been squared as well. Only the unit is squared here: $2\text{ km}^2$ means two lots of $1\text{ km}^2$, not $(2\text{ km})^2$.`],
      ["2e9", r`This uses $10^{3}$ three times. That is for a volume. An area has only two lengths.`],
    ],
    approach: r`Leave the 2 alone and square the conversion for the unit:
$$2\text{ km}^2 = 2 \times (10^{3}\text{ m})^2$$
When you square a power of ten, multiply the power by 2.`,
  },
  // Volume
  {
    from: ["4", "m³"], to: "cm³", answer: "4e6",
    wrong: [
      ["4e2", r`This multiplies by 100 once. That works for length, but a volume has three lengths multiplied together, and all three must be converted.`],
      ["4e4", r`This multiplies by 100 twice. That is for an area. A volume has three lengths.`],
      ["4e-6", r`This divides when it should multiply. A cubic centimetre is much smaller than a cubic metre, so you need more of them.`],
    ],
    approach: r`Start with the length, then cube both sides, including the number:
$$1\text{ m} = 10^{2}\text{ cm}$$
$$1\text{ m}^3 = (10^{2}\text{ cm})^3$$
When you cube a power of ten, multiply the power by 3.`,
  },
  {
    from: ["250", "cm³"], to: "m³", answer: "2.5e-4",
    wrong: [
      ["2.5", r`This divides by 100 once. $250\text{ cm}^3$ is about a cup of water, so it cannot be over two cubic metres. The factor must be cubed.`],
      ["2.5e-2", r`This divides by 100 twice. That is for an area. A volume has three lengths.`],
      ["2.5e8", r`This multiplies when it should divide. A cubic metre is much bigger than a cubic centimetre, so the number should go down.`],
    ],
    approach: r`Replace the prefix c with its factor, and keep it inside the cube:
$$250\text{ cm}^3 = 250 \times (10^{-2}\text{ m})^3 = (2.5 \times 10^{2}) \times 10^{-2 \times 3}\text{ m}^3$$
Then add the powers of ten.`,
  },
  {
    from: ["6000", "mm³"], to: "cm³", answer: "6",
    wrong: [
      ["600", r`This divides by 10 once. That works for length, but a volume has three lengths multiplied together.`],
      ["60", r`This divides by 10 twice. That is for an area. A volume has three lengths.`],
      ["6000000", r`This multiplies when it should divide. A cubic centimetre is bigger than a cubic millimetre, so you need fewer of them.`],
    ],
    approach: r`Start with the length, then cube both sides, including the number:
$$1\text{ cm} = 10\text{ mm}$$
$$1\text{ cm}^3 = (10\text{ mm})^3 = 10 \times 10 \times 10\text{ mm}^3$$
Then find how many of these fit into $6000\text{ mm}^3$.`,
  },
  {
    from: ["2", "dm³"], to: "m³", answer: "0.002",
    wrong: [
      ["0.2", r`This divides by 10 once. That works for length, but a volume has three lengths multiplied together.`],
      ["0.02", r`This divides by 10 twice. That is for an area. A volume has three lengths.`],
      ["2000", r`This multiplies when it should divide. $2\text{ dm}^3$ is a 2 litre bottle, so it is much less than one cubic metre.`],
    ],
    approach: r`Replace the prefix d with its factor, and keep it inside the cube:
$$2\text{ dm}^3 = 2 \times (10^{-1}\text{ m})^3 = 2 \times 10^{-1 \times 3}\text{ m}^3$$`,
  },
  // Speed
  {
    from: ["72", "km/h"], to: "m/s", answer: "20",
    wrong: [
      ["259.2", r`This multiplies by 3.6 when it should divide. A car at $72\text{ km/h}$ covers much less than 250 metres in one second.`],
      ["1200", r`The kilometres are converted, but the time is divided by 60 only once. That gives metres per minute, because one hour is 60 minutes.`],
      ["0.02", r`The hour is converted to seconds, but the kilometres are not converted to metres. This is in km/s.`],
    ],
    approach: r`Convert the top and the bottom separately, then divide:
$$72\text{ km/h} = \frac{72\text{ km}}{1\text{ h}} = \frac{72 \times 1000\text{ m}}{60 \times 60\text{ s}}$$`,
  },
  {
    from: ["18", "m/s"], to: "km/h", answer: "64.8",
    wrong: [
      ["5", r`This divides by 3.6 when it should multiply. In one hour you travel much further than in one second, so work out the distance for a whole hour.`],
      ["1.08", r`The time is multiplied by 60 only once. That gives kilometres per minute, because one hour is 60 minutes of 60 seconds.`],
      ["64800", r`The time is converted, but the metres are not converted to kilometres. This is in m/h.`],
    ],
    approach: r`Find the distance covered in one hour, then change it to kilometres:
$$\text{distance in 1 h} = 18 \times 60 \times 60\text{ m}$$
$$\text{distance in km} = \frac{18 \times 60 \times 60}{1000}$$`,
  },
  {
    from: ["3.6", "km/min"], to: "m/s", answer: "60",
    wrong: [
      ["3600", r`The kilometres are converted, but the minute is not converted to seconds. This is in m/min.`],
      ["1", r`This divides by 3600, which is the number of seconds in an hour. The time here is in minutes.`],
      ["216000", r`This multiplies by 60 when it should divide. In one second you travel less far than in one minute.`],
    ],
    approach: r`Convert the top and the bottom separately, then divide. Check which unit of time is used:
$$3.6\text{ km/min} = \frac{3.6 \times 1000\text{ m}}{60\text{ s}}$$`,
  },
  // Density
  {
    from: ["2.7", "g/cm³"], to: "kg/m³", answer: "2700",
    wrong: [
      ["0.0027", r`Only the mass is converted, from g to kg. The volume is still in cubic centimetres.`],
      ["2700000", r`Only the volume is converted, from $\text{cm}^3$ to $\text{m}^3$. The mass is still in grams.`],
      ["0.27", r`The mass is converted, but the volume uses $1\text{ m} = 100\text{ cm}$ without cubing it. A volume has three lengths.`],
    ],
    approach: r`Convert the top and the bottom separately, then divide:
$$2.7\text{ g/cm}^3 = \frac{2.7 \times 10^{-3}\text{ kg}}{(10^{-2}\text{ m})^3} = \frac{2.7 \times 10^{-3}}{10^{-6}}\text{ kg/m}^3$$
When you divide powers of ten, subtract them.`,
  },
  {
    from: ["800", "kg/m³"], to: "g/cm³", answer: "0.8",
    wrong: [
      ["800000", r`Only the mass is converted, from kg to g. The volume is still in cubic metres.`],
      ["0.0008", r`Only the volume is converted, from $\text{m}^3$ to $\text{cm}^3$. The mass is still in kilograms.`],
      ["8000", r`The mass is converted, but the volume uses $1\text{ m} = 100\text{ cm}$ without cubing it. A volume has three lengths.`],
    ],
    approach: r`Convert the top and the bottom separately, then divide:
$$800\text{ kg/m}^3 = \frac{800 \times 10^{3}\text{ g}}{(10^{2}\text{ cm})^3} = \frac{800 \times 10^{3}}{10^{6}}\text{ g/cm}^3$$`,
  },
  // Pressure
  {
    from: ["5", "N/cm²"], to: "Pa", answer: "50000",
    wrong: [
      ["0.0005", r`The conversion for the area is right, but it has been multiplied. The area is on the bottom of the fraction, so you divide by it.`],
      ["500", r`This uses $1\text{ m} = 100\text{ cm}$ without squaring it. An area has two lengths, and both must be converted.`],
      ["5000000", r`This uses the factor of 100 three times. That is for a volume. Pressure has an area on the bottom.`],
    ],
    approach: r`One pascal is $1\text{ N/m}^2$, so change the area on the bottom to square metres:
$$5\text{ N/cm}^2 = \frac{5\text{ N}}{(10^{-2}\text{ m})^2} = \frac{5}{10^{-4}}\text{ N/m}^2$$
Dividing by a very small number gives a bigger number.`,
  },
  // One prefix to another
  {
    from: ["0.4", "km"], to: "cm", answer: "40000",
    wrong: [
      ["400", r`This stops at metres. There is one more step to get from metres to centimetres.`],
      ["4000", r`The step from kilometres to metres is right, but the next step multiplies by 10. That gives decimetres.`],
      ["4", r`The step from kilometres to metres is right, but the next step divides by 100. Centimetres are smaller than metres, so the number should go up.`],
    ],
    approach: r`Go through the base unit, one prefix at a time:
$$0.4\text{ km} = 0.4 \times 1000\text{ m}$$
$$1\text{ m} = 100\text{ cm}$$
So multiply by 1000, then by 100.`,
  },
  {
    from: ["6500", "µA"], to: "mA", answer: "6.5",
    wrong: [
      ["6500000", r`This multiplies when it should divide. A milliampere is bigger than a microampere, so you need fewer of them.`],
      ["0.0065", r`This goes all the way to amperes. The question asks for milliamperes.`],
      ["65", r`This divides by 100. Micro and milli are one full step of $10^{3}$ apart.`],
    ],
    approach: r`Put in the factor you have, and divide by the factor you want:
$$6500\ \mu\text{A} = \frac{6500 \times 10^{-6}}{10^{-3}}\text{ mA} = 6500 \times 10^{-6-(-3)}\text{ mA}$$`,
  },
  {
    from: ["3", "GW"], to: "MW", answer: "3000",
    wrong: [
      ["0.003", r`This divides when it should multiply. A megawatt is smaller than a gigawatt, so you need more of them.`],
      ["3e9", r`This stops at watts, the base unit. There is one more step to get to megawatts.`],
      ["3e15", r`This multiplies by both factors, so the powers 9 and 6 are added. Going from the base unit to a prefix means dividing by its factor.`],
    ],
    approach: r`Put in the factor you have, and divide by the factor you want:
$$3\text{ GW} = \frac{3 \times 10^{9}}{10^{6}}\text{ MW}$$
When you divide powers of ten, subtract them.`,
  },
  {
    from: ["750", "nm"], to: "µm", answer: "0.75",
    wrong: [
      ["750000", r`This multiplies when it should divide. A micrometre is bigger than a nanometre, so you need fewer of them.`],
      ["7.5e-7", r`This stops at metres, the base unit. There is one more step to get to micrometres.`],
      ["7.5e-13", r`This multiplies by both factors, so the powers $-9$ and $-6$ are added. Going from the base unit to a prefix means dividing by its factor.`],
    ],
    approach: r`Put in the factor you have, and divide by the factor you want:
$$750\text{ nm} = \frac{750 \times 10^{-9}}{10^{-6}}\ \mu\text{m} = 750 \times 10^{-9-(-6)}\ \mu\text{m}$$`,
  },
  {
    from: ["50000", "mg"], to: "kg", answer: "0.05",
    wrong: [
      ["50", r`This stops at grams. There is one more step to get from grams to kilograms.`],
      ["5e10", r`This multiplies when it should divide. A kilogram is much bigger than a milligram, so you need fewer of them.`],
      ["0.00005", r`This divides by $10^{9}$, which would be right for micrograms. The m here is milli.`],
    ],
    approach: r`Go through grams, one prefix at a time:
$$50\,000\text{ mg} = 50\,000 \times 10^{-3}\text{ g}$$
$$1\text{ g} = 10^{-3}\text{ kg}$$
So use the factor of $10^{-3}$ twice.`,
  },
  {
    from: ["0.002", "TJ"], to: "kJ", answer: "2e6",
    wrong: [
      ["2e9", r`This stops at joules, the base unit. There is one more step to get to kilojoules.`],
      ["2e12", r`This multiplies by both factors, so the powers 12 and 3 are added. Going from the base unit to a prefix means dividing by its factor.`],
      ["2e3", r`This stops at megajoules, one step too early. From tera the steps down are G, M, then k.`],
    ],
    approach: r`Put in the factor you have, and divide by the factor you want:
$$0.002\text{ TJ} = \frac{0.002 \times 10^{12}}{10^{3}}\text{ kJ} = \frac{2 \times 10^{-3} \times 10^{12}}{10^{3}}\text{ kJ}$$
Then combine the powers of ten.`,
  },
  // Energy
  {
    from: ["2", "kWh"], to: "J", answer: "7.2e6",
    wrong: [
      ["2e3", r`Only the kilo is converted. This is in watt hours, so the hours still need to become seconds.`],
      ["7.2e3", r`Only the hours are converted. This is in kilojoules, because the kilo is still there.`],
      ["1.2e5", r`The hour is multiplied by 60 only once, which gives minutes. A watt is one joule per second, so the time must be in seconds.`],
    ],
    approach: r`Use energy = power × time, with power in watts and time in seconds:
$$2\text{ kWh} = 2 \times 1000\text{ W} \times (60 \times 60)\text{ s}$$`,
  },
];

export const advancedConversions: Quiz = {
  slug: "advanced-conversions",
  title: "Advanced conversions",
  blurb: "Area, volume, speed, density and more, and from one prefix to another.",
  questions: ADVANCED.map(conversionQuestion),
};
