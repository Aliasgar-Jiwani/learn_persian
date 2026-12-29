import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, X } from 'lucide-react';
import supplementary from '../data/chapters/supplementary_farsi.json';
import SpeakButton from '../components/SpeakButton';
import './GlossaryPage.css';

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'word', label: 'Words' },
  { key: 'verb', label: 'Verbs' },
  { key: 'phrase', label: 'Phrases' },
];

const ENTRIES = supplementary.entries || [];

function getSpokenText(farsi) {
  return farsi
    .replace(/\s*\([^)]*\)/g, '')
    .replace(/\//g, ' یا ')
    .trim();
}

export default function GlossaryPage() {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeLetter, setActiveLetter] = useState('all');

  const counts = useMemo(() => {
    const c = { all: ENTRIES.length, word: 0, verb: 0, phrase: 0 };
    for (const e of ENTRIES) {
      if (e.type && c[e.type] !== undefined) c[e.type] += 1;
    }
    return c;
  }, []);

  const letters = useMemo(() => {
    const seen = [];
    for (const e of ENTRIES) {
      const ch = e.farsi?.[0];
      if (ch && !seen.includes(ch)) seen.push(ch);
    }
    return seen;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ENTRIES.filter((entry) => {
      if (activeFilter !== 'all' && entry.type !== activeFilter) return false;
      if (activeLetter !== 'all' && entry.farsi?.[0] !== activeLetter) return false;
      if (!q) return true;
      return (
        entry.farsi?.includes(query.trim()) ||
        entry.transliteration?.toLowerCase().includes(q) ||
        entry.phonetic_book?.toLowerCase().includes(q) ||
        entry.english?.toLowerCase().includes(q) ||
        entry.note?.toLowerCase().includes(q)
      );
    });
  }, [query, activeFilter, activeLetter]);

  const grouped = useMemo(() => {
    const map = new Map();
    for (const entry of filtered) {
      const ch = entry.farsi?.[0] || '#';
      if (!map.has(ch)) map.set(ch, []);
      map.get(ch).push(entry);
    }
    return [...map.entries()];
  }, [filtered]);

  return (
    <div className="glossary-page">
      <header className="glossary-header">
        <div className="glossary-header__top">
          <Link to="/" className="glossary-back" aria-label="Back to Home">
            <ArrowLeft size={18} aria-hidden="true" /> All lessons
          </Link>
          <div className="glossary-header__titles">
            <h1 className="glossary-header__title-fa" dir="rtl">{supplementary.title}</h1>
            <p className="glossary-header__title-en">
              {supplementary.title_english}
            </p>
          </div>
        </div>
        <p className="glossary-header__desc">{supplementary.description}</p>

        {/* Search */}
        <div className="glossary-search">
          <Search size={18} className="glossary-search__icon" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search in Persian or English"
            className="glossary-search__input"
            aria-label="Search glossary"
          />
          {query && (
            <button
              type="button"
              className="glossary-search__clear"
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Type Filters */}
        <div className="glossary-filters" role="group" aria-label="Type of entry">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              className={`glossary-filter-btn ${activeFilter === f.key ? 'glossary-filter-btn--active' : ''}`}
              aria-pressed={activeFilter === f.key}
              onClick={() => setActiveFilter(f.key)}
            >
              <span>{f.label}</span>
              <span className="glossary-filter-btn__count">{counts[f.key]}</span>
            </button>
          ))}
        </div>

        {/* Persian Alphabet Filter */}
        <div className="glossary-letters" dir="rtl" aria-label="Filter by first letter">
          <button
            type="button"
            className={`glossary-letter-btn ${activeLetter === 'all' ? 'glossary-letter-btn--active' : ''}`}
            onClick={() => setActiveLetter('all')}
          >
            همه
          </button>
          {letters.map((ch) => (
            <button
              key={ch}
              type="button"
              className={`glossary-letter-btn ${activeLetter === ch ? 'glossary-letter-btn--active' : ''}`}
              onClick={() => setActiveLetter(activeLetter === ch ? 'all' : ch)}
            >
              {ch}
            </button>
          ))}
        </div>
      </header>

      <main className="glossary-content">
        <div className="glossary-results-meta">
          Showing {filtered.length} of {ENTRIES.length} entries
        </div>

        {grouped.length === 0 ? (
          <div className="glossary-empty">
            <p>No words match. Check the spelling, or clear the filters to search all {ENTRIES.length} entries.</p>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => {
                setQuery('');
                setActiveFilter('all');
                setActiveLetter('all');
              }}
            >
              Clear filters
            </button>
          </div>
        ) : (
          grouped.map(([letter, items]) => (
            <section key={letter} className="glossary-group">
              <div className="glossary-group__header">
                <span className="glossary-group__letter" dir="rtl">{letter}</span>
                <span className="glossary-group__count">{items.length}</span>
              </div>

              <div className="glossary-list">
                {items.map((entry) => (
                  <article key={entry.id} className="glossary-card">
                    <div className="glossary-card__main">
                      <div className="glossary-card__left">
                        <div className="glossary-card__english-row">
                          <span className="glossary-card__english">{entry.english}</span>
                          {entry.type && entry.type !== 'word' && (
                            <span className={`glossary-badge glossary-badge--${entry.type}`}>
                              {entry.type}
                            </span>
                          )}
                        </div>
                        <div className="glossary-card__phonetics">
                          <span className="glossary-card__translit">{entry.transliteration}</span>
                          {entry.phonetic_book && (
                            <span className="glossary-card__ipa">{entry.phonetic_book}</span>
                          )}
                        </div>
                      </div>

                      <div className="glossary-card__right">
                        <span className="glossary-card__farsi" dir="rtl">{entry.farsi}</span>
                        <SpeakButton text={getSpokenText(entry.farsi)} size="small" />
                      </div>
                    </div>

                    {entry.verb_stems && (
                      <div className="glossary-card__stems">
                        <div className="glossary-stem">
                          <span className="glossary-stem__label">Present stem</span>
                          <span className="glossary-stem__fa" dir="rtl">{entry.verb_stems.present.farsi}</span>
                          <span className="glossary-stem__tr">{entry.verb_stems.present.transliteration}</span>
                        </div>
                        <div className="glossary-stem">
                          <span className="glossary-stem__label">Past stem</span>
                          <span className="glossary-stem__fa" dir="rtl">{entry.verb_stems.past.farsi}</span>
                          <span className="glossary-stem__tr">{entry.verb_stems.past.transliteration}</span>
                        </div>
                      </div>
                    )}

                    {entry.note && (
                      <p className="glossary-card__note">{entry.note}</p>
                    )}
                  </article>
                ))}
              </div>
            </section>
          ))
        )}
      </main>
    </div>
  );
}
