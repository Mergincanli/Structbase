/** "1890–1914", "600–400 BC", "100 BC–AD 200" or "AD 313–600". Years before Christ are negative. */
export const yearsText = ([from, to]: [number, number]): string => {
  if (from >= 1000) return from === to ? `${from}` : `${from}–${to}`;
  if (to < 0) return `${-from}–${-to} BC`;
  return from < 0 ? `${-from} BC–AD ${to}` : `AD ${from}–${to}`;
};
