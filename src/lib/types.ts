export interface Service {
  slug: string;
  name: string;
  price: number;
  duration: string;
  tag: string | null;
  iconKey: string;
  short: string;
  long?: string;
  includes: string[];
}

export interface Gem {
  planet: string;
  name: string;
  desc: string;
  price: number;
  color: string;
  sign: string;
  benefit: string;
  rating: number;
}

export interface Rudraksha {
  planet: string;
  name: string;
  desc: string;
  price: number;
  color: string;
  mukhi: string;
  benefit: string;
  rating: number;
}

export interface CartItem {
  id: string;
  name: string;
  planet: string;
  price: number;
  color: string;
  type: "gem" | "rud";
  qty: number;
}

export interface City {
  label: string;
  lat: number;
  lon: number;
  tz: number;
}

export interface ZodiacSign {
  glyph: string;
  name: string;
  dates: string;
  vibe: string;
}

export interface Itra {
  name: string;
  desc: string;
  price: number;
  benefit: string;
}
