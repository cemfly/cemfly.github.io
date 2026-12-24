// Medetsiz (3524 m), been up there. Line colour is --map-ink in globals.css.
export default function Background({ map = true }) {
  if (!map) return null;
  return <div aria-hidden="true" className="map pointer-events-none fixed inset-0 z-0" />;
}
