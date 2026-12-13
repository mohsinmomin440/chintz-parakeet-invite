import { SITE_CONFIG } from '../data/eventData';

export default function Butterflies() {
  return (
    <div
      className="sky pointer-events-none fixed inset-0 z-10 overflow-hidden"
      aria-hidden="true"
    >
      <div className="bf a will-change-transform absolute top-0 left-0 w-[44px]">
        <img
          src={SITE_CONFIG.assets.butterflyTawny}
          alt=""
          className="block w-full"
        />
      </div>
      <div className="bf b will-change-transform absolute top-0 left-0 w-[34px]">
        <img
          src={SITE_CONFIG.assets.butterflyYellow}
          alt=""
          className="block w-full"
        />
      </div>
    </div>
  );
}
