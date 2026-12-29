import { memo, useMemo, useState } from '../../../lib/teact/teact';

import { buildClock, getTimeline, getWindowStart, TIME_STEP, TIME_STEPS } from '../../../util/dates/timeBridge';

import useLang from '../../../hooks/useLang';

import styles from './TimeBridge.module.scss';

const DEFAULT_ZONES = ['Europe/Moscow', 'America/New_York', 'Asia/Dubai'];
const ZONES = Array.from(new Set([
  ...DEFAULT_ZONES,
  ...Intl.supportedValuesOf?.('timeZone') || ['Asia/Tokyo', 'Europe/London', 'America/Los_Angeles'],
])).sort((a, b) => city(a).localeCompare(city(b)));

function city(zone: string) {
  return zone.split('/').pop()!.replaceAll('_', ' ');
}

type OwnProps = {
  value: number;
  onChange: (value: number) => void;
};

const TimeBridge = ({ value, onChange }: OwnProps) => {
  const lang = useLang();
  const [zones, setZones] = useState(DEFAULT_ZONES);
  const [start] = useState(() => getWindowStart(value));
  const clocks = useMemo(() => zones.map((zone) => buildClock(zone, lang.code)), [zones, lang.code]);
  const slots = useMemo(() => getTimeline(start, clocks), [start, clocks]);
  const position = (value - start) / TIME_STEP;
  const isShared = clocks.every((clock) => clock.isOpen(value));
  const choices = useMemo(() => clocks.map((clock) => ZONES.map((zone) => (
    <option key={zone} value={zone} selected={clock.zone === zone}>{city(zone)}</option>
  ))), [clocks]);

  function choose(i: number, next: string) {
    const prev = zones.indexOf(next);
    setZones(zones.map((zone, j) => (j === i ? next : j === prev ? zones[i] : zone)));
  }

  return (
    <div className={styles.bridge}>
      {clocks.map((clock, i) => (
        <div key={i} className={styles.row}>
          <div className={styles.label}>
            <select
              className={styles.city}
              aria-label={lang('TimeBridgeCity', { number: i + 1 })}
              value={clock.zone}
              onChange={(e) => choose(i, e.currentTarget.value)}
            >
              {choices[i]}
            </select>
            <small className={styles.date}>{clock.date(value)}</small>
            <strong className={styles.time}>{clock.time(value)}</strong>
          </div>
          <div className={styles.track} dir="ltr" aria-hidden>
            {slots.map(({ shared, daylight }, j) => (
              <i key={j} className={shared ? styles.shared : daylight[i] ? styles.day : styles.night} />
            ))}
            <b className={styles.marker} style={`transform: translateX(${position * 100 / TIME_STEPS}%)`} />
          </div>
        </div>
      ))}
      <input
        className={styles.range}
        type="range"
        dir="ltr"
        aria-label={lang('TimeBridge')}
        aria-valuetext={clocks.map((clock) => `${city(clock.zone)} ${clock.time(value)}`).join(', ')}
        min={0}
        step={1}
        max={TIME_STEPS}
        value={Math.round(position)}
        onInput={(e) => onChange(start + Number(e.currentTarget.value) * TIME_STEP)}
      />
      <div className={styles.footer}>
        <span className={isShared ? styles.match : undefined} aria-live="polite">
          {isShared ? lang('TimeBridgeMatch') : lang('TimeBridgeHours')}
        </span>
        <button
          className={styles.toggle}
          type="button"
          onClick={() => setZones(zones.length === 3 ? zones.slice(0, 2)
            : [...zones, DEFAULT_ZONES.find((zone) => !zones.includes(zone))!])}
        >
          {zones.length === 3 ? lang('TimeBridgeRemove') : lang('TimeBridgeAdd')}
        </button>
      </div>
    </div>
  );
};

export default memo(TimeBridge);
