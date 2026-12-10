import { useMemo } from 'react';

/**
 * Liquid-glass refraction filters (Chromium: backdrop-filter: url(#…)).
 *
 * Instead of regenerating fractal noise every frame, each filter uses a displacement map baked once
 * on a canvas: a rounded-rect signed-distance field whose edges bend the backdrop inward, the way
 * a thick glass rim does. Neutral grey (128) means no displacement, so the centre stays crisp.
 */
function bakeLensMap(w, h, r, edge) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(w, h);
  const hw = w / 2;
  const hh = h / 2;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - hw;
      const py = y + 0.5 - hh;
      const qx = Math.abs(px) - (hw - r);
      const qy = Math.abs(py) - (hh - r);
      const ox = Math.max(qx, 0);
      const oy = Math.max(qy, 0);
      const sdf = Math.hypot(ox, oy) + Math.min(Math.max(qx, qy), 0) - r; // < 0 inside
      let nx = 0;
      let ny = 0;
      if (qx > 0 && qy > 0) {
        const l = Math.hypot(qx, qy) || 1;
        nx = (qx / l) * Math.sign(px);
        ny = (qy / l) * Math.sign(py);
      } else if (qx > qy) {
        nx = Math.sign(px);
      } else {
        ny = Math.sign(py);
      }
      const d = -sdf;
      const t = d <= 0 ? 0 : Math.max(0, 1 - d / edge);
      const mag = t * t * (3 - 2 * t); // smoothstep falloff from the rim
      const i = (y * w + x) * 4;
      img.data[i] = 128 - nx * mag * 127;
      img.data[i + 1] = 128 - ny * mag * 127;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c.toDataURL('image/png');
}

const FILTERS = [
  { id: 'lg-pill', w: 480, h: 48, r: 24, edge: 18, scale: 34 },
  { id: 'lg-round', w: 160, h: 160, r: 80, edge: 52, scale: 64 },
  { id: 'lg-rect', w: 240, h: 240, r: 24, edge: 34, scale: 44 },
];

export default function GlassDefs() {
  const maps = useMemo(() => FILTERS.map((f) => ({ ...f, href: bakeLensMap(f.w, f.h, f.r, f.edge) })), []);
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        {maps.map((f) => (
          <filter key={f.id} id={f.id} x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
            <feImage href={f.href} x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="map" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale={f.scale} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        ))}
      </defs>
    </svg>
  );
}
