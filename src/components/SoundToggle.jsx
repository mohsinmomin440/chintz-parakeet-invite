export default function SoundToggle({ isPlaying, onToggle }) {
  return (
    <button
      className={`sound fixed right-[max(16px,calc(50vw_-_224px))] bottom-[18px] z-[15] grid h-[46px] w-[46px] cursor-pointer place-items-center rounded-full border border-[rgba(168,132,63,0.6)] bg-[rgba(255,250,242,0.9)] text-[var(--ink)] shadow-[0_4px_14px_rgba(78,52,40,0.2)] ${isPlaying ? '' : 'off'}`}
      id="sound"
      type="button"
      aria-label="Toggle music"
      aria-pressed={isPlaying ? 'true' : 'false'}
      onClick={onToggle}
    >
      <svg
        className="on h-[20px] w-[20px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 18V5l11-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="17" cy="16" r="3" />
      </svg>
      <svg
        className="mute h-[20px] w-[20px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 18V5l11-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="17" cy="16" r="3" />
        <path d="M3 3l18 18" />
      </svg>
    </button>
  );
}
