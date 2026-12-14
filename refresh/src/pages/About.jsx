import { useState } from 'react';
import { Link } from 'react-router-dom';
import useTitle from '../hooks/useTitle.js';

// About, laid out as in 2021: the text on the left with my picture on the right, its top level with the "About" line, two buttons, then my
// goals and motivations and a preview of my resume.
export default function About() {
  useTitle('About');
  // Pointing at "yes! three!" swaps the portrait for the cats (a tap does too, for a touch screen).
  const [cats, setCats] = useState(false);

  return (
    <div className="page">
      <div className="about">
        <p className="page-title">About</p>

        <figure className={`about__photo${cats ? ' is-cats' : ''}`}>
          <div className={`about__photo-stack${cats ? ' is-cats' : ''}`}>
            <img
              src="/images/contact.jpg"
              width="1125"
              height="1500"
              alt="Anisa sitting on a glass ledge in front of a city skyline"
            />
            <img
              className="cats"
              src="/images/cats.jpg"
              width="1170"
              height="2075"
              alt="Chief, Mila and Ivan, Anisa’s three cats, sitting on a rug and looking up at the camera"
              loading="lazy"
            />
          </div>
          <figcaption>
            <span>Anisa Anuar • she/they</span>
            <span aria-hidden={!cats}>From right to left: Chief, Mila, Ivan</span>
          </figcaption>
        </figure>

        <div className="text-container about__text">
          <h1>Hello there, fellow traveler 👋🏼</h1>

          <p>
            <strong>Get some rest, stay a while.</strong>
          </p>

          <p>
            If we haven’t already met, my name is Anisa! Currently, I’m a <strong>design technologist</strong> based in
            Brooklyn, NY. I’ve played a few roles in my professional life, from graphic designer to full-stack software
            engineer to somewhere-in-the-middle-but-also-completely-on-the-outside.
          </p>

          <p>
            At home, I have three cats (
            <span
              className="cats-trigger"
              tabIndex={0}
              onMouseEnter={() => setCats(true)}
              onMouseLeave={() => setCats(false)}
              onFocus={() => setCats(true)}
              onBlur={() => setCats(false)}
              onClick={() => setCats((on) => !on)}
            >
              yes! three!
            </span>
            ). I love having a creative outlet, whether that’s through painting, baking, or anything else where I can{' '}
            <em>make</em> something with my hands. And I’m a fan of a good puzzle — logic, word, jigsaw, or otherwise.
          </p>

          <p>
            <strong>Let’s connect!</strong> The best way to reach me is through{' '}
            <a href="https://www.linkedin.com/in/anisaanuar/" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>{' '}
            or via <a href="mailto:anisaanuar98@gmail.com">e-mail</a>.
          </p>

          <div style={{ marginTop: 'var(--s-5)' }}>
            <a className="button" href="#resume">
              Check out my resume
            </a>
            <Link className="button button--secondary" to="/contact">
              Get in touch
            </Link>
          </div>
        </div>
      </div>

      <hr className="divider" />

      <section id="motivation" className="text-container" aria-labelledby="motivation-title">
        <h1 id="motivation-title">Goals and Motivations</h1>
        <div className="goals">
          <div>
            <h2>Expectations for my work</h2>
            <p>
              When it comes to computer science and interaction design, my real interests lie in the intersection of the
              two. I find the logic and structure of programming to be compelling and satisfying, and intertwined with the
              complexity and unpredictability of the average user, there are endless scenarios to consider and potential
              problems to solve.
            </p>
            <p>
              These are the challenges that excite me and inspire me to work towards something that pleases as many people
              involved as possible - including the designers and developers behind the solution.
            </p>
          </div>
          <div>
            <h2>Expectations for myself</h2>
            <p>
              I am passionate about increasing accessibility, bridging gaps, and providing support for the underprivileged.
              I strongly believe in the need for those in places of privilege to acknowledge the lack of equity in many
              systems that currently exist in the world and to take responsibility for righting those wrongs.
            </p>
            <p>
              In everything I do, I plan to hold myself and my peers accountable for our actions. Our impact stems beyond
              our active efforts to how we work, socialize, and rest. After all, change starts from within.
            </p>
          </div>
        </div>
      </section>

      <hr className="divider" />

      <section id="resume" className="text-container" aria-labelledby="resume-title">
        <h1 id="resume-title">Resume</h1>
        <p>
          To open a downloadable pdf, <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">click here</a>.
        </p>
        <img
          className="resume-preview"
          src={`${import.meta.env.BASE_URL}images/resume-preview.jpg`}
          width="1313"
          height="1700"
          alt="A preview of Anisa’s resume: work experience at Intuit, PayJoy and Nokia, with education, skills and leadership beside it."
          loading="lazy"
        />
      </section>
    </div>
  );
}
