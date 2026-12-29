import { useEffect, useState } from 'react';
import { getFigure, loadIcon, peekIcon } from '../data/imageMap';
import './Art.css';

export function Icon({ name, className = '', alt = '' }) {
  const [loaded, setLoaded] = useState({ name: null, src: null });

  useEffect(() => {
    if (peekIcon(name)) return undefined;
    let cancelled = false;
    loadIcon(name)
      .then(src => {
        if (!cancelled) setLoaded({ name, src });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [name]);

  const src = peekIcon(name) || (loaded.name === name ? loaded.src : null);
  if (!src) return <span className={`art__icon ${className}`} aria-hidden="true" />;
  return <img src={src} alt={alt} className={`art__icon ${className}`} />;
}

/** Draws whatever getArt() / getSentenceArt() returned. `label` is the Persian word, used on calendar pages. */
export default function Art({ art, alt = '', label = '', className = '' }) {
  if (!art) return null;

  let picture = null;
  if (art.fig) {
    // people and scenes stand on the floor of the arch; w_ drawings of a single idea sit in its middle
    const place = art.fig.startsWith('w_') ? 'art__figure--centred' : '';
    picture = <img src={getFigure(art.fig)} alt={alt} className={`art__figure ${place}`} />;
  }
  else if (art.ico) picture = <Icon name={art.ico} alt={alt} className="art__icon--main" />;
  else if (art.txt) picture = <span className="art__text" lang="fa" dir="rtl">{art.txt}</span>;
  else if (art.col) picture = <span className="art__swatch" style={{ '--swatch': art.col }} role="img" aria-label={alt} />;
  else if (art.cal) {
    picture = (
      <span className="art__calendar" role="img" aria-label={alt}>
        <span className="art__calendar-word" lang="fa" dir="rtl">{label}</span>
      </span>
    );
  }

  return (
    <span className={`art ${className}`}>
      {picture}
      {art.badge && (
        <span className="art__badge">
          <Icon name={art.badge} />
        </span>
      )}
    </span>
  );
}
