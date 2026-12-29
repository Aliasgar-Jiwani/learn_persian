import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useChapter } from '../hooks/useChapter';
import { useProgress } from '../hooks/useProgress';
import SpeakButton from '../components/SpeakButton';
import StepLayout from '../components/StepLayout';
import { Icon } from '../components/Art';
import './SummaryPage.css';

export default function SummaryPage() {
  const { id } = useParams();
  const chapter = useChapter(id);
  const { markComplete, progress, getCompletionPercent } = useProgress(id);

  // Opening the summary counts as doing it
  useEffect(() => {
    if (chapter && !progress.summary) markComplete('summary');
  }, [chapter, progress.summary, markComplete]);

  if (!chapter) return <div className="page-loading">Loading…</div>;

  const summary = chapter.summary;
  const percent = getCompletionPercent();

  return (
    <StepLayout
      currentStep={1}
      totalSteps={1}
      onCloseUrl={`/chapter/${id}`}
      onContinue={() => window.location.hash = `/chapter/${id}`}
      continueLabel="Back to the lesson"
      continueVariant="primary"
    >
      <div className="summary-page">
        <div className="summary-page__header">
          <p className="summary-page__farsi" lang="fa" dir="rtl">{chapter.title}</p>
          <h1 className="summary-page__title">{chapter.title_english} summary</h1>
        </div>

        <div className="summary-page__content">
        {/* Sentence Structures */}
        <section className="summary-section">
          <h2 className="summary-section__title">Sentence structures</h2>
          <div className="summary-section__grid">
            {summary.sentence_structures.map((struct, i) => (
              <div key={i} className="structure-card">
                <div className="structure-card__type">{struct.type}</div>
                <div className="structure-card__formula" dir="rtl">{struct.structure_farsi}</div>
                <div className="structure-card__example">
                  <span dir="rtl" className="structure-card__farsi">{struct.example_farsi}</span>
                  <span className="structure-card__english">{struct.example_english}</span>
                </div>
                <SpeakButton text={struct.example_farsi} size="small" />
              </div>
            ))}
          </div>
        </section>

        {/* Verb Stems Table */}
        {summary.verb_table?.length > 0 && (
          <section className="summary-section">
            <h2 className="summary-section__title">Verb stems</h2>
            <div className="verb-table-wrap">
              <table className="verb-table">
                <thead>
                  <tr>
                    <th>Infinitive</th>
                    <th>Present stem</th>
                    <th>Past stem</th>
                    <th>English</th>
                  </tr>
                </thead>
                <tbody>
                  {summary.verb_table.map((v, i) => (
                    <tr key={i}>
                      <td>
                        <div className="verb-table__fa" dir="rtl">{v.infinitive_farsi}</div>
                        <div className="verb-table__tr">{v.infinitive_transliteration}</div>
                      </td>
                      <td>
                        <div className="verb-table__fa" dir="rtl">{v.present_stem_farsi}</div>
                        <div className="verb-table__tr">{v.present_stem_transliteration}</div>
                      </td>
                      <td>
                        <div className="verb-table__fa" dir="rtl">{v.past_stem_farsi}</div>
                        <div className="verb-table__tr">{v.past_stem_transliteration}</div>
                      </td>
                      <td className="verb-table__en">{v.english}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Verb Conjugation Tables */}
        {summary.conjugation_tables?.length > 0 && (
          <section className="summary-section">
            <h2 className="summary-section__title">Present and past conjugations</h2>
            <div className="conj-grid">
              {summary.conjugation_tables.map((table, i) => (
                <div key={i} className="conj-card">
                  <div className="conj-card__header">
                    <span className="conj-card__inf" dir="rtl">{table.infinitive_farsi}</span>
                    <span className="conj-card__en">{table.english}</span>
                  </div>
                  <div className="verb-table-wrap">
                    <table className="verb-table">
                      <thead>
                        <tr>
                          <th>Pronoun</th>
                          <th>Present</th>
                          <th>Past</th>
                        </tr>
                      </thead>
                      <tbody>
                        {table.forms.map((f, j) => (
                          <tr key={j}>
                            <td dir="rtl" className="verb-table__fa">{f.pronoun_farsi}</td>
                            <td>
                              <div className="verb-table__fa" dir="rtl">{f.present_farsi}</div>
                              <div className="verb-table__tr">{f.present_transliteration}</div>
                            </td>
                            <td>
                              <div className="verb-table__fa" dir="rtl">{f.past_farsi}</div>
                              <div className="verb-table__tr">{f.past_transliteration}</div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Vocabulary Groups */}
        <section className="summary-section">
          <h2 className="summary-section__title">Key vocabulary</h2>
          {Object.entries(summary.vocabulary_groups).map(([group, words]) => (
            <div key={group} className="vocab-group">
              <h3 className="vocab-group__title">{group.replace(/_/g, ' ')}</h3>
              <div className="vocab-group__words">
                {words.map((word, i) => (
                  <div key={i} className="vocab-word-chip" dir="rtl">
                    <span>{word}</span>
                    <SpeakButton text={word} size="small" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Dictation Section */}
        {chapter.dictation_section && (
          <section className="summary-section">
            <h2 className="summary-section__title">{chapter.dictation_section.title_english}</h2>
            <p className="summary-section__note">{chapter.dictation_section.phoneme_note}</p>
            
            {/* Chapter 1 style: spelling_groups */}
            {chapter.dictation_section.spelling_groups && chapter.dictation_section.spelling_groups.map((group, i) => (
              <div key={i} className="dictation-group">
                <div className="dictation-group__row">
                  <div className="dictation-group__col">
                    <h4>Written with kasra (short vowel)</h4>
                    <div className="dictation-words">
                      {group.written_with_kasra.map((w, j) => (
                        <span key={j} className="dictation-word" dir="rtl">{w}</span>
                      ))}
                    </div>
                  </div>
                  <div className="dictation-group__col">
                    <h4>Written with ه (he)</h4>
                    <div className="dictation-words">
                      {group.written_with_he.map((w, j) => (
                        <span key={j} className="dictation-word" dir="rtl">{w}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Chapter 2+ style: sound_groups */}
            {chapter.dictation_section.sound_groups?.length > 0 && (
              <div className="dictation-sounds">
                {chapter.dictation_section.letter && (
                  <div className="dictation-sounds__letter" dir="rtl">
                    <span className="dictation-sounds__letter-char">{chapter.dictation_section.letter}</span>
                  </div>
                )}
                <div className="dictation-sounds__groups">
                  {chapter.dictation_section.sound_groups.map((group, i) => (
                    <div key={i} className="sound-group">
                      <div className="sound-group__header">
                        <span className="sound-group__sound">/{group.sound}/</span>
                        <span className="sound-group__desc">{group.description}</span>
                      </div>
                      <div className="sound-group__examples">
                        {group.examples.map((ex, j) => (
                          <div key={j} className="sound-group__example">
                            <span className="sound-group__farsi" dir="rtl">{ex.farsi}</span>
                            <span className="sound-group__translit">{ex.transliteration}</span>
                            <span className="sound-group__english">{ex.english}</span>
                            <SpeakButton text={ex.farsi} size="small" />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Completion Badge */}
        {percent === 100 && (
          <div className="summary-page__complete">
            <div className="complete-badge">
              <Icon name="trophy" className="complete-badge__icon" />
              <h2>Lesson complete</h2>
              <p>You have finished all five sections of {chapter.title_english}.</p>
              <Link to="/" className="btn btn--saffron">Choose the next lesson</Link>
            </div>
          </div>
        )}
        </div>
      </div>
    </StepLayout>
  );
}
