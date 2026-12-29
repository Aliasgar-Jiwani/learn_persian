import { useState, useMemo, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useChapter } from '../hooks/useChapter';
import { useProgress } from '../hooks/useProgress';
import SpeakButton from '../components/SpeakButton';
import StepLayout from '../components/StepLayout';
import Finished from '../components/Finished';
import Arch from '../components/Arch';
import Art from '../components/Art';
import { getSentenceArt } from '../data/imageMap';
import { getChapter } from '../data/chapters';
import { useStepIndex } from '../hooks/useStepIndex';
import { Lightbulb, X } from 'lucide-react';
import './PatternsPage.css';

export default function PatternsPage() {
  const { id } = useParams();
  const chapter = useChapter(id);
  const { markComplete } = useProgress(id);
  const [savedIndex, setCurrentIndex, forgetPosition] = useStepIndex(id, 'patterns');
  const [isFinished, setIsFinished] = useState(false);
  const [showGrammarModal, setShowGrammarModal] = useState(false);

  useEffect(() => {
    if (!showGrammarModal) return undefined;
    const onKeyDown = e => e.key === 'Escape' && setShowGrammarModal(false);
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showGrammarModal]);

  // Flatten all patterns into a sequence of steps (examples)
  const steps = useMemo(() => {
    if (!chapter || !chapter.patterns) return [];
    const flat = [];
    chapter.patterns.forEach(pattern => {
      if (pattern.examples) {
        pattern.examples.forEach(ex => {
          flat.push({ pattern, example: ex });
        });
      }
    });
    return flat;
  }, [chapter]);

  if (!chapter) return <div className="page-loading">Loading…</div>;

  const currentIndex = Math.min(savedIndex, Math.max(0, steps.length - 1));
  const currentStep = steps[currentIndex];
  const { pattern, example } = currentStep || {};
  const simpleTable = pattern?.pronouns_table || pattern?.to_be_table || pattern?.have_table || pattern?.negative_table || pattern?.numbers_table || pattern?.number_table;
  const hasGrammarTip = pattern?.grammar_note || simpleTable || pattern?.conjugation_table;

  function handleContinue() {
    if (currentIndex < steps.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      markComplete('patterns');
      forgetPosition();
      setIsFinished(true);
    }
  }

  function handleBack() {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  }

  if (isFinished) {
    return (
      <StepLayout
        currentStep={steps.length}
        totalSteps={steps.length}
        onCloseUrl={`/chapter/${id}`}
        onContinue={() => window.location.hash = `/chapter/${id}`}
        onBack={() => setIsFinished(false)}
        continueLabel="Back to the lesson"
        continueVariant="success"
      >
        <Finished title="Patterns done">
          <p>You have seen every sentence pattern in this lesson. Now read them in a short text.</p>
        </Finished>
      </StepLayout>
    );
  }

  if (!currentStep) return <div className="page-loading">This lesson has no patterns.</div>;

  // Helpers for the current example
  const isYesNo = example.type === 'yes_no';
  const art = isYesNo ? null : getSentenceArt(example.english);

  return (
    <>
      <StepLayout
        currentStep={currentIndex}
        totalSteps={steps.length}
        onCloseUrl={`/chapter/${id}`}
        onContinue={handleContinue}
        onBack={currentIndex > 0 ? handleBack : undefined}
        continueLabel="Continue"
        continueVariant="primary"
      >
        {/* Pattern Header / Formula */}
        <div className="pattern-step__header">
          <div className="pattern-step__label">{pattern.label.startsWith('Pattern') ? pattern.label.split('—')[0].trim() : pattern.label}</div>
          <div className="pattern-step__formula">
            <div className="pattern-step__farsi" dir="rtl">{pattern.farsi}</div>
            <div className="pattern-step__english">{pattern.english}</div>
          </div>
          {hasGrammarTip && (
            <button className="pattern-step__tip-btn" onClick={() => setShowGrammarModal(true)}>
              <Lightbulb size={18} />
              <span>Grammar tip</span>
            </button>
          )}
        </div>

        {/* Current Example */}
        <div className="pattern-step__example-card">
          {!isYesNo ? (
            <div className="example-duo">
              {art && (
                <Arch tone={getChapter(id)?.tone} className="example-duo__arch">
                  <Art art={art} />
                </Arch>
              )}
              <div className="example-duo__text">
                <div className="example-duo__farsi" dir="rtl">{example.farsi}</div>
                <div className="example-duo__translit">{example.transliteration}</div>
                <div className="example-duo__english">{example.english}</div>
              </div>
              <SpeakButton text={example.farsi} size="large" />
            </div>
          ) : (
            <div className="example-duo example-duo--qa">
              <div className="example-duo__qa-row">
                <div className="example-duo__qa-label">Question</div>
                <div className="example-duo__text">
                  <div className="example-duo__farsi" dir="rtl">{example.question.farsi}</div>
                  <div className="example-duo__translit">{example.question.transliteration}</div>
                  <div className="example-duo__english">{example.question.english}</div>
                </div>
                <SpeakButton text={example.question.farsi} size="medium" />
              </div>
              
              <div className="example-duo__qa-row example-duo__qa-row--answer">
                <div 
                  className="example-duo__qa-label" 
                  style={{ color: example.correct_answer === 'yes' ? 'var(--color-correct)' : 'var(--color-wrong)' }}
                >
                  <span lang="fa" dir="rtl">{example.correct_answer === 'yes' ? 'بله' : 'خیر'}</span>
                </div>
                <div className="example-duo__text">
                  {example.explanation?.positive && (
                    <>
                      <div className="example-duo__farsi" dir="rtl">{example.explanation.positive.farsi}</div>
                      <div className="example-duo__english">{example.explanation.positive.english}</div>
                    </>
                  )}
                  {example.explanation?.negative && (
                    <>
                      <div className="example-duo__farsi" dir="rtl">{example.explanation.negative.farsi}</div>
                      <div className="example-duo__english">{example.explanation.negative.english}</div>
                      {example.explanation.correction && (
                        <div className="example-duo__correction">
                          
                          <span dir="rtl">{example.explanation.correction.farsi}</span>
                          <span> ({example.explanation.correction.english})</span>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </StepLayout>

      {/* Grammar Modal */}
      {showGrammarModal && hasGrammarTip && (
        <div className="modal-overlay" onClick={() => setShowGrammarModal(false)}>
          <div className="modal-content" role="dialog" aria-modal="true" aria-label="Grammar tip" onClick={e => e.stopPropagation()}>
            <button className="modal-close" aria-label="Close" onClick={() => setShowGrammarModal(false)}>
              <X size={24} />
            </button>
            <h3 className="modal-title">
              <Lightbulb size={24} className="modal-title-icon" />
              Grammar tip
            </h3>
            
            {pattern.grammar_note && (
              <p className="modal-note">{pattern.grammar_note}</p>
            )}

            {simpleTable && (
              <div className="modal-table-wrap">
                <table className="modal-table">
                  <thead>
                    <tr>
                      {pattern.number_table && <th>Number</th>}
                      <th>فارسی</th>
                      <th>English</th>
                    </tr>
                  </thead>
                  <tbody>
                    {simpleTable.map((pr, idx) => (
                      <tr key={idx}>
                        {pattern.number_table && <td dir="rtl" className="modal-table-fa">{pr.cardinal_farsi}</td>}
                        <td dir="rtl" className="modal-table-fa">{pr.farsi}</td>
                        <td className="modal-table-en">{pr.english}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {pattern.conjugation_table && (
              <div className="modal-table-wrap">
                <table className="modal-table">
                  <thead>
                    <tr>
                      <th>فارسی</th>
                      <th>Ending</th>
                      <th>Pronoun</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pattern.conjugation_table.map((row, idx) => (
                      <tr key={idx}>
                        <td dir="rtl" className="modal-table-fa">{row.pronoun_farsi} {row.verb_farsi}</td>
                        <td className="modal-table-en">{row.ending}</td>
                        <td className="modal-table-en">{row.english}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
