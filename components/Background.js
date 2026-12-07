// Contour map of Medetsiz (3524 m) in the Bolkar Mountains, the next summit on my list.
// The lines come from public/medetsiz.svg; the colour is --map-ink in globals.css.
export default function Background({ map = true }) {
  if (!map) return null;
  return <div aria-hidden="true" className="map pointer-events-none fixed inset-0 z-0" />;
}
