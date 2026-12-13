import { useEffect, useState } from 'react';
import {
  MAPS_URL,
  SITE_CONFIG,
  VENUE_NAME,
  EVENT_TARGET_ISO,
} from '../data/eventData';

const TARGET_TIME = Date.parse(EVENT_TARGET_ISO);

function getRemainingParts() {
  const diff = Math.max(0, TARGET_TIME - Date.now());
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff / 3600000) % 24);
  const mins = Math.floor((diff / 60000) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  return {
    d: String(days),
    h: String(hours).padStart(2, '0'),
    m: String(mins).padStart(2, '0'),
    s: String(secs).padStart(2, '0'),
  };
}

export default function SaveTheDate() {
  const [time, setTime] = useState(getRemainingParts);
  const { heading, venuePrefix, buttonLabel, labels } =
    SITE_CONFIG.saveTheDate;

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(getRemainingParts());
    }, 1000);

    return () => window.clearInterval(id);
  }, []);

  const units = [
    { key: 'd', label: labels.d, value: time.d },
    { key: 'h', label: labels.h, value: time.h },
    { key: 'm', label: labels.m, value: time.m },
    { key: 's', label: labels.s, value: time.s },
  ];

  return (
    <section
      className="save relative px-[6cqw] pt-[9cqw] pb-[11cqw] text-center"
      aria-label="Save the date"
    >
      <h2 className="m-0 font-['Cormorant_SC',serif] text-[6cqw] font-semibold tracking-[0.2em] text-[var(--red)]">
        {heading}
      </h2>
      <div className="save-rule relative mx-auto mt-[3cqw] mb-[5cqw] h-[1px] w-[22cqw] bg-[var(--gold)]" />
      <div className="count flex justify-center gap-[2.4cqw]" id="count">
        {units.map((unit) => (
          <div
            key={unit.key}
            className="w-[19cqw] rounded-t-[10cqw] rounded-b-[1.5cqw] border border-[rgba(168,132,63,0.55)] bg-[rgba(255,250,242,0.55)] pt-[3.2cqw] pb-[2.6cqw]"
          >
            <b
              data-u={unit.key}
              className="mb-[1.2cqw] block text-[9cqw] leading-none font-medium tabular-nums"
            >
              {unit.value}
            </b>
            <span className="text-[3.6cqw] tracking-[0.08em] uppercase">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-[6cqw] mb-0 text-[4.8cqw] italic">
        {venuePrefix}
        <strong className="mt-[1cqw] block text-[5.6cqw] font-semibold not-italic">
          {VENUE_NAME}
        </strong>
      </p>
      <a
        className="btn mt-[5cqw] inline-block rounded-full bg-[var(--red)] px-[7cqw] py-[2.8cqw] font-['Cormorant_SC',serif] text-[4.2cqw] font-semibold tracking-[0.2em] text-[#fff8ee] no-underline shadow-[0_6px_18px_rgba(158,38,66,0.28)]"
        href={MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        {buttonLabel}
      </a>
    </section>
  );
}
