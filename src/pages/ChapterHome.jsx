import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check, ChevronRight } from 'lucide-react';
import { chapters, getChapter } from '../data/chapters';
import { getFigure } from '../data/imageMap';
import { useChapter } from '../hooks/useChapter';
import { SECTIONS, nextSection, useProgress } from '../hooks/useProgress';
import Arch from '../components/Arch';
import './ChapterHome.css';

const count = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

function describe(chapter) {
  return {
    vocabulary: ['Vocabulary', 'Picture cards with sound', null],
    patterns: ['Patterns', 'How the sentences are built', count(chapter.patterns?.length || 0, 'pattern')],
    reading: ['Reading', 'Read, listen, and tap a word for its meaning', count(chapter.reading_texts?.length || 0, 'text')],
    exercises: ['Exercises', 'Check what you remember', count(chapter.exercises?.length || 0, 'question')],
    summary: ['Summary', 'Key words, tables and spelling on one page', null],
  };
}

const persianDigits = ['۱', '۲', '۳', '۴', '۵'];

export default function ChapterHome() {
  const { id } = useParams();
  const meta = getChapter(id);
  const chapter = useChapter(id);
  const { progress } = useProgress(id);

  if (!meta) {
    return (
      <div className="chapter-missing">
        <h1>This lesson doesn’t exist</h1>
        <p>There are {chapters.length} lessons. Choose one from the list.</p>
        <Link to="/" className="btn btn--primary">See all lessons</Link>
      </div>
    );
  }

  if (!chapter) return <div className="page-loading">Loading…</div>;

  const next = nextSection(progress);
  const details = describe(chapter);
  const index = chapters.indexOf(meta);
  const previousLesson = chapters[index - 1];
  const nextLesson = chapters[index + 1];

  return (
    <div className="chapter">
      <header className="chapter__header">
        <div className="chapter__header-inner">
          <div className="chapter__titles">
            <Link to="/" className="chapter__back"><ArrowLeft size={18} aria-hidden="true" /> All lessons</Link>
            <p className="chapter__farsi" lang="fa" dir="rtl">{chapter.title}</p>
            <h1 className="chapter__topic">Lesson {meta.chapter}: {meta.topic}</h1>
            <p className="chapter__about">{meta.about}</p>
          </div>
          <Arch tone={meta.tone} className="chapter__arch">
            <img src={getFigure(meta.art)} alt="" />
          </Arch>
        </div>
      </header>

      <div className="chapter__body">
        <ol className="steps">
          {SECTIONS.map((key, i) => {
            const [title, about, amount] = details[key];
            const isDone = Boolean(progress[key]);
            const isNext = key === next;
            return (
              <li key={key} className={`step ${isDone ? 'step--done' : ''} ${isNext ? 'step--next' : ''}`}>
                <span className="step__marker" aria-hidden="true">
                  {isDone ? <Check size={20} strokeWidth={3} /> : <span lang="fa">{persianDigits[i]}</span>}
                </span>
                <Link to={`/chapter/${id}/${key}`} className="step__link">
                  <span className="step__text">
                    <span className="step__title">{title}</span>
                    <span className="step__about">{about}</span>
                  </span>
                  {amount && <span className="step__amount">{amount}</span>}
                  {isNext
                    ? <span className="step__go">{i === 0 ? 'Start' : 'Continue'}</span>
                    : <ChevronRight size={22} className="step__chevron" aria-hidden="true" />}
                  {isDone && <span className="visually-hidden">Done</span>}
                </Link>
              </li>
            );
          })}
        </ol>

        <nav className="chapter__siblings" aria-label="Other lessons">
          {previousLesson ? (
            <Link to={`/chapter/${previousLesson.id}`}><span>Previous</span>{previousLesson.topic}</Link>
          ) : <span />}
          {nextLesson && (
            <Link to={`/chapter/${nextLesson.id}`} className="chapter__sibling-next"><span>Next</span>{nextLesson.topic}</Link>
          )}
        </nav>
      </div>
    </div>
  );
}
