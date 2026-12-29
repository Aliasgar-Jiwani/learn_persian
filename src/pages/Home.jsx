import { Link } from 'react-router-dom';
import { BookMarked, Check } from 'lucide-react';
import { chapters } from '../data/chapters';
import { getFigure } from '../data/imageMap';
import { getJourney, useProgress } from '../hooks/useProgress';
import Arch from '../components/Arch';
import Tiles from '../components/Tiles';
import './Home.css';

const GLOSSARY_COUNT = 426;
const sectionNames = {
  vocabulary: 'Vocabulary',
  patterns: 'Patterns',
  reading: 'Reading',
  exercises: 'Exercises',
  summary: 'Summary',
};

function LessonCard({ chapter, isCurrent }) {
  const { progress, getCompletionPercent } = useProgress(chapter.id);
  const isComplete = getCompletionPercent() === 100;

  return (
    <li>
      <Link to={`/chapter/${chapter.id}`} className={`lesson-card ${isCurrent ? 'lesson-card--current' : ''}`}>
        <Arch tone={chapter.tone} className="lesson-card__arch">
          <img src={getFigure(chapter.art)} alt="" loading="lazy" />
        </Arch>
        <span className="lesson-card__body">
          <span className="lesson-card__top">
            <span className="lesson-card__number">Lesson {chapter.chapter}</span>
            <span className="lesson-card__farsi" lang="fa" dir="rtl">{chapter.farsi}</span>
          </span>
          <span className="lesson-card__topic">{chapter.topic}</span>
          <span className="lesson-card__about">{chapter.about}</span>
          <span className="lesson-card__foot">
            <Tiles progress={progress} />
            {isComplete && <span className="lesson-card__done"><Check size={16} aria-hidden="true" /> Complete</span>}
            {!isComplete && isCurrent && <span className="lesson-card__next">Up next</span>}
          </span>
        </span>
      </Link>
    </li>
  );
}

export default function Home() {
  const { done, total, current, section } = getJourney(chapters);
  const hour = new Date().getHours();
  const [greetingFa, greetingEn] =
    hour < 12 ? ['صبح بخیر', 'Good morning'] : hour < 17 ? ['عصر بخیر', 'Good afternoon'] : ['شب بخیر', 'Good evening'];

  return (
    <div className="home">
      <header className="hero">
        <div className="hero__inner">
          <div className="hero__text">
            <p className="hero__greeting">
              <span lang="fa" dir="rtl">{greetingFa}</span>
              <span>{greetingEn}</span>
            </p>
            <h1 className="hero__title">
              <span className="hero__title-fa" lang="fa" dir="rtl">فارسی بیاموزید</span>
              <span className="hero__title-en">Learn Persian, step by step</span>
            </h1>
            <p className="hero__desc">
              Ten short lessons with pictures, recorded pronunciation and practice. Free, with no account needed.
            </p>
            <div className="hero__actions">
              {current ? (
                <Link to={done > 0 ? `/chapter/${current.id}/${section}` : `/chapter/${current.id}`} className="btn btn--saffron btn--large">
                  {done > 0 ? `Continue lesson ${current.chapter}: ${sectionNames[section]}` : 'Start lesson 1'}
                </Link>
              ) : (
                <Link to="/glossary" className="btn btn--saffron btn--large">Review the glossary</Link>
              )}
            </div>
            {done > 0 && (
              <div className="hero__progress">
                <div className="hero__progress-track">
                  <div className="hero__progress-fill" style={{ width: `${(done / total) * 100}%` }} />
                </div>
                <span>{done} of {total} sections done</span>
              </div>
            )}
          </div>
          <div className="hero__scene">
            <span className="hero__arch" aria-hidden="true"><span className="hero__arch-pane" /></span>
            <img src={getFigure('hero')} alt="A father in a thobe and shemagh, a mother in hijab, and their son and daughter" className="hero__family" />
          </div>
        </div>
      </header>

      <section className="lessons" aria-labelledby="lessons-title">
        <h2 id="lessons-title" className="lessons__title">Lessons</h2>
        <ol className="lessons__grid">
          {chapters.map(chapter => (
            <LessonCard key={chapter.id} chapter={chapter} isCurrent={current?.id === chapter.id} />
          ))}
        </ol>

        <Link to="/glossary" className="glossary-link">
          <BookMarked size={28} aria-hidden="true" />
          <span className="glossary-link__text">
            <span className="glossary-link__title">Glossary</span>
            <span className="glossary-link__about">Search {GLOSSARY_COUNT} words, verbs and phrases</span>
          </span>
          <span className="glossary-link__farsi" lang="fa" dir="rtl">ضمیمه</span>
        </Link>
      </section>
    </div>
  );
}
