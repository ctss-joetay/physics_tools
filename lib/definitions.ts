/**
 * Terms and definitions for the definition revision flashcards, one list per
 * syllabus, in the order of the department's definition lists (chapter, key
 * term and "Definition 1" columns). Spelling slips were corrected, and a few
 * definitions reworded at the department's request. A chapter with no terms in the list is left out.
 */
export type Card = { term: string; definition: string };
export type Chapter = { name: string; cards: Card[] };
export type Syllabus = { code: string; chapters: Chapter[] };

/** Added to every syllabus's Radioactivity chapter, on top of the lists. */
const RADIOACTIVITY_EXTRAS: Card[] = [
  {
    term: "Spontaneous",
    definition: "unaffected by environmental conditions",
  },
  {
    term: "Random decay",
    definition:
      "unable to predict which nucleus decays next or exactly when",
  },
];

export const SYLLABUSES: Syllabus[] = [
  {
    code: "K323",
    chapters: [
      {
        name: "1. Physical quantities",
        cards: [
          {
            term: "Physical quantity",
            definition:
              "a physical quantity is a quantity that can be measured. It consists of a numerical magnitude and a unit",
          },
          {
            term: "Scalar",
            definition:
              "a physical quantity that have magnitude only",
          },
          {
            term: "Vector",
            definition:
              "a physical quantity that have magnitude AND direction",
          },
        ],
      },
      {
        name: "2. Kinematics",
        cards: [
          {
            term: "Displacement",
            definition:
              "distance in a given direction",
          },
          {
            term: "Velocity",
            definition:
              "change in displacement per unit time",
          },
          {
            term: "Speed",
            definition:
              "change in distance per unit time",
          },
          {
            term: "Acceleration",
            definition:
              "change in velocity per unit time",
          },
          {
            term: "Uniform acceleration",
            definition:
              "constant change in velocity per unit time",
          },
          {
            term: "Average speed",
            definition:
              "total change in distance divided by total time taken",
          },
          {
            term: "Average velocity",
            definition:
              "total change in displacement divided by total time taken",
          },
          {
            term: "Terminal velocity",
            definition:
              "the constant velocity reached when the resistive forces acting on an object balance the driving forces",
          },
        ],
      },
      {
        name: "3. Dynamics",
        cards: [
          {
            term: "Inertia",
            definition:
              "the tendency for an object to resist any change in motion when a force acts on it.",
          },
          {
            term: "Mass",
            definition:
              "a measure of the amount of matter in an object",
          },
          {
            term: "Weight",
            definition:
              "weight is the gravitational force acting on a mass in a gravitational field",
          },
          {
            term: "Gravitational field",
            definition:
              "region of space in which a mass experiences a force due to gravitational attraction",
          },
          {
            term: "Gravitational field strength",
            definition:
              "gravitational force per unit mass placed at that point",
          },
          {
            term: "Newton's first law",
            definition:
              "stationary objects remain stationary unless acted upon by a resultant external force. Objects in motion stay in motion with constant velocity unless acted upon by a resultant external force.",
          },
          {
            term: "Newton's second law",
            definition:
              "when there is a resultant force acting on an object, the acceleration of the object depends on the resultant force and the mass of the object according to F=ma. Direction of acceleration is the same as the direction of the resultant force.",
          },
          {
            term: "Newton's third law",
            definition:
              "when a force by object A exerts a force on object B, object B exerts the same kind of force with same magnitude and opposite direction on object A",
          },
          {
            term: "N",
            definition:
              "1N is the amount of force required to cause an object of 1kg mass to have an acceleration of 1m/s²",
          },
        ],
      },
      {
        name: "4. Turning effect",
        cards: [
          {
            term: "Moment of a force",
            definition:
              "product of a force and the perpendicular distance between the pivot and the line of action of the force",
          },
          {
            term: "Principle of moments",
            definition:
              "when an object is in rotational equilibrium, sum of anticlockwise moments about a pivot/ any point is equal to the sum of clockwise moments about the same pivot/ the same point",
          },
          {
            term: "Centre of mass",
            definition:
              "the point at which weight / gravitational force seems to act",
          },
          {
            term: "Centre of gravity",
            definition:
              "the point at which weight / gravitational force seems to act",
          },
          {
            term: "Stability",
            definition:
              "a measure of an object's ability to return to its original position after it is slightly displaced",
          },
        ],
      },
      {
        name: "5. Pressure",
        cards: [
          {
            term: "Pressure",
            definition:
              "force acting per unit area",
          },
          {
            term: "Pascal's Law / Principle",
            definition:
              "Pressure applied to an enclosed liquid is transmitted to all other parts of the liquid undiminished.",
          },
          {
            term: "Density",
            definition:
              "mass per unit volume of an object",
          },
          {
            term: "Pa",
            definition:
              "1Pa of pressure is applied when a force of 1N is exerted on an area of 1m²",
          },
        ],
      },
      {
        name: "6. Energy",
        cards: [
          {
            term: "Conservation of energy",
            definition:
              "energy cannot be created or destroyed, energy can be transferred from one store to another. total energy of an isolated system is constant",
          },
          {
            term: "Work done",
            definition:
              "transfer of energy from one store to another store",
          },
          {
            term: "Power",
            definition:
              "rate at which work is done",
          },
          {
            term: "J",
            definition:
              "1J of work is done on an object when 1N of force is applied on it for a distance of 1m in the direction of the force",
          },
          {
            term: "W",
            definition:
              "1W of power is produced when 1J of energy is transferred from one store to another in 1s.",
          },
          {
            term: "kWh",
            definition:
              "1kWh is the amount of energy transferred when an appliance with power rating 1kW is used for 1h",
          },
        ],
      },
      {
        name: "7. KPMOM",
        cards: [
          {
            term: "Gas pressure",
            definition:
              "the average force exerted by particles per unit area of a surface",
          },
        ],
      },
      {
        name: "8. Thermal processes",
        cards: [
          {
            term: "Thermal equilibrium",
            definition:
              "thermal equilibrium between objects is achieved when the temperatures of the objects are equal. When there is thermal equilibrium, there is no net energy transfer between the objects.",
          },
          {
            term: "Radiation",
            definition:
              "the process of energy transfer by electromagnetic waves",
          },
          {
            term: "Convection",
            definition:
              "is a process of energy transfer by means of convection currents of a fluid (liquid or gas), due to a difference in density",
          },
          {
            term: "Conduction",
            definition:
              "a process of energy transfer where energy is transferred through the passing on of vibrational motion from one particle to another when they collide",
          },
        ],
      },
      {
        name: "9. Thermal properties",
        cards: [
          {
            term: "Internal energy",
            definition:
              "internal energy is a store which is equal to the sum of the total kinetic energy associated with the random motion of particles and the total potential energy between the particles in the system",
          },
          {
            term: "Heat capacity",
            definition:
              "change in amount of an object's internal energy per unit change in temperature",
          },
          {
            term: "Specific heat capacity",
            definition:
              "change in amount of an object's internal energy per unit mass for each unit change in temperature",
          },
          {
            term: "Latent heat",
            definition:
              "energy released or absorbed to change the state of a substance at constant temperature",
          },
          {
            term: "Latent heat of fusion",
            definition:
              "amount of energy transferred to change a substance between the solid and liquid states at constant temperature",
          },
          {
            term: "Specific latent heat of fusion",
            definition:
              "amount of energy transferred per unit mass of a substance to change a substance between the solid and liquid states at constant temperature",
          },
          {
            term: "Latent heat of vaporisation",
            definition:
              "amount of energy transferred to change a substance between the liquid and gaseous states at constant temperature",
          },
          {
            term: "Specific latent heat of vaporisation",
            definition:
              "amount of energy transferred per unit mass of a substance to change a substance between the liquid and gaseous states at constant temperature",
          },
        ],
      },
      {
        name: "10. General wave properties",
        cards: [
          {
            term: "Wave motion",
            definition:
              "wave motion is a means by which energy is transferred without the transfer of matter",
          },
          {
            term: "Speed of a wave",
            definition:
              "distance travelled by a wave per unit time",
          },
          {
            term: "Frequency",
            definition:
              "number of oscillations completed per unit time",
          },
          {
            term: "Period",
            definition:
              "time for a point on the wave to complete one oscillation",
          },
          {
            term: "Wavelength",
            definition:
              "distance between two successive crests",
          },
          {
            term: "Amplitude",
            definition:
              "maximum displacement of a point on a wave from its rest/equilibrium position",
          },
          {
            term: "Transverse waves",
            definition:
              "are waves in which the oscillations are perpendicular to the direction of wave travel",
          },
          {
            term: "Longitudinal waves",
            definition:
              "are waves in which the oscillations are parallel to the direction of wave travel",
          },
          {
            term: "Wavefront",
            definition:
              "a line that joins all adjacent points on the wave that are in phase",
          },
          {
            term: "Ultrasound",
            definition:
              "sound waves with frequencies that are above the human hearing range",
          },
          {
            term: "Infrasound",
            definition:
              "sound waves with frequencies that are below the human hearing range",
          },
        ],
      },
      {
        name: "11. EM waves",
        cards: [
          {
            term: "Electromagnetic waves",
            definition:
              "all electromagnetic waves are transverse waves that travel with the same speed in vacuum",
          },
        ],
      },
      {
        name: "12. Light",
        cards: [
          {
            term: "Refractive index",
            definition:
              "Ratio of the speed of light in a vacuum to the speed of light in a medium",
          },
          {
            term: "Critical angle",
            definition:
              "the angle of incidence that causes the angle of refraction to be 90 degrees.",
          },
          {
            term: "Total internal reflection",
            definition:
              "when light moves from a medium of higher refractive index to lower refractive index and the angle of incidence is greater than the critical angle, the light ray is reflected back into the medium of higher refractive index",
          },
          {
            term: "Focal point",
            definition:
              "the point of the principal axis where all the rays parallel to the principal axis meet after passing through the lens",
          },
          {
            term: "Focal length",
            definition:
              "the distance between the optical centre and the principal focus point",
          },
        ],
      },
      {
        name: "13. Static electricity",
        cards: [
          {
            term: "Electric field",
            definition:
              "region where a charge experiences a force",
          },
        ],
      },
      {
        name: "14. COE",
        cards: [
          {
            term: "Current",
            definition:
              "rate of flow of charge",
          },
          {
            term: "A",
            definition:
              "1A is the current when 1 Coulomb of charge passes a point in a circuit in 1 second.",
          },
          {
            term: "Potential difference",
            definition:
              "work done per unit charge in driving charges across an electrical component",
          },
          {
            term: "V",
            definition:
              "1V is the potential difference when 1 J of work is done to push 1 coulomb of charge across a component in a circuit",
          },
          {
            term: "Electromotive force",
            definition:
              "work done per unit charge in driving charges across a whole circuit",
          },
          {
            term: "Resistance",
            definition:
              "ratio of potential difference across a circuit component to the current flowing through it",
          },
        ],
      },
      {
        name: "15. DC Circuits",
        cards: [
          {
            term: "Potential divider",
            definition:
              "a potential divider is a voltage divider which makes use of the voltage drop across resistors in series to divide voltage",
          },
        ],
      },
      {
        name: "17. Magnetism",
        cards: [
          {
            term: "Magnetic Field",
            definition:
              "region of space where a magnetic pole/object experiences a force",
          },
        ],
      },
      {
        name: "19. Electromagnetic Induction",
        cards: [
          {
            term: "Faraday's Law of Electromagnetic Induction",
            definition:
              "Magnitude of the induced e.m.f. in a circuit is directly proportional to the rate of change of magnetic flux in the circuit.",
          },
          {
            term: "Lenz's Law",
            definition:
              "Direction of the induced e.m.f. (and hence, the induced current) is such that its magnetic effect opposes the change producing it",
          },
          {
            term: "Magnetic Flux",
            definition:
              "the total magnetic field passing through a given area",
          },
          {
            term: "Transformer",
            definition:
              "A device that can change a high alternating voltage into a low alternating voltage, or vice versa",
          },
        ],
      },
      {
        name: "20. Radioactivity",
        cards: [
          {
            term: "Proton number",
            definition:
              "Number of protons in an atom",
          },
          {
            term: "Nucleon number",
            definition:
              "Number of protons and neutrons in the nucleus of an atom",
          },
          {
            term: "Isotopes",
            definition:
              "Atoms of the same element that have the same number of protons but different number of neutrons.",
          },
          {
            term: "Nuclear decay",
            definition:
              "Random and spontaneous process where an unstable nucleus loses energy through emission of electromagnetic radiation or particle(s)",
          },
          {
            term: "Ionising radiation",
            definition:
              "Radiation with high energies that can knock off electrons from atoms to form ions",
          },
          {
            term: "Background radiation",
            definition:
              "nuclear radiation in an environment where no radioactive source has been deliberately introduced",
          },
          {
            term: "Half-life",
            definition:
              "Time taken for half the original number of radioactive nuclei to decay.",
          },
          {
            term: "Nuclear fission",
            definition:
              "Reaction where a heavier nucleus breaks apart to form two smaller nuclei, along with the release of energy",
          },
          {
            term: "Nuclear fusion",
            definition:
              "Reaction where two lighter nuclei combine to form a heavier nucleus, along with the release of energy",
          },
          ...RADIOACTIVITY_EXTRAS,
        ],
      },
    ],
  },
  {
    code: "K326",
    chapters: [
      {
        name: "1. Physical quantities",
        cards: [
          {
            term: "Physical quantity",
            definition:
              "a physical quantity is a quantity that can be measured. It consists of a numerical magnitude and a unit",
          },
          {
            term: "Scalar",
            definition:
              "a physical quantity that have magnitude only",
          },
          {
            term: "Vector",
            definition:
              "a physical quantity that have magnitude AND direction",
          },
        ],
      },
      {
        name: "2. Kinematics",
        cards: [
          {
            term: "Displacement",
            definition:
              "distance in a given direction",
          },
          {
            term: "Velocity",
            definition:
              "change in displacement per unit time",
          },
          {
            term: "Speed",
            definition:
              "change in distance per unit time",
          },
          {
            term: "Acceleration",
            definition:
              "change in velocity per unit time",
          },
          {
            term: "Uniform acceleration",
            definition:
              "constant change in velocity per unit time",
          },
          {
            term: "Average speed",
            definition:
              "total change in distance divided by total time taken",
          },
          {
            term: "Average velocity",
            definition:
              "total change in displacement divided by total time taken",
          },
          {
            term: "Terminal velocity",
            definition:
              "the constant velocity reached when the resistive forces acting on an object balance the driving forces",
          },
        ],
      },
      {
        name: "3. Dynamics",
        cards: [
          {
            term: "Inertia",
            definition:
              "the tendency for an object to resist any change in motion when a force acts on it.",
          },
          {
            term: "Mass",
            definition:
              "a measure of the amount of matter in an object",
          },
          {
            term: "Weight",
            definition:
              "weight is the gravitational force acting on a mass in a gravitational field",
          },
          {
            term: "Gravitational field",
            definition:
              "region of space in which a mass experiences a force due to gravitational attraction",
          },
          {
            term: "Gravitational field strength",
            definition:
              "gravitational force per unit mass placed at that point",
          },
          {
            term: "Newton's first law",
            definition:
              "stationary objects remain stationary unless acted upon by a resultant external force. Objects in motion stay in motion with constant velocity unless acted upon by a resultant external force.",
          },
          {
            term: "Newton's second law",
            definition:
              "when there is a resultant force acting on an object, the acceleration of the object depends on the resultant force and the mass of the object according to F=ma. Direction of acceleration is the same as the direction of the resultant force.",
          },
          {
            term: "Newton's third law",
            definition:
              "when a force by object A exerts a force on object B, object B exerts the same kind of force with same magnitude and opposite direction on object A",
          },
          {
            term: "N",
            definition:
              "1N is the amount of force required to cause an object of 1kg mass to have an acceleration of 1m/s²",
          },
        ],
      },
      {
        name: "4. Turning effect",
        cards: [
          {
            term: "Moment of a force",
            definition:
              "product of a force and the perpendicular distance between the pivot and the line of action of the force",
          },
          {
            term: "Principle of moments",
            definition:
              "when an object is in rotational equilibrium, sum of anticlockwise moments about a pivot/ any point is equal to the sum of clockwise moments about the same pivot/ the same point",
          },
          {
            term: "Centre of mass",
            definition:
              "the point at which weight / gravitational force seems to act",
          },
          {
            term: "Centre of gravity",
            definition:
              "the point at which weight / gravitational force seems to act",
          },
        ],
      },
      {
        name: "5. Pressure",
        cards: [
          {
            term: "Pressure",
            definition:
              "force acting per unit area",
          },
          {
            term: "Density",
            definition:
              "mass per unit volume of an object",
          },
          {
            term: "Pa",
            definition:
              "1Pa of pressure is applied when a force of 1N is exerted on an area of 1m²",
          },
        ],
      },
      {
        name: "6. Energy",
        cards: [
          {
            term: "Conservation of energy",
            definition:
              "energy cannot be created or destroyed, energy can be transferred from one store to another. total energy of an isolated system is constant",
          },
          {
            term: "Work done",
            definition:
              "transfer of energy from one store to another store",
          },
          {
            term: "Power",
            definition:
              "rate at which work is done",
          },
          {
            term: "J",
            definition:
              "1J of work is done on an object when 1N of force is applied on it for a distance of 1m in the direction of the force",
          },
          {
            term: "W",
            definition:
              "1W of power is produced when 1J of energy is transferred from one store to another in 1s.",
          },
          {
            term: "kWh",
            definition:
              "1kWh is the amount of energy transferred when an appliance with power rating 1kW is used for 1h",
          },
        ],
      },
      {
        name: "7. KPMOM",
        cards: [
          {
            term: "Gas pressure",
            definition:
              "the average force exerted by particles per unit area of a surface",
          },
          {
            term: "Internal energy",
            definition:
              "internal energy is a store which is equal to the sum of the total kinetic energy associated with the random motion of particles and the total potential energy between the particles in the system",
          },
        ],
      },
      {
        name: "8. Thermal processes",
        cards: [
          {
            term: "Thermal equilibrium",
            definition:
              "thermal equilibrium between objects is achieved when the temperatures of the objects are equal. When there is thermal equilibrium, there is no net energy transfer between the objects.",
          },
          {
            term: "Radiation",
            definition:
              "the process of energy transfer by electromagnetic waves",
          },
          {
            term: "Convection",
            definition:
              "is a process of energy transfer by means of convection currents of a fluid (liquid or gas), due to a difference in density",
          },
          {
            term: "Conduction",
            definition:
              "a process of energy transfer where energy is transferred through the passing on of vibrational motion from one particle to another when they collide",
          },
        ],
      },
      {
        name: "10. General wave properties",
        cards: [
          {
            term: "Wave motion",
            definition:
              "wave motion is a means by which energy is transferred without the transfer of matter",
          },
          {
            term: "Speed of a wave",
            definition:
              "distance travelled by a wave per unit time",
          },
          {
            term: "Frequency",
            definition:
              "number of oscillations completed per unit time",
          },
          {
            term: "Period",
            definition:
              "time for a point on the wave to complete one oscillation",
          },
          {
            term: "Wavelength",
            definition:
              "distance between two successive crests",
          },
          {
            term: "Amplitude",
            definition:
              "maximum displacement of a point on a wave from its rest/equilibrium position",
          },
          {
            term: "Transverse waves",
            definition:
              "are waves in which the oscillations are perpendicular to the direction of wave travel",
          },
          {
            term: "Longitudinal waves",
            definition:
              "are waves in which the oscillations are parallel to the direction of wave travel",
          },
          {
            term: "Wavefront",
            definition:
              "a line that joins all adjacent points on the wave that are in phase",
          },
          {
            term: "Ultrasound",
            definition:
              "sound waves with frequencies that are above the human hearing range",
          },
          {
            term: "Infrasound",
            definition:
              "sound waves with frequencies that are below the human hearing range",
          },
        ],
      },
      {
        name: "11. EM waves",
        cards: [
          {
            term: "Electromagnetic waves",
            definition:
              "all electromagnetic waves are transverse waves that travel with the same speed in vacuum",
          },
        ],
      },
      {
        name: "12. Light",
        cards: [
          {
            term: "Refractive index",
            definition:
              "Ratio of the speed of light in a vacuum to the speed of light in a medium",
          },
          {
            term: "Focal point",
            definition:
              "the point of the principal axis where all the rays parallel to the principal axis meet after passing through the lens",
          },
          {
            term: "Focal length",
            definition:
              "the distance between the optical centre and the principal focus point",
          },
        ],
      },
      {
        name: "13. Static electricity",
        cards: [
          {
            term: "Electric field",
            definition:
              "region where a charge experiences a force",
          },
        ],
      },
      {
        name: "14. COE",
        cards: [
          {
            term: "Current",
            definition:
              "rate of flow of charge",
          },
          {
            term: "A",
            definition:
              "1A is the current when 1 Coulomb of charge passes a point in a circuit in 1 second.",
          },
          {
            term: "Potential difference",
            definition:
              "work done per unit charge in driving charges across an electrical component",
          },
          {
            term: "V",
            definition:
              "1V is the potential difference when 1 J of work is done to push 1 coulomb of charge across a component in a circuit",
          },
          {
            term: "Electromotive force",
            definition:
              "work done per unit charge in driving charges across a whole circuit",
          },
          {
            term: "Resistance",
            definition:
              "ratio of potential difference across a circuit component to the current flowing through it",
          },
        ],
      },
      {
        name: "17. Magnetism",
        cards: [
          {
            term: "Magnetic Field",
            definition:
              "region of space where a magnetic pole/object experiences a force",
          },
        ],
      },
      {
        name: "20. Radioactivity",
        cards: [
          {
            term: "Proton number",
            definition:
              "Number of protons in an atom",
          },
          {
            term: "Nucleon number",
            definition:
              "Number of protons and neutrons in the nucleus of an atom",
          },
          {
            term: "Isotopes",
            definition:
              "Atoms of the same element that have the same number of protons but different number of neutrons.",
          },
          {
            term: "Nuclear decay",
            definition:
              "Random and spontaneous process where an unstable nucleus loses energy through emission of electromagnetic radiation or particle(s)",
          },
          {
            term: "Ionising radiation",
            definition:
              "Radiation with high energies that can knock off electrons from atoms to form ions",
          },
          {
            term: "Background radiation",
            definition:
              "nuclear radiation in an environment where no radioactive source has been deliberately introduced",
          },
          {
            term: "Half-life",
            definition:
              "Time taken for half the original number of radioactive nuclei to decay.",
          },
          {
            term: "Nuclear fission",
            definition:
              "Reaction where a heavier nucleus breaks apart to form two smaller nuclei, along with the release of energy",
          },
          {
            term: "Nuclear fusion",
            definition:
              "Reaction where two lighter nuclei combine to form a heavier nucleus, along with the release of energy",
          },
          ...RADIOACTIVITY_EXTRAS,
        ],
      },
    ],
  },
  {
    code: "K223",
    chapters: [
      {
        name: "1. Physical quantities",
        cards: [
          {
            term: "Physical quantity",
            definition:
              "a physical quantity is a quantity that can be measured. It consists of a numerical magnitude and a unit",
          },
          {
            term: "Scalar",
            definition:
              "a physical quantity that have magnitude only",
          },
          {
            term: "Vector",
            definition:
              "a physical quantity that have magnitude AND direction",
          },
        ],
      },
      {
        name: "2. Kinematics",
        cards: [
          {
            term: "Displacement",
            definition:
              "distance in a given direction",
          },
          {
            term: "Velocity",
            definition:
              "change in displacement per unit time",
          },
          {
            term: "Speed",
            definition:
              "change in distance per unit time",
          },
          {
            term: "Acceleration",
            definition:
              "change in velocity per unit time",
          },
          {
            term: "Uniform acceleration",
            definition:
              "constant change in velocity per unit time",
          },
          {
            term: "Average speed",
            definition:
              "total change in distance divided by total time taken",
          },
        ],
      },
      {
        name: "3. Force and pressure",
        cards: [
          {
            term: "Mass",
            definition:
              "a measure of the amount of matter in an object",
          },
          {
            term: "Weight",
            definition:
              "weight is the gravitational force acting on a mass in a gravitational field",
          },
          {
            term: "Gravitational field",
            definition:
              "region of space in which a mass experiences a force due to gravitational attraction",
          },
          {
            term: "Gravitational field strength",
            definition:
              "gravitational force per unit mass placed at that point",
          },
          {
            term: "Pressure",
            definition:
              "force acting per unit area",
          },
          {
            term: "Density",
            definition:
              "mass per unit volume of an object",
          },
          {
            term: "Pa",
            definition:
              "1Pa of pressure is applied when a force of 1N is exerted on an area of 1m²",
          },
        ],
      },
      {
        name: "4. Dynamics",
        cards: [
          {
            term: "Newton's first law",
            definition:
              "stationary objects remain stationary unless acted upon by a resultant external force. Objects in motion stay in motion with constant velocity unless acted upon by a resultant external force.",
          },
          {
            term: "Newton's second law",
            definition:
              "when there is a resultant force acting on an object, the acceleration of the object depends on the resultant force and the mass of the object according to F=ma. Direction of acceleration is the same as the direction of the resultant force.",
          },
          {
            term: "Newton's third law",
            definition:
              "when a force by object A exerts a force on object B, object B exerts the same kind of force with same magnitude and opposite direction on object A",
          },
          {
            term: "N",
            definition:
              "1N is the amount of force required to cause an object of 1kg mass to have an acceleration of 1m/s²",
          },
        ],
      },
      {
        name: "5. Energy",
        cards: [
          {
            term: "Conservation of energy",
            definition:
              "energy cannot be created or destroyed, energy can be transferred from one store to another. total energy of an isolated system is constant",
          },
          {
            term: "Work done",
            definition:
              "transfer of energy from one store to another store",
          },
          {
            term: "Power",
            definition:
              "rate at which work is done",
          },
          {
            term: "J",
            definition:
              "1J of work is done on an object when 1N of force is applied on it for a distance of 1m in the direction of the force",
          },
          {
            term: "W",
            definition:
              "1W of power is produced when 1J of energy is transferred from one store to another in 1s.",
          },
        ],
      },
      {
        name: "6. KPMOM",
        cards: [
          {
            term: "Internal energy",
            definition:
              "internal energy is a store which is equal to the sum of the total kinetic energy associated with the random motion of particles and the total potential energy between the particles in the system",
          },
          {
            term: "Temperature",
            definition:
              "A measure of the average kinetic energy of particles in a system",
          },
        ],
      },
      {
        name: "7. Thermal processes",
        cards: [
          {
            term: "Thermal equilibrium",
            definition:
              "thermal equilibrium between objects is achieved when the temperatures of the objects are equal. When there is thermal equilibrium, there is no net energy transfer between the objects.",
          },
          {
            term: "Radiation",
            definition:
              "the process of energy transfer by electromagnetic waves/infrared waves",
          },
          {
            term: "Convection",
            definition:
              "is a process of energy transfer by means of convection currents of a fluid (liquid or gas), due to a difference in density",
          },
          {
            term: "Conduction",
            definition:
              "a process of energy transfer where energy is transferred through the passing on of vibrational motion/energy from one particle to another when they collide",
          },
        ],
      },
      {
        name: "8. General wave properties",
        cards: [
          {
            term: "Wave motion",
            definition:
              "wave motion is a means by which energy is transferred without the transfer of matter",
          },
          {
            term: "Speed of a wave",
            definition:
              "distance travelled by a wave per unit time",
          },
          {
            term: "Frequency",
            definition:
              "number of oscillations completed per unit time",
          },
          {
            term: "Period",
            definition:
              "time for a point on the wave to complete one oscillation",
          },
          {
            term: "Wavelength",
            definition:
              "distance between two successive crests",
          },
          {
            term: "Amplitude",
            definition:
              "maximum displacement of a point on a wave from its rest/equilibrium position",
          },
          {
            term: "Transverse waves",
            definition:
              "are waves in which the oscillations are perpendicular to the direction of wave travel",
          },
          {
            term: "Longitudinal waves",
            definition:
              "are waves in which the oscillations are parallel to the direction of wave travel",
          },
          {
            term: "Wavefront",
            definition:
              "a line that joins all adjacent points on the wave that are in phase",
          },
        ],
      },
      {
        name: "9. EM waves",
        cards: [
          {
            term: "Electromagnetic waves",
            definition:
              "all electromagnetic waves are transverse waves that travel with the same speed in vacuum",
          },
        ],
      },
      {
        name: "10. Electric Charge and current of electricity",
        cards: [
          {
            term: "Electric field",
            definition:
              "region where a charge experiences a force",
          },
          {
            term: "Current",
            definition:
              "rate of flow of charge",
          },
          {
            term: "A",
            definition:
              "1A is the current when 1 Coulomb of charge passes a point in a circuit in 1 second.",
          },
          {
            term: "Potential difference",
            definition:
              "work done per unit charge in driving charges across an electrical component",
          },
          {
            term: "V",
            definition:
              "1V is the potential difference when 1 J of work is done to push 1 coulomb of charge across a component in a circuit",
          },
          {
            term: "Electromotive force",
            definition:
              "work done per unit charge in driving charges across a whole circuit",
          },
          {
            term: "Resistance",
            definition:
              "ratio of potential difference across a circuit component to the current flowing through it",
          },
        ],
      },
      {
        name: "12. Practical electricity",
        cards: [
          {
            term: "kWh",
            definition:
              "1kWh is the amount of energy transferred when an appliance with power rating 1kW is used for 1h",
          },
          {
            term: "Live",
            definition:
              "carries high voltage and current (brown)",
          },
          {
            term: "Neutral",
            definition:
              "completes the path for current to flow through appliances in the electrical circuit (blue)",
          },
          {
            term: "Earth",
            definition:
              "safety wire that is needed to earth appliances with a metal case. (yellow-green striped)",
          },
        ],
      },
      {
        name: "20. Radioactivity",
        cards: [
          {
            term: "Proton number",
            definition:
              "Number of protons in an atom",
          },
          {
            term: "Nucleon number",
            definition:
              "Number of protons and neutrons in the nucleus of an atom",
          },
          {
            term: "Isotopes",
            definition:
              "Atoms of the same element that have the same number of protons but different number of neutrons.",
          },
          {
            term: "Nuclear decay",
            definition:
              "Random and spontaneous process where an unstable nucleus loses energy through emission of electromagnetic radiation or particle(s)",
          },
          {
            term: "Ionising radiation",
            definition:
              "Radiation with high energies that can knock off electrons from atoms to form ions",
          },
          {
            term: "Background radiation",
            definition:
              "nuclear radiation in an environment where no radioactive source has been deliberately introduced",
          },
          {
            term: "Half-life",
            definition:
              "Time taken for half the original number of radioactive nuclei to decay.",
          },
          {
            term: "Nuclear fission",
            definition:
              "Reaction where a heavier nucleus breaks apart to form two smaller nuclei, along with the release of energy",
          },
          {
            term: "Nuclear fusion",
            definition:
              "Reaction where two lighter nuclei combine to form a heavier nucleus, along with the release of energy",
          },
          ...RADIOACTIVITY_EXTRAS,
        ],
      },
    ],
  },
];
