import { useState } from 'react';
import { RotateCw } from 'lucide-react';
import SpeakButton from './SpeakButton';
import Arch from './Arch';
import Art from './Art';
import { getArt } from '../data/imageMap';
import './VocabCard.css';

const difficultyLabels = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };

export default function VocabCard({ item, category, tone = 'sky', showOpposite = false }) {
  const [flipped, setFlipped] = useState(false);
  const art = getArt(item.english) || { txt: item.farsi };
  const opposite = showOpposite ? item.opposite : null;

  return (
    <div className="vocab">
      <div className={`vocab__card ${flipped ? 'vocab__card--flipped' : ''}`}>
        <div className="vocab__side vocab__side--front" inert={flipped}>
          <span className="vocab__category">{category}</span>
          <Arch tone={tone} className="vocab__arch">
            <Art art={art} label={item.farsi} />
          </Arch>
          <div className="vocab__word">
            <span className="vocab__farsi" lang="fa" dir="rtl">{item.farsi}</span>
            <SpeakButton text={item.farsi} size="large" />
          </div>
          <span className="vocab__translit vocab__translit--front">{item.transliteration}</span>
          <button type="button" className="vocab__flip" onClick={() => setFlipped(true)}>
            <RotateCw size={18} aria-hidden="true" /> Show the meaning
          </button>
        </div>

        <div className="vocab__side vocab__side--back" inert={!flipped}>
          <span className="vocab__category">{category}</span>
          <div className="vocab__answer">
            <span className="vocab__farsi vocab__farsi--big" lang="fa" dir="rtl">{item.farsi}</span>
            <span className="vocab__translit">{item.transliteration}</span>
            <span className="vocab__english">{item.english}</span>
            <SpeakButton text={item.farsi} size="large" />
            {item.difficulty && difficultyLabels[item.difficulty] && (
              <span className={`vocab__difficulty vocab__difficulty--${item.difficulty}`}>{difficultyLabels[item.difficulty]} word</span>
            )}
          </div>
          {opposite && (
            <div className="vocab__opposite">
              <span className="vocab__opposite-label">Opposite</span>
              <span className="vocab__opposite-text">
                <span className="vocab__opposite-farsi" lang="fa" dir="rtl">{opposite.farsi}</span>
                <span>{opposite.transliteration}</span>
                <span>{opposite.english}</span>
              </span>
              <SpeakButton text={opposite.farsi} size="small" />
            </div>
          )}
          <button type="button" className="vocab__flip" onClick={() => setFlipped(false)}>
            <RotateCw size={18} aria-hidden="true" /> Back to the picture
          </button>
        </div>
      </div>
    </div>
  );
}
