import { experience } from '../data/resume.js';
import { rich } from '../lib/rich.jsx';
import useTitle from '../hooks/useTitle.js';
import WorkStudiesSection from './WorkStudies.jsx';

// The experience page, one page for everything (with a jump list at the top, as on the projects page). Each company is laid out as in 2021: the company, then each role there (its title and where and when on the left, its
// skills on the right), then the story with its pictures in a column beside it (their alt text describes them; there are no visible captions).
// In the order of the resume, newest first: each job is its own section, so the timeline reads straight down (the Intuit
// co-op in San Diego comes after PayJoy, not with the current Intuit role).
const ENTRIES = [{ id: 'intuit', job: 0 }, { id: 'payjoy', job: 1 }, { id: 'intuit-coop', job: 2 }, { id: 'nokia', job: 3 }];

// The jump list names each job "Role, Company" (a section's own heading is just the role, with the company, place and years under it).
const titleOf = (entry) => `${experience[entry.job].roles[0].title}, ${experience[entry.job].company}`;

// The jump list at the top: each job (work studies, at the bottom, has its own title and isn't listed).
const SECTIONS = ENTRIES.map((entry) => ({ id: entry.id, title: titleOf(entry) }));

// The pieces of a job's text, in order: each story paragraph, then the list, then what comes after it.
function pieces(job) {
  const list = [];
  [].concat(job.story || []).forEach((text) => list.push({ kind: 'p', text }));
  if (job.bullets) list.push({ kind: 'ul', items: job.bullets });
  [].concat(job.after || []).forEach((text) => list.push({ kind: 'p', text }));
  return list;
}

// One section: the role, then the company, place and years in one line under it, on the left, with the story and its skills, and the pictures in a
// column on the right, their top level with the role's heading. The text never wraps under the pictures; on a
// phone the pictures sit under the text.
function Entry({ entry, first }) {
  const job = experience[entry.job];
  const photos = job.photos || [];
  return (
    <section id={entry.id} aria-labelledby={`${entry.id}-title`}>
      {!first && <hr className="divider" />}
      <article className="job text-container entry">
        <div className="entry__main">
          <h2 className="company" id={`${entry.id}-title`}>
            {job.roles[0].title}
          </h2>
          <p className="job__where">
            {job.company} — {job.location} — {job.roles[0].dates}
          </p>

          {pieces(job).map((part, i) =>
            part.kind === 'p' ? (
              <p key={i}>{rich(part.text)}</p>
            ) : (
              <ul key={i}>
                {part.items.map((item) => (
                  <li key={item}>{rich(item)}</li>
                ))}
              </ul>
            )
          )}
          {job.skills?.length > 0 && (
            <p className="job__skills">
              <span className="job__skills-label">Skills used:</span>{' '}
              {job.skills.map((skill, i) => (
                <span key={skill}>
                  {i > 0 && ' • '}
                  {skill}
                </span>
              ))}
            </p>
          )}
        </div>

        {photos.length > 0 && (
          <div className="entry__photos">
            {photos.map((photo) => (
              <figure key={photo.src} className={`side-photo${job.natural ? ' is-phone' : ''}`}>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  style={
                    photo.ratio
                      ? { aspectRatio: photo.ratio, objectFit: 'cover', objectPosition: photo.position }
                      : photo.position
                        ? { objectPosition: photo.position }
                        : undefined
                  }
                />
              </figure>
            ))}
          </div>
        )}
      </article>
    </section>
  );
}

export default function Experience() {
  useTitle('Professional Experience');
  return (
    <div className="page">
      <p className="page-title">Experience</p>
      <div className="text-container" style={{ marginBottom: 'var(--s-5)' }}>
        <h1>Professional Experience</h1>
        <p className="jump">
          <strong>Scroll down to: </strong>
          {SECTIONS.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.title}
            </a>
          ))}
        </p>
      </div>

      {ENTRIES.map((entry, n) => (
        <Entry key={entry.id} entry={entry} first={n === 0} />
      ))}

      <hr className="divider" />
      <WorkStudiesSection />
    </div>
  );
}
