import { useCallback, useEffect, useRef, useState } from 'react';
import Butterflies from './components/Butterflies';
import CoverOverlay from './components/CoverOverlay';
import RevealBlock from './components/RevealBlock';
import SaveTheDate from './components/SaveTheDate';
import SoundToggle from './components/SoundToggle';
import {
  CELEBRATION_STRIPS,
  INVITE_ITEMS,
  SITE_CONFIG,
} from './data/eventData';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    document.title = SITE_CONFIG.pageTitle;
  }, []);

  useEffect(() => {
    document.body.classList.toggle('locked', !isOpen);
    return () => {
      document.body.classList.remove('locked');
    };
  }, [isOpen]);

  const startMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, []);

  const handleOpenCover = useCallback(() => {
    setIsOpen(true);
    startMusic();
  }, [startMusic]);

  const handleToggleSound = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      await startMusic();
    }
  }, [isPlaying, startMusic]);

  return (
    <>
      <audio
        ref={audioRef}
        src={SITE_CONFIG.assets.music}
        loop
        preload="none"
      />

      <CoverOverlay isOpen={isOpen} onOpen={handleOpenCover} />

      <main className="page relative mx-auto w-full max-w-[480px] overflow-hidden">
        <section className="strip relative block">
          <img
            className="art block aspect-[1/3] h-auto w-full"
            src={SITE_CONFIG.assets.strip1}
            alt={SITE_CONFIG.assets.strip1Alt}
            width={1080}
            height={3240}
          />

          <RevealBlock x={79} y={12.2} className="logo" initialVisible>
            <img
              src={SITE_CONFIG.assets.logo}
              alt={SITE_CONFIG.coupleNames}
              width={SITE_CONFIG.assets.logoWidth}
              height={SITE_CONFIG.assets.logoHeight}
              decoding="async"
              className="mx-auto block h-auto w-[30cqw]"
              style={{ '--i': 0 }}
            />
            <span className="t hashtag" style={{ '--i': 1 }}>
              {SITE_CONFIG.hashtag}
            </span>
          </RevealBlock>

          <RevealBlock x={50} y={65.83} className="invite" initialVisible>
            {INVITE_ITEMS.map((item, idx) => {
              const delayIndex = Math.min(idx, 14);
              if (item.type === 'gap') {
                return (
                  <span
                    key={`gap-${idx}`}
                    className={`gap ${item.variant}`}
                    style={{ '--i': delayIndex }}
                  />
                );
              }
              return (
                <span
                  key={`line-${idx}`}
                  className={`t ${item.className}`}
                  style={{ '--i': delayIndex }}
                >
                  {item.altInitial ? (
                    <>
                      <span className="alt-initial">{item.text[0]}</span>
                      {item.text.slice(1)}
                    </>
                  ) : (
                    item.text
                  )}
                </span>
              );
            })}
          </RevealBlock>
        </section>

        <SaveTheDate />

        {CELEBRATION_STRIPS.map((strip) => (
          <section className="strip relative block" key={strip.id}>
            <img
              className="art block h-auto w-full"
              style={{ aspectRatio: `1080 / ${strip.height}` }}
              src={strip.src}
              alt={strip.alt}
              width={1080}
              height={strip.height}
              loading="lazy"
            />
            {strip.blocks.map((block) => (
              <RevealBlock key={block.id} x={block.x} y={block.y}>
                {block.lines.map((line, idx) => {
                  const Tag = line.href ? 'a' : 'span';
                  return (
                    <Tag
                      key={`${block.id}-${idx}`}
                      className={`t ${line.className}`}
                      style={{ '--i': idx }}
                      {...(line.href ? { href: line.href } : {})}
                    >
                      {line.text}
                    </Tag>
                  );
                })}
              </RevealBlock>
            ))}
          </section>
        ))}

        <footer className="pt-[4cqw] pb-[7cqw] text-center text-[3.8cqw] tracking-[0.12em] opacity-[0.78]">
          {SITE_CONFIG.footerText}
          <a
            className="mt-[1.5cqw] block text-[2.8cqw] tracking-[0.04em] text-inherit no-underline opacity-80"
            href={SITE_CONFIG.musicCreditUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {SITE_CONFIG.musicCredit}
          </a>
        </footer>
      </main>

      <Butterflies />
      <SoundToggle isPlaying={isPlaying} onToggle={handleToggleSound} />
    </>
  );
}
