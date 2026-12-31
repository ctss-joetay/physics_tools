import { conversionQuestion, type Conversion } from "./conversion";
import type { Quiz } from "./types";

const r = String.raw;

export const ADVANCED: Conversion[] = [
  // Area
  {
    from: ["5", "m²"], to: "cm²", answer: "50000",
    wrong: [
      ["500", r`An area needs the factor squared.`],
      ["0.0005", r`Smaller unit, so the number goes up.`],
      ["5000000", r`That cubes the factor. Area is squared.`],
    ],
    approach: r`$$5\text{ m}^2 = 5 \times (100\text{ cm})^2$$`,
  },
  {
    from: ["300", "mm²"], to: "cm²", answer: "3",
    wrong: [
      ["30", r`An area needs the factor squared.`],
      ["30000", r`Bigger unit, so the number goes down.`],
      ["0.3", r`That cubes the factor. Area is squared.`],
    ],
    approach: r`$$1\text{ cm}^2 = (10\text{ mm})^2$$Divide 300 by this factor.`,
  },
  {
    from: ["25", "cm²"], to: "m²", answer: "0.0025",
    wrong: [
      ["0.25", r`An area needs the factor squared.`],
      ["250000", r`Bigger unit, so the number goes down.`],
      ["0.000025", r`That cubes the factor. Area is squared.`],
    ],
    approach: r`$$25\text{ cm}^2 = 25 \times (10^{-2}\text{ m})^2$$`,
  },
  {
    from: ["2", "km²"], to: "m²", answer: "2e6",
    wrong: [
      ["2e3", r`An area needs the factor squared.`],
      ["4e6", r`Square the unit only, not the 2.`],
      ["2e9", r`That cubes the factor. Area is squared.`],
    ],
    approach: r`$$2\text{ km}^2 = 2 \times (10^{3}\text{ m})^2$$`,
  },
  // Volume
  {
    from: ["4", "m³"], to: "cm³", answer: "4e6",
    wrong: [
      ["4e2", r`A volume needs the factor cubed.`],
      ["4e4", r`That squares the factor. Volume is cubed.`],
      ["4e-6", r`Smaller unit, so the number goes up.`],
    ],
    approach: r`$$4\text{ m}^3 = 4 \times (10^{2}\text{ cm})^3$$`,
  },
  {
    from: ["250", "cm³"], to: "m³", answer: "2.5e-4",
    wrong: [
      ["2.5", r`A volume needs the factor cubed.`],
      ["2.5e-2", r`That squares the factor. Volume is cubed.`],
      ["2.5e8", r`Bigger unit, so the number goes down.`],
    ],
    approach: r`$$250\text{ cm}^3 = 250 \times (10^{-2}\text{ m})^3$$`,
  },
  {
    from: ["6000", "mm³"], to: "cm³", answer: "6",
    wrong: [
      ["600", r`A volume needs the factor cubed.`],
      ["60", r`That squares the factor. Volume is cubed.`],
      ["6000000", r`Bigger unit, so the number goes down.`],
    ],
    approach: r`$$1\text{ cm}^3 = (10\text{ mm})^3$$Divide 6000 by this factor.`,
  },
  {
    from: ["2", "dm³"], to: "m³", answer: "0.002",
    wrong: [
      ["0.2", r`A volume needs the factor cubed.`],
      ["0.02", r`That squares the factor. Volume is cubed.`],
      ["2000", r`Bigger unit, so the number goes down.`],
    ],
    approach: r`$$2\text{ dm}^3 = 2 \times (10^{-1}\text{ m})^3$$`,
  },
  // Speed
  {
    from: ["72", "km/h"], to: "m/s", answer: "20",
    wrong: [
      ["259.2", r`That multiplies by 3.6. Divide instead.`],
      ["1200", r`That is in m/min. One hour is 3600 s.`],
      ["0.02", r`That is in km/s. Convert km to m too.`],
    ],
    approach: r`$$72\text{ km/h} = \frac{72 \times 1000\text{ m}}{60 \times 60\text{ s}}$$`,
  },
  {
    from: ["18", "m/s"], to: "km/h", answer: "64.8",
    wrong: [
      ["5", r`That divides by 3.6. Multiply instead.`],
      ["1.08", r`That is in km/min. One hour is 3600 s.`],
      ["64800", r`That is in m/h. Convert m to km too.`],
    ],
    approach: r`$$18\text{ m/s} = \frac{18 \times 60 \times 60}{1000}\text{ km/h}$$`,
  },
  {
    from: ["3.6", "km/min"], to: "m/s", answer: "60",
    wrong: [
      ["3600", r`That is in m/min. Convert min to s too.`],
      ["1", r`That divides by 3600. A minute is 60 s.`],
      ["216000", r`That multiplies by 60. Divide instead.`],
    ],
    approach: r`$$3.6\text{ km/min} = \frac{3.6 \times 1000\text{ m}}{60\text{ s}}$$`,
  },
  // Density
  {
    from: ["2.7", "g/cm³"], to: "kg/m³", answer: "2700",
    wrong: [
      ["0.0027", r`That converts g only. Convert $\text{cm}^3$ too.`],
      ["2700000", r`That converts $\text{cm}^3$ only. Convert g too.`],
      ["0.27", r`A volume needs the factor cubed.`],
    ],
    approach: r`$$2.7\text{ g/cm}^3 = \frac{2.7 \times 10^{-3}\text{ kg}}{(10^{-2}\text{ m})^3}$$`,
  },
  {
    from: ["800", "kg/m³"], to: "g/cm³", answer: "0.8",
    wrong: [
      ["800000", r`That converts kg only. Convert $\text{m}^3$ too.`],
      ["0.0008", r`That converts $\text{m}^3$ only. Convert kg too.`],
      ["8000", r`A volume needs the factor cubed.`],
    ],
    approach: r`$$800\text{ kg/m}^3 = \frac{800 \times 10^{3}\text{ g}}{(10^{2}\text{ cm})^3}$$`,
  },
  // Pressure
  {
    from: ["5", "N/cm²"], to: "Pa", answer: "50000",
    wrong: [
      ["0.0005", r`The area is on the bottom, so divide by it.`],
      ["500", r`An area needs the factor squared.`],
      ["5000000", r`That cubes the factor. Area is squared.`],
    ],
    approach: r`$$5\text{ N/cm}^2 = \frac{5\text{ N}}{(10^{-2}\text{ m})^2}$$`,
  },
  // One prefix to another
  {
    from: ["0.4", "km"], to: "cm", answer: "40000",
    wrong: [
      ["400", r`That is in m.`],
      ["4000", r`That is in dm.`],
      ["4", r`Going from m to cm, multiply by 100.`],
    ],
    approach: r`$$0.4\text{ km} = 0.4 \times 1000 \times 100\text{ cm}$$`,
  },
  {
    from: ["6500", "µA"], to: "mA", answer: "6.5",
    wrong: [
      ["6500000", r`Bigger unit, so the number goes down.`],
      ["0.0065", r`That is in A.`],
      ["65", r`Micro to milli is $10^{3}$, not 100.`],
    ],
    approach: r`$$6500\ \mu\text{A} = \frac{6500 \times 10^{-6}}{10^{-3}}\text{ mA}$$`,
  },
  {
    from: ["3", "GW"], to: "MW", answer: "3000",
    wrong: [
      ["0.003", r`Smaller unit, so the number goes up.`],
      ["3e9", r`That is in W.`],
      ["3e15", r`Divide by the second factor, not multiply.`],
    ],
    approach: r`$$3\text{ GW} = \frac{3 \times 10^{9}}{10^{6}}\text{ MW}$$`,
  },
  {
    from: ["750", "nm"], to: "µm", answer: "0.75",
    wrong: [
      ["750000", r`Bigger unit, so the number goes down.`],
      ["7.5e-7", r`That is in m.`],
      ["7.5e-13", r`Divide by the second factor, not multiply.`],
    ],
    approach: r`$$750\text{ nm} = \frac{750 \times 10^{-9}}{10^{-6}}\ \mu\text{m}$$`,
  },
  {
    from: ["50000", "mg"], to: "kg", answer: "0.05",
    wrong: [
      ["50", r`That is in g.`],
      ["5e10", r`Bigger unit, so the number goes down.`],
      ["0.00005", r`That treats mg as micrograms.`],
    ],
    approach: r`$$50\,000\text{ mg} = \frac{50\,000 \times 10^{-3}}{10^{3}}\text{ kg}$$`,
  },
  {
    from: ["0.002", "TJ"], to: "kJ", answer: "2e6",
    wrong: [
      ["2e9", r`That is in J.`],
      ["2e12", r`Divide by the second factor, not multiply.`],
      ["2e3", r`That is in MJ.`],
    ],
    approach: r`$$0.002\text{ TJ} = \frac{0.002 \times 10^{12}}{10^{3}}\text{ kJ}$$`,
  },
  // Energy
  {
    from: ["2", "kWh"], to: "J", answer: "7.2e6",
    wrong: [
      ["2e3", r`That is in W h. Convert h to s too.`],
      ["7.2e3", r`That is in kJ. Convert kW to W too.`],
      ["1.2e5", r`That uses 60 s. One hour is 3600 s.`],
    ],
    approach: r`$$2\text{ kWh} = 2 \times 1000\text{ W} \times 3600\text{ s}$$`,
  },
];

export const advancedConversions: Quiz = {
  slug: "advanced-conversions",
  title: "Advanced conversions",
  blurb: "Area, volume, speed, density and more, and from one prefix to another.",
  questions: ADVANCED.map(conversionQuestion),
};
