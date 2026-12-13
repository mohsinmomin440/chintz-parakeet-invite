import { SITE_CONFIG } from '../data/eventData';

export default function CoverOverlay({ isOpen, onOpen }) {
  return (
    <div
      className={`cover fixed inset-0 z-20 flex justify-center ${isOpen ? 'gone' : ''}`}
      id="cover"
      aria-hidden={isOpen}
    >
      <div className="in relative flex h-full w-full max-w-[480px] flex-col items-center text-center">
        <button
          className="open absolute left-[50%] top-[min(118cqw,calc(100%_-_44cqw))] w-max cursor-pointer whitespace-nowrap border-0 bg-transparent px-[3cqw] py-[2cqw] text-[var(--red)]"
          id="open"
          type="button"
          onClick={onOpen}
        >
          <img
            src={SITE_CONFIG.assets.logo}
            alt=""
            width={SITE_CONFIG.assets.logoWidth}
            height={SITE_CONFIG.assets.logoHeight}
            decoding="async"
            className="mx-auto mb-[2.5cqw] block h-auto w-[34cqw]"
          />
          {SITE_CONFIG.coverButtonLabel}
        </button>
      </div>
    </div>
  );
}
