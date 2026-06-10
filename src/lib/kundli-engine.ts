// Sidereal (Lahiri) kundli calculator — pure math, no React

export const RASHI = [
  "Mesha","Vrishabha","Mithuna","Karka",
  "Simha","Kanya","Tula","Vrishchika",
  "Dhanu","Makara","Kumbha","Meena",
];

export const NAK = [
  "Ashwini","Bharani","Krittika","Rohini","Mrigashira",
  "Ardra","Punarvasu","Pushya","Ashlesha","Magha",
  "Purva Phalguni","Uttara Phalguni","Hasta","Chitra","Swati",
  "Vishakha","Anuradha","Jyeshtha","Mula","Purva Ashadha",
  "Uttara Ashadha","Shravana","Dhanishtha","Shatabhisha",
  "Purva Bhadrapada","Uttara Bhadrapada","Revati",
];

export const ABBR: Record<string, string> = {
  Lagna: "La", Sun: "Su", Moon: "Mo", Mars: "Ma",
  Mercury: "Me", Jupiter: "Ju", Venus: "Ve",
  Saturn: "Sa", Rahu: "Ra", Ketu: "Ke",
};

// SVG text placement coords for North Indian house positions (house index 1–12)
export const HPOS: Record<number, { x: number; y: number }> = {
  1:  { x: 160, y: 160 },
  2:  { x: 240, y:  80 },
  3:  { x: 295, y:  40 },
  4:  { x: 160,  y:  40 },
  5:  { x:  25, y:  40 },
  6:  { x:  80, y:  80 },
  7:  { x: 160, y: 160 },
  8:  { x:  80, y: 240 },
  9:  { x:  25, y: 280 },
  10: { x: 160, y: 280 },
  11: { x: 295, y: 280 },
  12: { x: 240, y: 240 },
};

// North Indian house cell centers (distinct from lagna cell)
export const HCENTER: Record<number, { x: number; y: number }> = {
  1:  { x: 160, y: 112 },  // top half of center diamond
  2:  { x: 240, y:  80 },
  3:  { x: 290, y:  45 },
  4:  { x: 160, y:  45 },
  5:  { x:  30, y:  45 },
  6:  { x:  80, y:  80 },
  7:  { x: 160, y: 208 },  // bottom half of center diamond
  8:  { x:  80, y: 240 },
  9:  { x:  30, y: 275 },
  10: { x: 160, y: 275 },
  11: { x: 290, y: 275 },
  12: { x: 240, y: 240 },
};

function mod360(x: number): number {
  return ((x % 360) + 360) % 360;
}

function rad(d: number): number { return d * Math.PI / 180; }
function deg(r: number): number { return r * 180 / Math.PI; }

// Julian Day Number from Gregorian date + UT hours
export function jd(y: number, m: number, d: number, hUT: number): number {
  if (m <= 2) { y -= 1; m += 12; }
  const A = Math.floor(y / 100);
  const B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + hUT / 24 + B - 1524.5;
}

// Lahiri ayanamsa
export function ayan(J: number): number {
  return 23.853 + 0.013972 * ((J - 2451545) / 365.25);
}

// Days from J2000
function n(J: number): number { return J - 2451545.0; }

// Mean obliquity of the ecliptic
function obliquity(T: number): number {
  return 23.439291111 - 0.013004167 * T - 0.000000164 * T * T + 0.000000504 * T * T * T;
}

// Sun tropical longitude
export function sunLon(N: number): number {
  const L = mod360(280.46646 + 0.9856474 * N);
  const M = mod360(357.52911 + 0.9856003 * N);
  const Mr = rad(M);
  const C = 1.914602 * Math.sin(Mr) + 0.019993 * Math.sin(2 * Mr) + 0.000289 * Math.sin(3 * Mr);
  return mod360(L + C);
}

