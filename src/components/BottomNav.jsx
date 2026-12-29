import { Link, NavLink, useLocation } from 'react-router-dom';
import { LayoutGrid, Play, BookMarked } from 'lucide-react';
import { chapters } from '../data/chapters';
import { getJourney } from '../hooks/useProgress';
import './BottomNav.css';

/** A bar along the top on wide screens, and a tab bar along the bottom on phones. */
export default function SiteNav() {
  useLocation(); // re-read saved progress whenever the page changes
  const { current } = getJourney(chapters);
  const item = ({ isActive }) => `site-nav__item ${isActive ? 'site-nav__item--active' : ''}`;

  return (
    <nav className="site-nav" aria-label="Main">
      <div className="site-nav__inner">
        <Link to="/" className="site-nav__brand">
          <span className="site-nav__brand-fa" lang="fa" dir="rtl">فارسی</span>
          <span className="site-nav__brand-en">Learn Persian</span>
        </Link>
        <div className="site-nav__items">
          <NavLink to="/" end className={item}>
            <LayoutGrid aria-hidden="true" />
            <span>Lessons</span>
          </NavLink>
          {current && (
            <NavLink to={`/chapter/${current.id}`} className={item}>
              <Play aria-hidden="true" />
              <span>Lesson {current.chapter}</span>
            </NavLink>
          )}
          <NavLink to="/glossary" className={item}>
            <BookMarked aria-hidden="true" />
            <span>Glossary</span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
