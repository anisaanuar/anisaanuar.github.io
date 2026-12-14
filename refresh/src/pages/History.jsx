import { history } from '../data/history.js';
import useTitle from '../hooks/useTitle.js';

// A virtual time machine: every version of this portfolio, newest first, each opening its archived build.
export default function History() {
  useTitle('Portfolio history');
  return (
    <div className="page">
      <p className="page-title">Projects</p>
      <div className="text-container">
        <h1>Portfolio history</h1>
        <p style={{ maxWidth: '44rem' }}>
          Any other designers out there who also change their portfolio every year, or is it just me? Each “new” portfolio
          shows my growth in more ways than one. Step into the time machine.
        </p>
        <ul className="timeline">
          {history.map((entry) => (
            <li key={entry.year}>
              <a href={entry.href}>
                <img src={entry.image} alt="" loading="lazy" />
              </a>
              <div>
                <span className="year">{entry.year}</span>
                <h2>
                  <a href={entry.href}>{entry.title}</a>
                </h2>
                <p>{entry.blurb}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
