import { useState } from 'react';
import { shuffle } from '../data/shuffle';
import SpeakButton from './SpeakButton';
import './exercises.css';

const commonWords = ['کتاب', 'میز', 'در', 'قلم', 'بزرگ', 'کوچک', 'نیست', 'است', 'مداد', 'دفتر'];

function buildWordBank(exercise) {
  if (exercise.options) return shuffle(exercise.options);
  const answer = exercise.answer_farsi;
  return shuffle([answer, ...shuffle(commonWords.filter(w => w !== answer)).slice(0, 3)]);
}

export default function FillBlank({ exercise, onComplete }) {
  const [userAnswer, setUserAnswer] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const [wordBank] = useState(() => buildWordBank(exercise));

  function handleSubmit() {
    const correct = userAnswer.trim() === exercise.answer_farsi;
    setIsCorrect(correct);
    setSubmitted(true);
    if (onComplete) onComplete(correct);
  }

  function handleWordBankClick(word) {
    if (!submitted) {
      setUserAnswer(word);
    }
  }

  return (
    <div className={`exercise-card ${submitted ? (isCorrect ? 'exercise-card--correct' : 'exercise-card--wrong') : ''}`}>
      <div className="exercise-card__type">Fill in the blank</div>
      
      <div className="exercise-card__question" dir="rtl">
        <span className="exercise-card__farsi-text">
          {exercise.question_farsi.replace('___', userAnswer || '______')}
        </span>
      </div>

      <div className="exercise-card__question-english">
        {exercise.question_english}
      </div>

      {!submitted && (
        <>
          <div className="exercise-card__word-bank">
            {wordBank.map((word, i) => (
              <button
                key={i}
                className={`word-chip ${userAnswer === word ? 'word-chip--selected' : ''}`}
                onClick={() => handleWordBankClick(word)}
                dir="rtl"
              >
                {word}
              </button>
            ))}
          </div>

          <button
            className="btn btn--primary btn--large exercise-card__submit"
            onClick={handleSubmit}
            disabled={!userAnswer}
          >
            Check answer
          </button>
        </>
      )}

      {submitted && (
        <div className="exercise-card__feedback">
          <div className={`feedback-badge ${isCorrect ? 'feedback-badge--correct' : 'feedback-badge--wrong'}`}>
            {isCorrect ? 'Correct' : 'Not quite'}
          </div>
          {!isCorrect && (
            <div className="exercise-card__answer">
              <span>Correct answer:</span>
              <span dir="rtl" className="exercise-card__farsi-text">{exercise.answer_farsi}</span>
              <span className="exercise-card__translit">{exercise.answer_transliteration}</span>
              <SpeakButton text={exercise.answer_farsi} size="small" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
