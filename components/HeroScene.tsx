/**
 * The wide illustration at the top of the home page: the hills of the
 * Freetown Peninsula running down to the Atlantic.
 *
 * Only the land is drawn; the text above sits on the plain sky colour.
 *
 * Each layer has its own class so the page can play one short "rise into
 * place" animation on load (see .hero-scene in globals.css). The animation
 * is switched off for visitors who ask for reduced motion.
 */
export default function HeroScene() {
  return (
    <svg
      className="hero-scene"
      viewBox="0 240 1600 400"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      {/* The sun rises from behind the far ridge. The sky colour comes from .hero in CSS. */}
      <circle className="layer layer-sun" cx="1250" cy="332" r="58" fill="#F3B21B" />
      {/* Far peninsula ridge */}
      <path
        className="layer layer-1"
        d="M0 420 L120 360 L230 382 L360 290 L470 330 L560 300 L700 250 L820 312 L930 292 L1050 340 L1180 318 L1320 362 L1460 340 L1600 372 V640 H0Z"
        fill="#5D9BD3"
      />
      {/* Forested hills */}
      <path
        className="layer layer-2"
        d="M0 470 Q 160 380 330 430 T 660 410 T 990 436 T 1320 404 T 1600 440 V640 H0Z"
        fill="#17784A"
      />
      <path
        className="layer layer-3"
        d="M0 500 Q 220 450 440 490 T 900 486 T 1350 478 T 1600 496 V640 H0Z"
        fill="#0F5535"
      />
      {/* Sea and beach */}
      <g className="layer layer-4">
        <rect y="512" width="1600" height="72" fill="#2468A8" />
        <g stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.5" fill="none">
          <path d="M120 540 q 14 -8 28 0 q 14 8 28 0" />
          <path d="M460 560 q 14 -8 28 0 q 14 8 28 0" />
          <path d="M820 532 q 14 -8 28 0 q 14 8 28 0" />
          <path d="M1130 556 q 14 -8 28 0 q 14 8 28 0" />
          <path d="M1420 538 q 14 -8 28 0 q 14 8 28 0" />
        </g>
        <path d="M0 580 Q 800 548 1600 590 V640 H0Z" fill="#EAD9B5" />
      </g>
    </svg>
  );
}
