import { leadershipShowcase, leadershipIntro, appearances, appearancesIntro } from '../data/resume.js';
import useTitle from '../hooks/useTitle.js';

// Leadership: the organizations I volunteer for and lead, then the conferences I've spoken at.
export default function Leadership() {
  useTitle('Leadership');
  return (
    <div className="page">
      <p className="page-title">Leadership</p>
      <div className="text-container" style={{ marginBottom: 'var(--s-5)' }}>
        <h1>Leadership</h1>
      </div>

      <section id="outside-of-work" className="text-container" aria-labelledby="outside-title">
        <h2 id="outside-title" style={{ marginBottom: 'var(--s-4)' }}>
          Outside of Work
        </h2>
        <p style={{ maxWidth: '44rem' }}>{leadershipIntro}</p>
        {leadershipShowcase.map((org) => (
          <article key={org.id} id={org.id} className="org" aria-labelledby={`${org.id}-name`}>
            <h3 id={`${org.id}-name`} style={{ margin: 0, color: 'var(--ink)', fontSize: '1.1rem', fontWeight: 600 }}>
              {org.organization}
            </h3>
            <ul className="org__roles">
              {org.roles.map((role) => (
                <li key={role.title}>
                  {role.title}, {role.dates}
                </li>
              ))}
            </ul>
            <div className="gallery">
              {org.photos.map((photo, n) => (
                <figure key={n}>
                  <img src={photo.src} alt={photo.alt} loading="lazy" />
                </figure>
              ))}
            </div>
          </article>
        ))}
      </section>

      <hr className="divider" />

      <section id="guest-appearances" className="text-container" aria-labelledby="guest-title">
        <h2 id="guest-title" style={{ marginBottom: 'var(--s-4)' }}>
          Guest Appearances
        </h2>
        <p style={{ maxWidth: '44rem' }}>{appearancesIntro}</p>
        <ul className="grid" style={{ marginTop: 'var(--s-5)' }}>
          {appearances.map((talk) => (
            <li key={talk.title} className="tile">
              <span className="tile__image">
                <img src={talk.photos[0].src} alt={talk.photos[0].alt} loading="lazy" />
              </span>
              <h3>{talk.title}</h3>
              <p>{talk.event}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
