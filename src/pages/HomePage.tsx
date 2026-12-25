import { Link } from 'react-router-dom';
import { weekends } from '../data/weekends';
import { COURSE, homeLinks } from '../data/course';
import { WeekendCard } from '../components/WeekendCard';
import { CalendarStrip } from '../components/CalendarStrip';
import { downloadKind } from '../lib/links';
import { addDaysISO, formatDayMonthYear } from '../lib/date';

const FIRST_DAY = formatDayMonthYear(weekends[0].startISO);
const LAST_DAY = formatDayMonthYear(addDaysISO(weekends[weekends.length - 1].startISO, 1));

export function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero__inner">
            <p className="eyebrow">ETH Zürich, {COURSE.semester}</p>
            <h1>{COURSE.name}</h1>
            <div className="hero__rule" />
            <p className="hero__lead">
              Four weekends of lectures, coding exercises and projects, working from the
              optimization and neural network foundations through language models and agents to
              computer vision and generative models.
            </p>
            <dl className="hero__meta">
              <div>
                <dt>Weekends</dt>
                <dd>{weekends.length}</dd>
              </div>
              <div>
                <dt>Period</dt>
                <dd>
                  {FIRST_DAY} to {LAST_DAY}
                </dd>
              </div>
              <div>
                <dt>Format</dt>
                <dd>Friday 08:15 to 17:00, Saturday 08:15 to 13:00</dd>
              </div>
            </dl>
            {homeLinks.length > 0 && (
              <div className="hero__cta">
                {homeLinks.map((l) => (
                  <a
                    key={l.url}
                    className="btn btn--ghost"
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    {...(downloadKind(l.url) ? { download: '' } : {})}
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2>The four weekends</h2>
            <p>Select a weekend to see its full agenda and materials.</p>
          </div>

          <div className="card-grid">
            {weekends.map((w) => (
              <WeekendCard key={w.id} weekend={w} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section__head">
            <h2>Course calendar</h2>
            <p>Chronological overview of all weekends.</p>
          </div>
          <CalendarStrip />
          <div className="section__cta">
            <Link to="/calendar" className="btn">
              Open full calendar
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