// Moon tropical longitude — Brown's truncated 6-term series
export function moonLon(N: number): number {
  const L0 = mod360(218.3165 + 13.17639648 * N);
  const M  = mod360(357.5291 + 0.98560028  * N); // Sun mean anomaly
  const Mm = mod360(134.9634 + 13.06499295 * N); // Moon mean anomaly
  const D  = mod360(297.8502 + 12.19074912 * N); // Moon mean elongation
  const F  = mod360(93.2721  + 13.22935036 * N); // Arg of latitude

  const lon = L0
    + 6.2886 * Math.sin(rad(Mm))
    + 1.2740 * Math.sin(rad(2 * D - Mm))
    + 0.6583 * Math.sin(rad(2 * D))
    + 0.2136 * Math.sin(rad(2 * Mm))
    - 0.1851 * Math.sin(rad(M))
    - 0.1143 * Math.sin(rad(2 * F));

  return mod360(lon);
}

// Keplerian orbital elements (J2000 epoch) for Mercury–Saturn
// [a (AU), e, i°, L°, ω̃°, Ω°, da, de, di, dL, dω̃, dΩ] per Julian century
type Elements = [number, number, number, number, number, number,
                 number, number, number, number, number, number];

const ELEMENTS: Record<string, Elements> = {
  Mercury: [
    0.38709927, 0.20563593, 7.00497902,  252.25032350,  77.45779628,  48.33076593,
    0.00000037, 0.00001906, -0.00594749, 149472.67411175, 0.16047689, -0.12534081,
  ],
  Venus: [
    0.72333566, 0.00677672, 3.39467605,  181.97909950, 131.60246718,  76.67984255,
    0.00000390, -0.00004107, -0.00078890, 58517.81538729, 0.00268329, -0.27769418,
  ],
  Mars: [
    1.52371034, 0.09339410, 1.84969142,  -4.55343205, -23.94362959,  49.55953891,
    0.00001847, 0.00007882, -0.00813131, 19140.30268499,  0.44441088, -0.29257343,
  ],
  Jupiter: [
    5.20288700, 0.04838624, 1.30439695,  34.39644051,  14.72847983, 100.47390909,
    -0.00011607, -0.00013253, -0.00183714, 3034.74612775, 0.21252668, 0.20469106,
  ],
  Saturn: [
    9.53667594, 0.05386179, 2.48599187,  49.95424423,  92.59887831, 113.66242448,
    -0.00125060, -0.00050991,  0.00193609,  1222.49362201, -0.41897216, -0.28867794,
  ],
};

// Heliocentric ecliptic longitude (tropical) for a planet
export function helio(name: string, T: number): number {
  const el = ELEMENTS[name];
  if (!el) return 0;
  const [a0,e0,i0,L0,w0,O0,da,de,di,dL,dw,dO] = el;
  void a0; void i0; void da; void di; void dO; // unused in lon-only calc
  const e = e0 + de * T;
  const w = w0 + dw * T; // longitude of perihelion
  const L = mod360(L0 + dL * T);
  const M = mod360(L - w);
  const Mr = rad(M);
  // Equation of centre (3rd order Kepler approximation)
  const eqC = (2 * e - e * e * e / 4) * Math.sin(Mr)
    + (5 / 4) * e * e * Math.sin(2 * Mr)
    + (13 / 12) * e * e * e * Math.sin(3 * Mr);
  return mod360(L + deg(eqC));
}

// Geocentric tropical longitude via Sun–planet vector
export function planetLon(name: string, T: number): number {
  const N = T * 36525; // Julian centuries → days
  const sunL = rad(sunLon(N));
  const pL   = rad(helio(name, T));

  // Earth heliocentric lon = Sun geocentric + 180°
  const earthL = mod360(sunLon(N) + 180);
  const earthR = 1.0; // 1 AU approximation

  // Approximate planet distance (semi-major axis as stand-in)
  const el = ELEMENTS[name];
  const pR = el[0]; // semi-major axis AU

  // Helio → geo via parallelogram approximation
  const ex = earthR * Math.cos(rad(earthL));
  const ey = earthR * Math.sin(rad(earthL));
  const px = pR * Math.cos(pL);
  const py = pR * Math.sin(pL);
  const geoLon = deg(Math.atan2(py - ey, px - ex));
  return mod360(geoLon);
  void sunL; // sunL used via sunLon(N) inline
}

