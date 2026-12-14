import { workStudies } from '../data/workstudies.js';
import { rich } from '../lib/rich.jsx';

// Work studies, carried over from the 2021 site: a short story for each on-campus job. This is the last section of the
// Experience page.
function Block({ block }) {
  if (block.type === 'p') return <p>{rich(block.text)}</p>;
  return (
    <figure className="post">
      {block.type === 'video' ? (
        <video controls preload="metadata" playsInline src={block.src} />
      ) : (
        <img src={block.src} alt={block.caption || ''} loading="lazy" />
      )}
      {block.caption && <figcaption>{block.caption}</figcaption>}
    </figure>
  );
}

export default function WorkStudiesSection() {
  return (
    <section id="work-studies" className="text-container" aria-labelledby="work-studies-title">
      <p className="page-title">Experience</p>
      <h1 id="work-studies-title" style={{ marginBottom: 'var(--s-5)' }}>
        Work Studies
      </h1>

      {workStudies.map((job) => (
        <div key={job.id} id={job.id} className="study" aria-labelledby={`${job.id}-title`}>
          <h3 className="job__role" id={`${job.id}-title`}>
            {job.title}
          </h3>
          <p className="study__meta">{job.meta}</p>
          <div className="study__body">
            {job.blocks.map((block, n) => (
              <Block key={n} block={block} />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
