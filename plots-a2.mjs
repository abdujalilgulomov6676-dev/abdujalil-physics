// Original, idealised teaching plots generated from the stated models.
// These curves illustrate relationships; they are not experimental measurements.
const sample = (fn, min, max, steps = 100) => Array.from({ length: steps + 1 }, (_, i) => {
  const x = min + (max - min) * i / steps;
  return [Number(x.toFixed(12)), Number(fn(x).toFixed(12))];
});

export const plotsA2 = [
  {
    id: 'a2-circular-acceleration',
    chapter: 'circular-motion',
    title: 'Centripetal acceleration and angular speed',
    summary: 'An ideal model at fixed radius r. Both axes are ratios, with a₀ = rω₀².',
    readGraph: 'Doubling angular speed makes centripetal acceleration four times as large. The curve passes through the origin.',
    formula: 'a = rω²; a/a₀ = (ω/ω₀)²',
    x: { label: 'Angular speed ω/ω₀', min: 0, max: 3, ticks: [0, 1, 2, 3] },
    y: { label: 'Acceleration a/a₀', min: 0, max: 9, ticks: [0, 1, 4, 9] },
    series: [{ label: 'Fixed radius', points: sample(u => u * u, 0, 3, 90), style: 'solid', color: 'primary' }],
    markers: [{ x: 2, y: 4, label: '2ω₀ → 4a₀', dx: 12, dy: -12 }]
  },
  {
    id: 'a2-gravity-field',
    chapter: 'gravitational-fields',
    title: 'Gravitational field outside a sphere',
    summary: 'An ideal spherical mass M of radius R. Here gR = GM/R²; the graph covers only points on or outside the surface.',
    readGraph: 'At twice the distance from the centre, field strength is one quarter of its surface value. The field approaches zero as distance increases.',
    formula: 'g = GM/r²; g/gR = (R/r)²',
    x: { label: 'Distance from centre r/R', min: 1, max: 5, ticks: [1, 2, 3, 4, 5] },
    y: { label: 'Field strength g/gR', min: 0, max: 1, ticks: [0, 0.25, 0.5, 0.75, 1] },
    series: [{ label: 'Inverse-square field', points: sample(u => 1 / (u * u), 1, 5, 120), style: 'solid', color: 'primary' }],
    markers: [{ x: 2, y: 0.25, label: '2R → gR/4', dx: 12, dy: -12 }]
  },
  {
    id: 'a2-gravity-potential',
    chapter: 'gravitational-fields',
    title: 'Gravitational potential and distance',
    summary: 'An ideal spherical mass, for r ≥ R. Potential is zero at infinity; the positive reference magnitude is φ₀ = GM/R.',
    readGraph: 'Potential is negative and rises towards zero away from the mass. Its gradient is positive; the radial gravitational field is −dφ/dr.',
    formula: 'φ = −GM/r; φ/φ₀ = −R/r',
    x: { label: 'Distance from centre r/R', min: 1, max: 5, ticks: [1, 2, 3, 4, 5] },
    y: { label: 'Potential φ/φ₀', min: -1, max: 0, ticks: [-1, -0.75, -0.5, -0.25, 0] },
    series: [{ label: 'Zero at infinity', points: sample(u => -1 / u, 1, 5, 120), style: 'solid', color: 'primary' }],
    markers: [{ x: 2, y: -0.5, label: '−φ₀/2', dx: 12, dy: -12 }]
  },
  {
    id: 'a2-heating-curve',
    chapter: 'temperature',
    title: 'Heating and changes of state',
    summary: 'An idealised pure substance at constant pressure. Transition temperatures and relative energy intervals are illustrative, not measured data for a named material.',
    readGraph: 'Sloping sections show a temperature rise within one phase. On each plateau, energy changes the state while temperature stays constant.',
    formula: 'Within one phase: Q = mcΔθ; during a change of state: Q = mL',
    x: { label: 'Energy supplied / relative units', min: 0, max: 10, ticks: [0, 2, 4, 6, 8, 10] },
    y: { label: 'Temperature θ / °C', min: -20, max: 120, ticks: [-20, 0, 40, 80, 100, 120] },
    series: [{ label: 'Ideal heating curve', points: [[0, -20], [1, 0], [3, 0], [7, 100], [9, 100], [10, 120]], style: 'solid', color: 'primary' }],
    markers: [{ x: 2, y: 0, label: 'Melting', dx: 0, dy: -14 }, { x: 8, y: 100, label: 'Boiling', dx: 0, dy: -14 }]
  },
  {
    id: 'a2-gas-isotherms',
    chapter: 'ideal-gases',
    title: 'Ideal-gas isotherms',
    summary: 'Two theoretical isotherms for the same fixed amount of ideal gas. The reference state satisfies p₀V₀ = nRT₀; temperature is in kelvin.',
    readGraph: 'Along one isotherm, doubling volume halves pressure. At the same volume, doubling absolute temperature doubles pressure.',
    formula: 'pV = nRT; p/p₀ = (T/T₀)/(V/V₀)',
    x: { label: 'Volume V/V₀', min: 0.5, max: 4, ticks: [0.5, 1, 2, 3, 4] },
    y: { label: 'Pressure p/p₀', min: 0, max: 4, ticks: [0, 1, 2, 3, 4] },
    series: [
      { label: 'T = T₀', points: sample(u => 1 / u, 0.5, 4, 140), style: 'solid', color: 'primary' },
      { label: 'T = 2T₀', points: sample(u => 2 / u, 0.5, 4, 140), style: 'dashed', color: 'secondary' }
    ]
  },
  {
    id: 'a2-pressure-volume-work',
    chapter: 'thermodynamics',
    title: 'Work in a constant-pressure expansion',
    summary: 'An ideal quasistatic expansion at 2.0 × 10⁵ Pa, from 1.0 × 10⁻³ m³ to 3.0 × 10⁻³ m³. The shaded area is work done by the gas.',
    readGraph: 'Multiply the pressure by the increase in volume. The rectangle represents 400 J of positive work done by the expanding gas.',
    formula: 'Wby gas = pΔV = (2.0 × 10⁵)(2.0 × 10⁻³) = 400 J',
    x: { label: 'Volume V / 10⁻³ m³', min: 0, max: 4, ticks: [0, 1, 2, 3, 4] },
    y: { label: 'Pressure p / 10⁵ Pa', min: 0, max: 3, ticks: [0, 1, 2, 3] },
    series: [{ label: 'Expansion A → B', points: [[1, 2], [3, 2]], style: 'solid', color: 'primary', areaTo: 0 }],
    markers: [{ x: 1, y: 2, label: 'A', dx: -12, dy: -12 }, { x: 3, y: 2, label: 'B', dx: 12, dy: -12 }]
  },
  {
    id: 'a2-shm-phase',
    chapter: 'oscillations',
    title: 'Displacement, velocity and acceleration in SHM',
    summary: 'Ideal undamped motion starts at x = A. Each quantity is divided by its own amplitude: A, Aω or Aω², so all three vertical scales are dimensionless.',
    readGraph: 'Velocity is zero at maximum displacement. Acceleration is always opposite in sign to displacement, and velocity is greatest in magnitude at equilibrium.',
    formula: 'x = A cos(ωt); v = −Aω sin(ωt); a = −Aω² cos(ωt); T = 2π/ω',
    x: { label: 'Time t/T', min: 0, max: 2, ticks: [0, 0.5, 1, 1.5, 2] },
    y: { label: 'Normalised x, v and a', min: -1, max: 1, ticks: [-1, -0.5, 0, 0.5, 1] },
    series: [
      { label: 'x/A', points: sample(u => Math.cos(2 * Math.PI * u), 0, 2, 160), style: 'solid', color: 'primary' },
      { label: 'v/(Aω)', points: sample(u => -Math.sin(2 * Math.PI * u), 0, 2, 160), style: 'dashed', color: 'secondary' },
      { label: 'a/(Aω²)', points: sample(u => -Math.cos(2 * Math.PI * u), 0, 2, 160), style: 'dotted', color: 'tertiary' }
    ]
  },
  {
    id: 'a2-shm-energy',
    chapter: 'oscillations',
    title: 'Energy exchange in SHM',
    summary: 'An ideal undamped mass–spring oscillator, with total mechanical energy E = ½kA². Both energy curves are divided by this same total.',
    readGraph: 'At equilibrium, all the energy is kinetic. At x = ±A, it is all elastic potential energy. Their sum remains constant.',
    formula: 'Ep/E = (x/A)²; Ek/E = 1 − (x/A)²',
    x: { label: 'Displacement x/A', min: -1, max: 1, ticks: [-1, -0.5, 0, 0.5, 1] },
    y: { label: 'Energy / total energy E', min: 0, max: 1, ticks: [0, 0.25, 0.5, 0.75, 1] },
    series: [
      { label: 'Potential Ep/E', points: sample(u => u * u, -1, 1, 100), style: 'solid', color: 'primary' },
      { label: 'Kinetic Ek/E', points: sample(u => 1 - u * u, -1, 1, 100), style: 'dashed', color: 'secondary' },
      { label: 'Total / E', points: [[-1, 1], [1, 1]], style: 'dotted', color: 'tertiary' }
    ]
  },
  {
    id: 'a2-electric-potential',
    chapter: 'electric-fields',
    title: 'Potential around a positive point charge',
    summary: 'An ideal positive charge Q in vacuum, with zero potential at infinity. The reference potential is V₀ = kQ/r₀ at distance r₀.',
    readGraph: 'Doubling distance halves potential. The negative gradient gives the outward radial electric field: E = −dV/dr.',
    formula: 'V = kQ/r; V/V₀ = r₀/r; k = 1/(4πε₀)',
    x: { label: 'Distance r/r₀', min: 1, max: 5, ticks: [1, 2, 3, 4, 5] },
    y: { label: 'Potential V/V₀', min: 0, max: 1, ticks: [0, 0.25, 0.5, 0.75, 1] },
    series: [{ label: 'Positive point charge', points: sample(u => 1 / u, 1, 5, 120), style: 'solid', color: 'primary' }],
    markers: [{ x: 2, y: 0.5, label: '2r₀ → V₀/2', dx: 12, dy: -12 }]
  },
  {
    id: 'a2-capacitor-discharge',
    chapter: 'capacitance',
    title: 'Capacitor voltage and stored energy during discharge',
    summary: 'An ideal capacitor discharges through a constant resistance. Voltage and energy are divided by their own initial values; the time constant is τ = RC.',
    readGraph: 'After one time constant, voltage is 1/e ≈ 0.368 of its initial value. Energy is only 1/e² ≈ 0.135 because stored energy is proportional to V².',
    formula: 'V/V₀ = e^(−t/RC); W/W₀ = e^(−2t/RC); W = ½CV²',
    x: { label: 'Time t/RC', min: 0, max: 5, ticks: [0, 1, 2, 3, 4, 5] },
    y: { label: 'V/V₀ and W/W₀', min: 0, max: 1, ticks: [0, 0.2, 0.4, 0.6, 0.8, 1] },
    series: [
      { label: 'Voltage V/V₀', points: sample(u => Math.exp(-u), 0, 5, 125), style: 'solid', color: 'primary' },
      { label: 'Energy W/W₀', points: sample(u => Math.exp(-2 * u), 0, 5, 125), style: 'dashed', color: 'secondary' }
    ],
    markers: [{ x: 1, y: Math.exp(-1), label: '1/e', dx: 12, dy: -12 }, { x: 1, y: Math.exp(-2), label: '1/e²', dx: 12, dy: 18 }]
  },
  {
    id: 'a2-flux-induced-emf',
    chapter: 'magnetic-fields',
    title: 'Flux linkage and induced e.m.f.',
    summary: 'An ideal rotating coil has sinusoidal flux linkage λ = NΦ. Flux linkage is divided by λ₀ and e.m.f. by ε₀ = ωλ₀; the loop orientation fixes the signs shown.',
    readGraph: 'E.m.f. is zero at maximum or minimum flux linkage. It is positive when flux linkage falls most rapidly, as required by Faraday’s law.',
    formula: 'λ = λ₀ cos(ωt); ε = −dλ/dt = ωλ₀ sin(ωt); T = 2π/ω',
    x: { label: 'Time t/T', min: 0, max: 2, ticks: [0, 0.5, 1, 1.5, 2] },
    y: { label: 'λ/λ₀ and ε/ε₀', min: -1, max: 1, ticks: [-1, -0.5, 0, 0.5, 1] },
    series: [
      { label: 'Flux linkage λ/λ₀', points: sample(u => Math.cos(2 * Math.PI * u), 0, 2, 160), style: 'solid', color: 'primary' },
      { label: 'Induced e.m.f. ε/ε₀', points: sample(u => Math.sin(2 * Math.PI * u), 0, 2, 160), style: 'dashed', color: 'secondary' }
    ]
  },
  {
    id: 'a2-ac-current-power',
    chapter: 'alternating-currents',
    title: 'Alternating current and power in a resistor',
    summary: 'An ideal constant resistor carries I = I₀ sin(ωt). Current is divided by I₀; instantaneous and mean power are divided by P₀ = I₀²R.',
    readGraph: 'Power stays non-negative and has two peaks per current cycle. The mean power is half the peak power, so Irms = I₀/√2.',
    formula: 'P = I²R = I₀²R sin²(ωt); mean P = ½I₀²R',
    x: { label: 'Time t/T', min: 0, max: 2, ticks: [0, 0.5, 1, 1.5, 2] },
    y: { label: 'I/I₀ and P/P₀', min: -1, max: 1, ticks: [-1, -0.5, 0, 0.5, 1] },
    series: [
      { label: 'Current I/I₀', points: sample(u => Math.sin(2 * Math.PI * u), 0, 2, 160), style: 'solid', color: 'primary' },
      { label: 'Power P/P₀', points: sample(u => Math.sin(2 * Math.PI * u) ** 2, 0, 2, 160), style: 'dashed', color: 'secondary' },
      { label: 'Mean power / P₀', points: [[0, 0.5], [2, 0.5]], style: 'dotted', color: 'tertiary' }
    ]
  },
  {
    id: 'a2-photoelectric-threshold',
    chapter: 'quantum-physics',
    title: 'Photoelectric threshold and kinetic energy',
    summary: 'An ideal photoelectric model for one metal, with work function φ and threshold frequency f₀ = φ/h. No energy curve is drawn below threshold because no photoelectrons are emitted.',
    readGraph: 'Above f₀, maximum kinetic energy rises linearly with frequency. On dimensional Ek,max versus f axes, the gradient is Planck’s constant h.',
    formula: 'Ek,max = hf − φ; Ek,max/(hf₀) = f/f₀ − 1 for f ≥ f₀',
    x: { label: 'Frequency f/f₀', min: 0, max: 3, ticks: [0, 1, 2, 3] },
    y: { label: 'Maximum kinetic energy / hf₀', min: 0, max: 2, ticks: [0, 0.5, 1, 1.5, 2] },
    series: [{ label: 'Photoelectrons emitted', points: [[1, 0], [3, 2]], style: 'solid', color: 'primary' }],
    markers: [{ x: 1, y: 0, label: 'Threshold f₀', dx: 12, dy: -14 }]
  },
  {
    id: 'a2-radioactive-decay',
    chapter: 'nuclear-physics',
    title: 'Radioactive decay and half-life',
    summary: 'The theoretical mean for a large population of one radioactive isotope. Individual decays are random; activity A/A₀ follows the same curve as N/N₀.',
    readGraph: 'Each further half-life halves the remaining undecayed nuclei. After two half-lives, one quarter remains; the decrease is exponential.',
    formula: 'N/N₀ = e^(−λt) = 2^(−t/t½); t½ = ln 2 / λ',
    x: { label: 'Time t/t½', min: 0, max: 5, ticks: [0, 1, 2, 3, 4, 5] },
    y: { label: 'Undecayed fraction N/N₀', min: 0, max: 1, ticks: [0, 0.25, 0.5, 0.75, 1] },
    series: [{ label: 'Mean undecayed fraction', points: sample(u => 2 ** (-u), 0, 5, 125), style: 'solid', color: 'primary' }],
    markers: [{ x: 1, y: 0.5, label: '½', dx: 12, dy: -12 }, { x: 2, y: 0.25, label: '¼', dx: 12, dy: -12 }]
  },
  {
    id: 'a2-xray-attenuation',
    chapter: 'medical-physics',
    title: 'X-ray attenuation and half-value thickness',
    summary: 'An ideal narrow, monoenergetic X-ray beam passes through a uniform absorber. Scattered radiation is excluded from the detected transmitted beam; d½ is the half-value thickness.',
    readGraph: 'Each additional half-value thickness halves the transmitted intensity. A thickness of 2d½ transmits one quarter of the original intensity.',
    formula: 'I/I₀ = e^(−μx) = 2^(−x/d½); d½ = ln 2 / μ',
    x: { label: 'Absorber thickness x/d½', min: 0, max: 5, ticks: [0, 1, 2, 3, 4, 5] },
    y: { label: 'Transmitted intensity I/I₀', min: 0, max: 1, ticks: [0, 0.25, 0.5, 0.75, 1] },
    series: [{ label: 'Unscattered transmitted beam', points: sample(u => 2 ** (-u), 0, 5, 125), style: 'solid', color: 'primary' }],
    markers: [{ x: 1, y: 0.5, label: 'One half-value thickness', dx: 12, dy: -12 }]
  },
  {
    id: 'a2-wien-displacement',
    chapter: 'astronomy',
    title: 'Wien’s law: peak wavelength and temperature',
    summary: 'Theoretical blackbodies obey Wien’s displacement law. Here λmax is the peak of spectral intensity per unit wavelength; all temperatures are absolute.',
    readGraph: 'A hotter blackbody has a shorter peak wavelength. Doubling absolute temperature halves λmax; the relationship is an inverse curve.',
    formula: 'λmaxT = 2.898 × 10⁻³ m K; λmax / nm = 2.898 × 10⁶ / (T / K)',
    x: { label: 'Temperature T / K', min: 2000, max: 10000, ticks: [2000, 4000, 6000, 8000, 10000] },
    y: { label: 'Peak wavelength λmax / nm', min: 0, max: 1600, ticks: [0, 400, 800, 1200, 1600] },
    series: [{ label: 'Blackbody peak wavelength', points: sample(t => 2.898e6 / t, 2000, 10000, 160), style: 'solid', color: 'primary' }],
    markers: [{ x: 5800, y: 2.898e6 / 5800, label: '5800 K → ≈500 nm', dx: 12, dy: -12 }]
  }
];
