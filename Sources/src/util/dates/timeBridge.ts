export const TIME_STEP = 15 * 60 * 1000;
export const TIME_STEPS = 96;

export function buildClock(zone: string, locale: string) {
  const time = new Intl.DateTimeFormat('en-GB', {
    timeZone: zone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  });
  const date = new Intl.DateTimeFormat(locale, { timeZone: zone, weekday: 'short', day: 'numeric', month: 'short' });

  function getHour(at: number) {
    return Number(time.format(at).slice(0, 2));
  }

  return {
    zone,
    time: time.format,
    date: date.format,
    isDay: (at: number) => getHour(at) >= 7 && getHour(at) < 21,
    isOpen: (at: number) => getHour(at) >= 9 && getHour(at) < 19,
  };
}

export function getWindowStart(at: number) {
  return Math.floor(at / TIME_STEP) * TIME_STEP - (TIME_STEPS / 2) * TIME_STEP;
}

export function getTimeline(start: number, clocks: ReturnType<typeof buildClock>[]) {
  return Array.from({ length: TIME_STEPS }, (_, i) => {
    const at = start + i * TIME_STEP;
    return {
      shared: clocks.every((clock) => clock.isOpen(at)),
      daylight: clocks.map((clock) => clock.isDay(at)),
    };
  });
}
