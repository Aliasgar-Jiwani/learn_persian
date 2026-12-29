import { useState, useMemo, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useChapter } from '../hooks/useChapter';
import { useProgress } from '../hooks/useProgress';
import { useStepIndex } from '../hooks/useStepIndex';
import { getChapter, loadPreviousChapterWords } from '../data/chapters';
import VocabCard from '../components/VocabCard';
import StepLayout from '../components/StepLayout';
import Finished from '../components/Finished';
import './VocabularyPage.css';

const categoryLabels = {
  nouns_objects: 'Object',
  nouns_general: 'General',
  nouns_school: 'School',
  nouns_food: 'Food & Drink',
  nouns_people: 'Person',
  family: 'Family',
  nouns_places: 'Place',
  nouns_professions: 'Profession',
  nouns_body: 'Body',
  nouns_objects_and_body: 'Object & Body',
  body_parts: 'Body Part',
  clothing: 'Clothing',
  colors: 'Colour',
  nouns_time: 'Time',
  time_words: 'Time',
  nouns_time_nature: 'Time & Nature',
  nouns_nature: 'Nature',
  days_of_week: 'Day of Week',
  months: 'Month',
  seasons: 'Season',
  numbers: 'Number',
  ordinals: 'Ordinal',
  nouns_animals: 'Animal',
  nouns_school_and_culture: 'School & Culture',
  function_words: 'Function Word',
  expressions: 'Expression',
  pronouns: 'Pronoun',
  verbs: 'Verb',
  to_be_forms: 'To Be (Affirmative)',
  to_be_negative_forms: 'To Be (Negative)',
  have_forms: 'To Have (Affirmative)',
  have_negative_forms: 'To Have (Negative)',
  subject_vocab: 'Subject',
  adjectives: 'Adjective'
};

export default function VocabularyPage() {
  const { id } = useParams();
  const chapter = useChapter(id);
  const { markComplete } = useProgress(id);
  const [savedIndex, setCurrentIndex, forgetPosition] = useStepIndex(id, 'vocabulary');
  const [isFinished, setIsFinished] = useState(false);
  const [prevWordsState, setPrevWordsState] = useState({ id: null, words: null });
  const previousWords = prevWordsState.id === id ? prevWordsState.words : null;

  useEffect(() => {
    let cancelled = false;
    loadPreviousChapterWords(id).then(words => {
      if (!cancelled) setPrevWordsState({ id, words });
    });
    return () => {
      cancelled = true;
    };
  }, [id]);

  const steps = useMemo(() => {
    if (!chapter || !previousWords) return [];

    const flat = [];

    // Add vocabulary
    if (chapter.vocabulary) {
      Object.keys(chapter.vocabulary).forEach(key => {
        const items = chapter.vocabulary[key];
        if (items) {
          items.forEach(item => {
            if (!previousWords.has(item.farsi)) {
              flat.push({ item, category: categoryLabels[key] || key, isAdjective: false });
            }
          });
        }
      });
    }

    // Add adjectives
    if (chapter.adjectives) {
      chapter.adjectives.forEach(item => {
        if (!previousWords.has(item.farsi)) {
          flat.push({ item, category: 'Adjective', isAdjective: true });
        }
      });
    }

    return flat;
  }, [chapter, previousWords]);

  if (!chapter || !previousWords) return <div className="page-loading">Loading…</div>;

  const currentIndex = Math.min(savedIndex, Math.max(0, steps.length - 1));
  const currentStep = steps[currentIndex];

  function handleContinue() {
    if (currentIndex < steps.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      markComplete('vocabulary');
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
        <Finished title="All words seen">
          <p>You went through {steps.length} new words. Next come the patterns that put them into sentences.</p>
        </Finished>
      </StepLayout>
    );
  }

  if (!currentStep) return <div className="page-loading">This lesson has no new words.</div>;

  return (
    <StepLayout
      currentStep={currentIndex}
      totalSteps={steps.length}
      onCloseUrl={`/chapter/${id}`}
      onContinue={handleContinue}
      onBack={currentIndex > 0 ? handleBack : undefined}
      continueLabel="Continue"
    >
      <VocabCard
        key={currentIndex} // a new card always starts picture side up
        item={currentStep.item}
        category={currentStep.category}
        tone={getChapter(id)?.tone}
        showOpposite={currentStep.isAdjective}
      />
    </StepLayout>
  );
}
