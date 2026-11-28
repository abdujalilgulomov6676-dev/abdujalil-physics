// Original teaching curves generated from stated models, not experimental data.
// Each axis carries its own units; normalized comparisons are dimensionless.
const sample = (fn, min, max, count = 81) => Array.from({ length: count }, (_, i) => {
  const x = min + (max - min) * i / (count - 1);
  return [x, fn(x)];
});

export const plotsAS = [
  {
    id: 'as-velocity-time',
    chapter: 'kinematics',
    title: 'Velocity–time: gradient and signed area',
    summary: 'An ideal trolley accelerates uniformly for 4 s, travels at constant velocity for 2 s, then brakes uniformly to rest. Forward is positive.',
    readGraph: 'The three gradients are +1.5, 0 and −4.0 m s⁻². The shaded area is displacement: 20 + 16 + 8 = 44 m. Since velocity never becomes negative, distance is also 44 m. The sharp changes in acceleration are idealizations.',
    formula: 'a = Δv / Δt; displacement = signed area under the velocity–time graph',
    x: { label: 'Time / s', min: 0, max: 8, ticks: [0, 2, 4, 6, 8] },
    y: { label: 'Velocity / m s⁻¹', min: 0, max: 10, ticks: [0, 2, 4, 6, 8, 10] },
    series: [{ label: 'Piecewise uniform acceleration', points: [[0, 2], [4, 8], [6, 8], [8, 0]], style: 'solid', color: 'primary', areaTo: 0 }],
    markers: [{ x: 4, y: 8, label: 'End of acceleration', dx: -145, dy: -15 }]
  },
  {
    id: 'as-displacement-time',
    chapter: 'kinematics',
    title: 'Displacement–time: a changing gradient',
    summary: 'The first 4 s of the same ideal trolley motion: initial velocity 2.0 m s⁻¹, constant acceleration 1.5 m s⁻², and initial displacement zero.',
    readGraph: 'Displacement increases from 0 to 20 m. The tangent gradient, which is instantaneous velocity, increases from 2.0 to 8.0 m s⁻¹. The chord from the origin to the endpoint gives the average velocity, 20 / 4 = 5.0 m s⁻¹. Area under this graph is not displacement.',
    formula: 's = ut + ½at² = 2t + 0.75t², with t in seconds and s in metres',
    x: { label: 'Time / s', min: 0, max: 4, ticks: [0, 1, 2, 3, 4] },
    y: { label: 'Displacement / m', min: 0, max: 24, ticks: [0, 4, 8, 12, 16, 20, 24] },
    series: [{ label: 'Constant acceleration', points: sample(t => 2 * t + 0.75 * t * t, 0, 4), style: 'solid', color: 'primary' }],
    markers: [{ x: 2, y: 7, label: '2 s, 7 m', dx: 12, dy: -15 }]
  },
  {
    id: 'as-terminal-speed',
    chapter: 'dynamics',
    title: 'Falling towards terminal speed',
    summary: 'An ideal body is released from rest with downward positive. Weight is constant, drag is proportional to speed, buoyancy is neglected, and g = 10 m s⁻². This illustrative linear-drag model has terminal speed 20 m s⁻¹ and time constant 2 s.',
    readGraph: 'The initial gradient is 10 m s⁻². As speed rises, drag increases and the resultant force decreases, so the gradient tends towards zero. The curve approaches 20 m s⁻¹ asymptotically; at 10 s it is about 19.87 m s⁻¹. At terminal speed drag balances weight even though the body is still moving. Recognizing this shape does not require deriving the exponential.',
    formula: 'm dv/dt = mg − bv; v = vₜ(1 − e^(−t/τ)), vₜ = mg/b = 20 m s⁻¹, τ = m/b = 2 s',
    x: { label: 'Time / s', min: 0, max: 10, ticks: [0, 2, 4, 6, 8, 10] },
    y: { label: 'Speed / m s⁻¹', min: 0, max: 24, ticks: [0, 4, 8, 12, 16, 20, 24] },
    series: [
      { label: 'Ideal linear drag', points: sample(t => 20 * (1 - Math.exp(-t / 2)), 0, 10, 101), style: 'solid', color: 'primary' },
      { label: 'Terminal speed: 20 m s⁻¹', points: [[0, 20], [10, 20]], style: 'dashed', color: 'secondary' }
    ]
  },
  {
    id: 'as-force-time-impulse',
    chapter: 'dynamics',
    title: 'Force–time: area gives impulse',
    summary: 'An idealized resultant horizontal force pulse acts on a constant-mass trolley. Force rises linearly, remains constant, then falls linearly. These values describe a model rather than a measured collision.',
    readGraph: 'The area is ½ × 0.10 × 10 + 0.20 × 10 + ½ × 0.10 × 10 = 3.0 N s. This equals a momentum increase of 3.0 kg m s⁻¹. For a 0.50 kg trolley the velocity change would be 6.0 m s⁻¹ in the positive direction. Peak force alone does not determine impulse.',
    formula: 'Impulse = ∫F dt = Δp; for constant mass, Δp = mΔv',
    x: { label: 'Time / s', min: 0, max: 0.4, ticks: [0, 0.1, 0.2, 0.3, 0.4] },
    y: { label: 'Resultant force / N', min: 0, max: 12, ticks: [0, 2, 4, 6, 8, 10, 12] },
    series: [{ label: 'Ideal force pulse', points: [[0, 0], [0.1, 10], [0.3, 10], [0.4, 0]], style: 'solid', color: 'primary', areaTo: 0 }]
  },
  {
    id: 'as-liquid-pressure',
    chapter: 'forces-pressure',
    title: 'Liquid pressure increases with depth',
    summary: 'An ideal stationary liquid has constant density 1000 kg m⁻³, with g = 10 m s⁻². The vertical axis shows the pressure increase below the free surface, in kilopascals.',
    readGraph: 'Each extra metre adds 10 kPa, so a depth of 3.0 m gives a pressure increase of 30 kPa. This is gauge pressure relative to the surface: absolute pressure requires adding the pressure at the surface. Container shape does not enter this model.',
    formula: 'Δp = ρgh; here Δp / kPa = 10 × h / m',
    x: { label: 'Depth / m', min: 0, max: 5, ticks: [0, 1, 2, 3, 4, 5] },
    y: { label: 'Pressure increase / kPa', min: 0, max: 60, ticks: [0, 10, 20, 30, 40, 50, 60] },
    series: [{ label: 'Constant-density liquid', points: [[0, 0], [5, 50]], style: 'solid', color: 'primary' }],
    markers: [{ x: 3, y: 30, label: '3 m, 30 kPa', dx: 12, dy: -15 }]
  },
  {
    id: 'as-kinetic-energy-speed',
    chapter: 'energy-power',
    title: 'Kinetic energy is proportional to speed squared',
    summary: 'The classical kinetic energy of a fixed 2.0 kg mass is plotted against speed. This model applies at speeds much smaller than the speed of light.',
    readGraph: 'At 3.0 m s⁻¹ the energy is 9.0 J; at 6.0 m s⁻¹ it is 36 J. Doubling speed quadruples energy. The upward curvature shows that equal speed increases require larger energy increases at higher speeds. Speed is non-negative; kinetic energy does not encode direction.',
    formula: 'Eₖ = ½mv²; for m = 2.0 kg, Eₖ / J = (v / m s⁻¹)²',
    x: { label: 'Speed / m s⁻¹', min: 0, max: 6, ticks: [0, 1, 2, 3, 4, 5, 6] },
    y: { label: 'Kinetic energy / J', min: 0, max: 40, ticks: [0, 10, 20, 30, 40] },
    series: [{ label: 'Fixed mass: 2.0 kg', points: sample(v => v * v, 0, 6), style: 'solid', color: 'primary' }],
    markers: [{ x: 3, y: 9, label: '3 m s⁻¹, 9 J', dx: 12, dy: -15 }]
  },
  {
    id: 'as-hooke-force-extension',
    chapter: 'deformation',
    title: 'A Hookean spring: gradient and stored energy',
    summary: 'An ideal spring has force constant 80 N m⁻¹ throughout the plotted range. Loading is slow and elastic, so the applied force equals the spring-force magnitude and the work is stored as elastic energy.',
    readGraph: 'The gradient is 0.80 N cm⁻¹, equivalent to 80 N m⁻¹. At 5.0 cm the force is 4.0 N. The shaded triangle has area 10 N cm = 0.10 J. Convert centimetres to metres before calculating energy. The straight line assumes the limit of proportionality has not been exceeded.',
    formula: 'F = kx; elastic energy = ½Fx = ½kx², with x in metres when k is in N m⁻¹',
    x: { label: 'Extension / cm', min: 0, max: 5, ticks: [0, 1, 2, 3, 4, 5] },
    y: { label: 'Applied force / N', min: 0, max: 5, ticks: [0, 1, 2, 3, 4, 5] },
    series: [{ label: 'Linear elastic loading', points: [[0, 0], [5, 4]], style: 'solid', color: 'primary', areaTo: 0 }],
    markers: [{ x: 5, y: 4, label: '5 cm, 4 N', dx: -100, dy: -15 }]
  },
  {
    id: 'as-wave-snapshot',
    chapter: 'waves',
    title: 'A wave snapshot: amplitude, wavelength and phase',
    summary: 'An ideal sinusoidal transverse wave is shown at one instant. Particle displacement is in millimetres, while position along the medium is in metres. Amplitude is 4.0 mm and wavelength is 0.40 m.',
    readGraph: 'Successive crests occur at x = 0.10 m and 0.50 m, separated by one wavelength. Points 0.20 m apart differ in phase by π radians, while points 0.40 m apart are in phase. This distance graph does not give the period or wave speed without time information.',
    formula: 'At this instant, y / mm = 4 sin(2πx / 0.40 m); phase difference = 2πΔx / λ',
    x: { label: 'Position / m', min: 0, max: 1.2, ticks: [0, 0.2, 0.4, 0.6, 0.8, 1, 1.2] },
    y: { label: 'Displacement / mm', min: -6, max: 6, ticks: [-6, -4, -2, 0, 2, 4, 6] },
    series: [{ label: 'Fixed-time wave profile', points: sample(x => 4 * Math.sin(2 * Math.PI * x / 0.4), 0, 1.2, 121), style: 'solid', color: 'primary' }],
    markers: [{ x: 0.1, y: 4, label: 'Crest: +4 mm', dx: 12, dy: -15 }]
  },
  {
    id: 'as-double-slit-intensity',
    chapter: 'superposition',
    title: 'Double-slit interference: bright and dark fringes',
    summary: 'Ideal coherent, in-phase slits contribute equal intensities. The small-angle approximation is used, and the single-slit diffraction envelope is ignored. Screen position is divided by fringe spacing w and intensity by its maximum.',
    readGraph: 'Bright fringes lie at x / w = 0, ±1, ±2; dark fringes lie halfway between them. A unit change on the horizontal axis means one fringe spacing, not one metre. With λ = 600 nm, screen distance D = 2.0 m and slit separation a = 0.30 mm, w = 4.0 mm.',
    formula: 'I / Iₘₐₓ = cos²(πx / w); w = λD/a, with D ≫ a and small angles',
    x: { label: 'Screen position x / w', min: -2, max: 2, ticks: [-2, -1, 0, 1, 2] },
    y: { label: 'Intensity I / Iₘₐₓ', min: 0, max: 1.2, ticks: [0, 0.25, 0.5, 0.75, 1] },
    series: [{ label: 'Ideal two-slit interference', points: sample(u => Math.cos(Math.PI * u) ** 2, -2, 2, 161), style: 'solid', color: 'primary' }],
    markers: [{ x: 0, y: 1, label: 'Central maximum', dx: 12, dy: -15 }, { x: 0.5, y: 0, label: 'First minimum', dx: 12, dy: -15 }]
  },
  {
    id: 'as-current-voltage',
    chapter: 'electricity',
    title: 'Current–voltage: ohmic and filament-shaped curves',
    summary: 'These illustrative normalized curves compare a conductor at fixed temperature with the shape of a heated filament characteristic. Positive reference scales V₀ and I₀ make both axes dimensionless. The filament curve is a qualitative model for the displayed range, not measured lamp data or a quantitative lamp law.',
    readGraph: 'The ohmic line has constant I/V and constant gradient. The curved characteristic becomes less steep as |V| rises, representing resistance increasing as a filament heats. Its symmetry represents reversing the current through the same filament. On a nonlinear I–V curve, the tangent gradient dI/dV is not generally I/V; operating resistance is V/I.',
    formula: 'Ohmic: I/I₀ = V/V₀; illustrative filament shape: I/I₀ = tanh(V/V₀)',
    x: { label: 'Voltage V / V₀', min: -2, max: 2, ticks: [-2, -1, 0, 1, 2] },
    y: { label: 'Current I / I₀', min: -2.5, max: 2.5, ticks: [-2, -1, 0, 1, 2] },
    series: [
      { label: 'Ohmic: fixed temperature', points: [[-2, -2], [2, 2]], style: 'solid', color: 'primary' },
      { label: 'Filament: qualitative shape', points: sample(u => Math.tanh(u), -2, 2), style: 'dashed', color: 'secondary' }
    ]
  },
  {
    id: 'as-terminal-voltage-current',
    chapter: 'dc-circuits',
    title: 'Terminal voltage and internal resistance',
    summary: 'An idealized real cell has constant e.m.f. 1.50 V and constant internal resistance 0.50 Ω while supplying current. The straight-line model neglects changes in temperature and cell chemistry.',
    readGraph: 'The vertical intercept is the e.m.f., 1.50 V. The gradient is −0.50 V A⁻¹, so internal resistance is 0.50 Ω. At 0.50 A the terminal voltage is 1.25 V and the internal voltage drop is 0.25 V. The zero-voltage intercept at 3.0 A follows from the constant-resistance model.',
    formula: 'V = ε − Ir = 1.50 − 0.50I, with I in amperes and V in volts',
    x: { label: 'Current / A', min: 0, max: 3, ticks: [0, 0.5, 1, 1.5, 2, 2.5, 3] },
    y: { label: 'Terminal voltage / V', min: 0, max: 1.75, ticks: [0, 0.5, 1, 1.5] },
    series: [{ label: 'ε = 1.50 V; r = 0.50 Ω', points: [[0, 1.5], [3, 0]], style: 'solid', color: 'primary' }],
    markers: [{ x: 0.5, y: 1.25, label: '0.50 A, 1.25 V', dx: 12, dy: -15 }]
  }
];
