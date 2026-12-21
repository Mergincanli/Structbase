// Sorts an entry's own words about storey height into six classes for the kit-fit filter.
// The words stay on the page; the class is only a label. Corrections go in config/entries.json.

export const KIT = {
  fits: 'Fits 350 cm',
  tall: 'Tall main floor',
  low: 'Low storeys',
  hero: 'Hero piece',
  keep: 'Keep 350 cm for now',
  open: 'Not measured',
};

const RULES = [
  ['hero', /hero piece|no storeys|no floors|not a storey|not built in storeys|not applicable|roof treatment|headroom|off the grid|one volume|halls? (?:is )?\d[\d.]* (?:to [\d.]+ )?m |halls [\d.]+ to|tower is about|kit storeys tall|rail \d/i],
  ['low', /lower than 350|far lower|below 350|1 m (?:lower|under|too tall)|m per storey under|lower in houses|low-storey|low (?:log )?storey|low rooms|250 cm \(est|2\.6 m floor|one-storey front house|arcade storey 200/i],
  ['tall', /taller|tall-storey|tall industrial|main floor|hall wall|mill storey|need(?:s)? a (?:taller|700)|add a 4\d0 cm|\b(?:380|390|420|450) cm\b|400 cm (?:a level|ground floor)/i],
  ['fits', /\bfits?\b|about 3\.3 m|about 350 cm|about 3\.5 m|3\.50 m for|330–340|come close to the 350|about 2\.9 m/i],
  ['keep', /(?:keep|use|assume|four) 350 cm|keep it at 350/i],
];

export function kitClass(text) {
  return RULES.find(([, re]) => re.test(text))?.[0] ?? 'open';
}