// Ascendant (Lagna) tropical longitude
// J = Julian day, lat = geographic latitude, lonE = geographic longitude (east positive)
export function ascLon(J: number, lat: number, lonE: number): number {
  const N  = J - 2451545.0;
  const T  = N / 36525;
  const eps = obliquity(T);

  // Greenwich Mean Sidereal Time (degrees)
  const GMST = mod360(280.46061837 + 360.98564736629 * N + 0.000387933 * T * T);
  // Local Sidereal Time
  const LST  = mod360(GMST + lonE);
  // RAMC = Right Ascension of Midheaven in degrees
  const RAMC = LST;

  const e  = rad(eps);
  const la = rad(lat);
  const ra = rad(RAMC);

  // Ascendant formula
  const y = -Math.cos(ra);
  const x = Math.sin(e) * Math.tan(la) + Math.cos(e) * Math.sin(ra);
  let asc = deg(Math.atan2(y, x));

  // Quadrant correction: ascendant should be in the eastern hemisphere
  if (asc < 0) asc += 360;
  // If RAMC is 0–180 the ascendant should be in the 180–360 range and vice-versa
  if (RAMC >= 0 && RAMC < 180) {
    if (asc < 180) asc += 180;
  } else {
    if (asc >= 180) asc -= 180;
  }
  return mod360(asc);
}

// Sidereal longitude = tropical − ayanamsa (mod 360)
function sid(tropical: number, ay: number): number {
  return mod360(tropical - ay);
}

// Sign index 0–11 from longitude
export function signOf(lon: number): number {
  return Math.floor(mod360(lon) / 30);
}

// Nakshatra index 0–26 from longitude
export function nakOf(lon: number): number {
  return Math.floor(mod360(lon) / (360 / 27));
}

export interface ChartOptions {
  name: string;
  date: string; // "YYYY-MM-DD"
  time: string; // "HH:MM"
  lat: number;
  lonE: number;
  tz: number;   // hours east of UTC
}

export interface ChartResult {
  name: string;
  sid: Record<string, number>;       // sidereal longitudes
  signOf: Record<string, number>;    // sign index 0–11
  nakOf: Record<string, number>;     // nakshatra index 0–26
  lagnaSign: number;
  houses: Record<number, string[]>;  // house# → planet names in that house
}

export function computeChart(opts: ChartOptions): ChartResult {
  const [y, m, d]   = opts.date.split("-").map(Number);
  const [hh, mm]    = opts.time.split(":").map(Number);
  const hUT         = hh + mm / 60 - opts.tz;
  const J           = jd(y, m, d, hUT);
  const T           = (J - 2451545.0) / 36525;
  const N           = J - 2451545.0;
  const ay          = ayan(J);

  const tropicals: Record<string, number> = {
    Sun:     sunLon(N),
    Moon:    moonLon(N),
    Mars:    planetLon("Mars", T),
    Mercury: planetLon("Mercury", T),
    Jupiter: planetLon("Jupiter", T),
    Venus:   planetLon("Venus", T),
    Saturn:  planetLon("Saturn", T),
    Rahu:    mod360(125.0445 - 0.0529539 * N),
    Lagna:   ascLon(J, opts.lat, opts.lonE),
  };
  tropicals.Ketu = mod360(tropicals.Rahu + 180);

  const sidLon: Record<string, number> = {};
  const signs:  Record<string, number> = {};
  const naks:   Record<string, number> = {};

  for (const [planet, trop] of Object.entries(tropicals)) {
    sidLon[planet] = sid(trop, ay);
    signs[planet]  = signOf(sidLon[planet]);
    naks[planet]   = nakOf(sidLon[planet]);
  }

  const lagnaSign = signs["Lagna"];

  // Assign planets to North Indian houses
  // House 1 = Lagna sign, house 2 = next sign, etc.
  const houses: Record<number, string[]> = {};
  for (let h = 1; h <= 12; h++) houses[h] = [];

  for (const [planet, sign] of Object.entries(signs)) {
    const houseDiff = ((sign - lagnaSign) + 12) % 12;
    const houseNum  = houseDiff + 1;
    houses[houseNum].push(planet);
  }

  return { name: opts.name, sid: sidLon, signOf: signs, nakOf: naks, lagnaSign, houses };
}
