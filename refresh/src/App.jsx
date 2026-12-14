import { Routes, Route, Link, Navigate, useParams } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Experience from './pages/Experience.jsx';
import Projects from './pages/Projects.jsx';
import Leadership from './pages/Leadership.jsx';
import Contact from './pages/Contact.jsx';
import History from './pages/History.jsx';
import useTitle from './hooks/useTitle.js';

function NotFound() {
  useTitle('Page not found');
  return (
    <div className="page">
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1 className="page-title">That page wandered off.</h1>
        <p className="lede">
          It may have moved in the rebuild. Try the <Link to="/">home page</Link> or the <Link to="/projects">projects</Link>.
        </p>
      </div>
    </div>
  );
}

// Experience used to be a page for each company; those links now go to that part of the one page.
function OldExperienceLink() {
  const { slug } = useParams();
  return <Navigate to={`/experience#${slug}`} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="experience" element={<Experience />} />
        <Route path="experience/:slug" element={<OldExperienceLink />} />
        <Route path="projects" element={<Projects />} />
        <Route path="leadership" element={<Leadership />} />
        <Route path="contact" element={<Contact />} />
        <Route path="history" element={<History />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
