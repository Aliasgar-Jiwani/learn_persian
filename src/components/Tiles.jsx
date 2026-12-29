import './Tiles.css';
import { SECTIONS } from '../hooks/useProgress';

/** Five kashi tiles, one per section; a tile is glazed once its section is done. */
export default function Tiles({ progress }) {
  const done = SECTIONS.filter(s => progress[s]).length;
  return (
    <span className="tiles" role="img" aria-label={`${done} of ${SECTIONS.length} sections done`}>
      {SECTIONS.map(s => (
        <span key={s} className={`tiles__tile ${progress[s] ? 'tiles__tile--done' : ''}`} />
      ))}
    </span>
  );
}
