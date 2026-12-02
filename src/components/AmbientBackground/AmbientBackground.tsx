import './AmbientBackground.scss';

/** Soft, slowly drifting colour fields behind the whole experience. */
export function AmbientBackground() {
  return (
    <div className="ambient" aria-hidden="true">
      <span className="ambient__blob ambient__blob--one" />
      <span className="ambient__blob ambient__blob--two" />
      <span className="ambient__blob ambient__blob--three" />
      <span className="ambient__blob ambient__blob--four" />
    </div>
  );
}
