// Original teaching plots from stated models and integer nuclear counts.
// These are explanatory relationships, not experimental measurements.
const sample = (fn, min, max, steps = 100) => Array.from({ length: steps + 1 }, (_, i) => {
  const x = min + (max - min) * i / steps;
  return [Number(x.toFixed(12)), Number(fn(x).toFixed(12))];
});

export const plotsExtra = [
  {
    id: 'as-percentage-uncertainty',
    chapter: 'quantities-units',
    title: 'Percentage uncertainty for a fixed absolute uncertainty',
    summary: 'A length measurement has an estimated absolute uncertainty of ±0.20 mm throughout the range. This model compares different measured lengths using the same absolute uncertainty; it does not assume that every measuring instrument has this uncertainty.',
    readGraph: 'At 2.0 mm, ±0.20 mm is 10%; at 10.0 mm it is 2%; at 20.0 mm it is 1%. Doubling the measured length halves the percentage uncertainty when absolute uncertainty stays fixed. The curve does not reach zero, and the expression is undefined for a zero measured length. Percentage uncertainty has no physical dimension.',
    formula: 'Percentage uncertainty = 100% × ΔL/|L|; with ΔL = 0.20 mm, percentage uncertainty / % = 20/(L / mm)',
    x: { label: 'Measured length L / mm', min: 2, max: 20, ticks: [2, 5, 10, 15, 20] },
    y: { label: 'Percentage uncertainty / %', min: 0, max: 12, ticks: [0, 2, 4, 6, 8, 10, 12] },
    series: [{ label: 'Fixed absolute uncertainty: ±0.20 mm', points: sample(length => 20 / length, 2, 20, 120), style: 'solid', color: 'primary' }],
    markers: [{ x: 10, y: 2, label: '10 mm → 2%', dx: 12, dy: -15 }]
  },
  {
    id: 'as-acceleration-time',
    chapter: 'kinematics',
    title: 'Acceleration–time: the same trolley motion',
    summary: 'This is the acceleration of the trolley in the velocity–time plot. Velocity rises from 2 to 8 m s⁻¹ during the first 4 s, stays at 8 m s⁻¹ for 2 s, then falls to zero by 8 s. Forward is positive.',
    readGraph: 'Acceleration is +1.5 m s⁻² for 0–4 s, zero for 4–6 s and −4.0 m s⁻² for 6–8 s. Separate horizontal segments show the ideal instantaneous jumps; acceleration is not defined at the two sharp corners of v(t). Signed area gives velocity change: +6 + 0 − 8 = −2 m s⁻¹, taking the initial 2 m s⁻¹ to rest. A negative acceleration does not by itself mean negative velocity.',
    formula: 'a = dv/dt; Δv = signed area under a(t); here Δv = (1.5 × 4) + (0 × 2) + (−4 × 2) = −2 m s⁻¹',
    x: { label: 'Time / s', min: 0, max: 8, ticks: [0, 2, 4, 6, 8] },
    y: { label: 'Acceleration / m s⁻²', min: -5, max: 3, ticks: [-4, -2, 0, 1.5, 3] },
    series: [
      { label: '0–4 s: +1.5 m s⁻²', points: [[0, 1.5], [4, 1.5]], style: 'solid', color: 'primary' },
      { label: '4–6 s: zero', points: [[4, 0], [6, 0]], style: 'dashed', color: 'secondary' },
      { label: '6–8 s: −4.0 m s⁻²', points: [[6, -4], [8, -4]], style: 'dotted', color: 'tertiary' }
    ]
  },
  {
    id: 'as-nuclide-counts',
    chapter: 'particles',
    title: 'Nuclides: discrete proton and neutron counts',
    summary: 'Five selected nuclei are plotted as separate points: hydrogen-1, hydrogen-2, helium-4, lithium-7 and carbon-12. Both axes are dimensionless integer counts. The points form a small nuclide chart, not a continuous curve or a claim about all stable nuclei.',
    readGraph: 'Read proton number Z horizontally and neutron number N vertically, then add them to obtain nucleon number A. Hydrogen-1 at (1, 0) and hydrogen-2 at (1, 1) are isotopes: the same Z but different N. Helium-4 at (2, 2) is the nucleus of an alpha particle. Carbon-12 at (6, 6) contains twelve nucleons. No lines connect the discrete nuclides.',
    formula: 'N = A − Z; A = Z + N; nuclear charge = +Ze',
    x: { label: 'Proton number Z / count', min: 0, max: 7, ticks: [0, 1, 2, 3, 4, 5, 6, 7] },
    y: { label: 'Neutron number N / count', min: 0, max: 8, ticks: [0, 1, 2, 3, 4, 5, 6, 7, 8] },
    series: [{ label: 'Selected discrete nuclides', points: [[1, 0], [1, 1], [2, 2], [3, 4], [6, 6]], pointsOnly: true, style: 'solid', color: 'primary' }],
    markers: [
      { x: 1, y: 0, label: '¹H', dx: 12, dy: -12 },
      { x: 1, y: 1, label: '²H', dx: 12, dy: -12 },
      { x: 2, y: 2, label: '⁴He', dx: 12, dy: -12 },
      { x: 3, y: 4, label: '⁷Li', dx: 12, dy: -12 },
      { x: 6, y: 6, label: '¹²C', dx: 12, dy: -12 }
    ]
  },
  {
    id: 'a2-capacitor-voltage-charge',
    chapter: 'capacitance',
    title: 'Voltage–charge: inverse gradient and stored energy',
    summary: 'An ideal capacitor has constant capacitance C = 2.0 μF. Charge Q is the magnitude on either plate and V is the potential difference between the plates. It is charged quasistatically from zero to 12 μC.',
    readGraph: 'Voltage is proportional to charge. The gradient is 0.50 V μC⁻¹, equal to 1/C, so capacitance is the reciprocal of the gradient. The shaded area beneath V(Q) is stored energy: ½ × 12 μC × 6 V = 36 μJ. The area unit is μC V = μJ. Reversing the axes to a Q–V graph would instead make the gradient C.',
    formula: 'V = Q/C; W = ∫V dQ = ½QV = Q²/(2C); for C = 2.0 μF, V / V = 0.50 × (Q / μC)',
    x: { label: 'Charge Q / μC', min: 0, max: 12, ticks: [0, 3, 6, 9, 12] },
    y: { label: 'Potential difference V / V', min: 0, max: 8, ticks: [0, 2, 4, 6, 8] },
    series: [{ label: 'Constant capacitance: 2.0 μF', points: [[0, 0], [12, 6]], style: 'solid', color: 'primary', areaTo: 0 }],
    markers: [{ x: 12, y: 6, label: '12 μC, 6 V', dx: -120, dy: -15 }]
  }
];
