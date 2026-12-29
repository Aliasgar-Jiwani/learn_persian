import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useChapter } from '../hooks/useChapter';
import { useProgress } from '../hooks/useProgress';
import SpeakButton from '../components/SpeakButton';
import StepLayout from '../components/StepLayout';
import Finished from '../components/Finished';
import { getPortrait } from '../data/imageMap';
import { useStepIndex } from '../hooks/useStepIndex';
import './ReadingPage.css';

const modes = [
  { key: 'farsi', label: 'Farsi only' },
  { key: 'translit', label: 'With pronunciation' },
  { key: 'english', label: 'With English' },
];

export default function ReadingPage() {
  const { id } = useParams();
  const chapter = useChapter(id);
  const { markComplete } = useProgress(id);
  const [mode, setMode] = useState('translit');
  const [tooltip, setTooltip] = useState(null);
  const [savedText, setActiveText, forgetPosition] = useStepIndex(id, 'reading');
  const [isFinished, setIsFinished] = useState(false);

  if (!chapter) return <div className="page-loading">Loading…</div>;

  const texts = chapter.reading_texts || [];
  const activeText = Math.min(savedText, Math.max(0, texts.length - 1));
  const currentText = texts[activeText];
  const characters = chapter.named_characters || [];

  function handleContinue() {
    if (activeText < texts.length - 1) {
      setActiveText(activeText + 1);
    } else {
      markComplete('reading');
      forgetPosition();
      setIsFinished(true);
    }
  }

  function handleBack() {
    if (activeText > 0) {
      setActiveText(activeText - 1);
    }
  }

  // Build a simple word lookup from chapter vocabulary
  function lookupWord(farsiWord) {
    const clean = farsiWord.replace(/[.،؟!]/g, '').trim();
    const allVocab = [
      ...(chapter.vocabulary?.nouns_objects || []),
      ...(chapter.vocabulary?.nouns_general || []),
      ...(chapter.vocabulary?.nouns_school || []),
      ...(chapter.vocabulary?.nouns_food || []),
      ...(chapter.vocabulary?.nouns_people || []),
      ...(chapter.vocabulary?.family || []),
      ...(chapter.vocabulary?.nouns_places || []),
      ...(chapter.vocabulary?.nouns_professions || []),
      ...(chapter.vocabulary?.nouns_body || []),
      ...(chapter.vocabulary?.nouns_objects_and_body || []),
      ...(chapter.vocabulary?.body_parts || []),
      ...(chapter.vocabulary?.clothing || []),
      ...(chapter.vocabulary?.colors || []),
      ...(chapter.vocabulary?.nouns_time || []),
      ...(chapter.vocabulary?.time_words || []),
      ...(chapter.vocabulary?.nouns_time_nature || []),
      ...(chapter.vocabulary?.nouns_nature || []),
      ...(chapter.vocabulary?.days_of_week || []),
      ...(chapter.vocabulary?.months || []),
      ...(chapter.vocabulary?.seasons || []),
      ...(chapter.vocabulary?.numbers || []),
      ...(chapter.vocabulary?.ordinals || []),
      ...(chapter.vocabulary?.nouns_animals || []),
      ...(chapter.vocabulary?.nouns_school_and_culture || []),
      ...(chapter.vocabulary?.function_words || []),
      ...(chapter.vocabulary?.expressions || []),
      ...(chapter.vocabulary?.pronouns || []),
      ...(chapter.vocabulary?.verbs || []),
      ...(chapter.vocabulary?.to_be_forms || []),
      ...(chapter.vocabulary?.to_be_negative_forms || []),
      ...(chapter.vocabulary?.have_forms || []),
      ...(chapter.vocabulary?.have_negative_forms || []),
      ...(chapter.vocabulary?.subject_vocab || []),
      ...(chapter.adjectives || []),
    ];
    const found = allVocab.find(v => v.farsi === clean);
    if (found) {
      return { farsi: found.farsi, transliteration: found.transliteration, english: found.english };
    }
    // Check adjective opposites
    for (const adj of (chapter.adjectives || [])) {
      if (adj.opposite && adj.opposite.farsi === clean) {
        return { farsi: adj.opposite.farsi, transliteration: adj.opposite.transliteration, english: adj.opposite.english };
      }
    }
    return null;
  }

  function handleWordClick(e, word) {
    const lookup = lookupWord(word);
    if (lookup) {
      const rect = e.target.getBoundingClientRect();
      setTooltip({
        ...lookup,
        x: rect.left + rect.width / 2,
        y: rect.top,
      });
      setTimeout(() => setTooltip(null), 3000);
    }
  }

  if (isFinished) {
    return (
      <StepLayout
        currentStep={texts.length}
        totalSteps={texts.length}
        onCloseUrl={`/chapter/${id}`}
        onContinue={() => window.location.hash = `/chapter/${id}`}
        onBack={() => setIsFinished(false)}
        continueLabel="Back to the lesson"
        continueVariant="success"
      >
        <Finished title="Reading finished">
          <p>You have read every text in this lesson. Test yourself with the exercises next.</p>
        </Finished>
      </StepLayout>
    );
  }

  if (!currentText) return <div className="page-loading">This lesson has no reading texts.</div>;

  return (
    <StepLayout
      currentStep={activeText}
      totalSteps={texts.length}
      onCloseUrl={`/chapter/${id}`}
      onContinue={handleContinue}
      onBack={activeText > 0 ? handleBack : undefined}
      continueLabel={activeText === texts.length - 1 ? "Finish reading" : "Next text"}
    >
      <div className="reading-content" onClick={() => setTooltip(null)}>
        {/* Character Intro */}
        {characters.length > 0 && activeText === 0 && (
          <div className="reading-characters">
            {characters.map((char, i) => (
              <div key={i} className="character-chip">
                <img src={getPortrait(char)} alt="" className="character-chip__avatar" />
                <div>
                  <span className="character-chip__name" dir="rtl">{char.name_farsi}</span>
                  <span className="character-chip__translit">{char.name_transliteration}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Mode Toggle */}
        <div className="reading-modes">
          {modes.map(m => (
            <button
              key={m.key}
              className={`mode-btn ${mode === m.key ? 'mode-btn--active' : ''}`}
              onClick={() => setMode(m.key)}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Reading Text */}
        <div className="reading-card">
          <div className="reading-card__title">
            <span className="reading-card__title-fa" lang="fa" dir="rtl">{currentText.title}</span>
            <span className="reading-card__title-en">{currentText.title_english}</span>
            <span className="reading-card__hint">Tap a word to see what it means.</span>
          </div>

          <div className="reading-card__sentences">
            {currentText.sentences.map((sentence) => (
              <div key={sentence.id} className="sentence-block">
                <div className="sentence-block__farsi" dir="rtl">
                  {sentence.farsi.split(' ').map((word, wIdx) => (
                    <span
                      key={wIdx}
                      className="sentence-word"
                      onClick={(e) => { e.stopPropagation(); handleWordClick(e, word); }}
                    >
                      {word}{' '}
                    </span>
                  ))}
                </div>
                {(mode === 'translit' || mode === 'english') && (
                  <div className="sentence-block__translit">{sentence.transliteration}</div>
                )}
                {mode === 'english' && (
                  <div className="sentence-block__english">{sentence.english}</div>
                )}
                <div className="sentence-block__audio">
                  <SpeakButton text={sentence.farsi} size="small" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tooltip */}
        {tooltip && (
          <div
            className="word-tooltip"
            style={{
              left: `${Math.max(100, Math.min(tooltip.x, window.innerWidth - 100))}px`,
              top: `${tooltip.y - 70}px`,
            }}
          >
            <div className="word-tooltip__farsi" dir="rtl">{tooltip.farsi}</div>
            <div className="word-tooltip__translit">{tooltip.transliteration}</div>
            <div className="word-tooltip__english">{tooltip.english}</div>
          </div>
        )}
      </div>
    </StepLayout>
  );
}
