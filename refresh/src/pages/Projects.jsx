import { Link } from 'react-router-dom';
import { categories } from '../data/projects.js';
import useTitle from '../hooks/useTitle.js';

// Projects, in the 2021 groups. A project with a write-up (marked with a star) opens its page from the 2021 site; the
// rest are previews.
function Tile({ project }) {
  const internal = project.href && project.href.startsWith('/') && !project.href.includes('.html');
  const Wrap = ({ children }) =>
    !project.href ? (
      <>{children}</>
    ) : internal ? (
      <Link to={project.href}>{children}</Link>
    ) : (
      <a href={project.href}>{children}</a>
    );

  return (
    <li className="tile">
      <Wrap>
        <span className="tile__image">
          <img src={project.image} alt="" loading="lazy" />
        </span>
      </Wrap>
      <h3>
        {project.href ? (
          <Wrap>
            {project.title}
            {!project.preview && (
              <>
                {' '}
                <span className="star" aria-label="has a write-up">
                  ★
                </span>
              </>
            )}
          </Wrap>
        ) : (
          project.title
        )}
      </h3>
      {project.skills && <p>{project.skills}</p>}
      <p>{project.description}</p>
    </li>
  );
}

export default function Projects() {
  useTitle('Projects');
  return (
    <div className="page">
      <p className="page-title">Projects</p>
      <div className="text-container" style={{ marginBottom: 'var(--s-5)' }}>
        <h1>Projects</h1>
        <p style={{ maxWidth: '52rem' }}>
          <strong>Well, hello there!</strong> You’ll notice some projects with a star (<span className="star">★</span>)
          next to the title: those have active links and more information, just click on them. For the others, I only
          currently have these previews and short descriptions, but if you’d like more info on a specific project,
          just <Link to="/contact">contact me</Link>!
        </p>
        <p className="jump">
          <strong>Scroll down to: </strong>
          {categories.map((category) => (
            <a key={category.id} href={`#${category.id}`}>
              {category.title}
            </a>
          ))}
        </p>
      </div>

      {categories.map((category) => (
        <section key={category.id} id={category.id} className="category" aria-labelledby={`${category.id}-title`}>
          <h2 className="category__title" id={`${category.id}-title`}>
            {category.title}
          </h2>
          <ul className="grid">
            {category.projects.map((project) => (
              <Tile key={project.title} project={project} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
