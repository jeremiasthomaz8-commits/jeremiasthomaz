/** Rounded lens normal map. The flat center stays neutral; only the bevel refracts. */
export function createLensMap(width: number, height: number, radius: number) {
  const ratio = Math.min(1, 512 / width, 160 / height);
  const w = Math.max(2, Math.round(width * ratio));
  const h = Math.max(2, Math.round(height * ratio));
  const r = Math.max(1, Math.min(radius * ratio, w / 2, h / 2));
  const bevel = Math.max(2, Math.min(12 * ratio, r * .7));
  const pixels = new Uint8ClampedArray(w * h * 4);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + .5;
      const py = y + .5;
      const cx = Math.max(r, Math.min(w - r, px));
      const cy = Math.max(r, Math.min(h - r, py));
      const dx = px - cx;
      const dy = py - cy;
      const distance = Math.hypot(dx, dy);
      let nx = 0;
      let ny = 0;
      let depth: number;
      if (distance > 0) {
        nx = dx / distance;
        ny = dy / distance;
        depth = r - distance;
      } else {
        const edges = [px, w - px, py, h - py];
        depth = Math.min(...edges);
        const edge = edges.indexOf(depth);
        nx = edge === 0 ? -1 : edge === 1 ? 1 : 0;
        ny = edge === 2 ? -1 : edge === 3 ? 1 : 0;
      }
      // A smooth convex bevel, rather than turbulence or a rippled center.
      const t = Math.max(0, Math.min(1, depth / bevel));
      const bend = depth < 0 ? 0 : Math.sin(t * Math.PI) * (1 - t) ** .35;
      const i = (y * w + x) * 4;
      // Convex magnification samples inward, avoiding transparent pixels outside the lens.
      pixels[i] = 128 - nx * bend * 106;
      pixels[i + 1] = 128 - ny * bend * 106;
      pixels[i + 2] = 128;
      pixels[i + 3] = 255;
    }
  }
  return { width: w, height: h, pixels };
}

/** Scene color informs the ink, independently of the decorative lens filter. */
export function glassTone(red: number, green: number, blue: number): "light" | "dark" {
  const linear = [red, green, blue].map(channel => {
    const value = channel / 255;
    return value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4;
  });
  return .2126 * linear[0] + .7152 * linear[1] + .0722 * linear[2] > .19 ? "light" : "dark";
}
