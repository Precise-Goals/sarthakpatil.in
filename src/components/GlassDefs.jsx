/**
 * SVG filters behind the liquid-glass material.
 * #liquid-glass refracts what sits behind glass panels (Chromium backdrop-filter: url()).
 * #liquid-lens is a stronger, rounder lens for the cursor.
 */
export default function GlassDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <filter id="liquid-glass" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.009" numOctaves="2" seed="7" result="noise" />
          <feGaussianBlur in="noise" stdDeviation="2" result="soft" />
          <feDisplacementMap in="SourceGraphic" in2="soft" scale="38" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="liquid-lens" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
          <feTurbulence type="turbulence" baseFrequency="0.02" numOctaves="1" seed="3" result="t" />
          <feGaussianBlur in="t" stdDeviation="1.5" result="ts" />
          <feDisplacementMap in="SourceGraphic" in2="ts" scale="18" xChannelSelector="R" yChannelSelector="B" />
        </filter>
      </defs>
    </svg>
  );
}
