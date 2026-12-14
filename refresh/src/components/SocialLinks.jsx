import { Icon } from './Icons.jsx';

export const LINKS = [
  { label: 'Email', href: 'mailto:anisaanuar98@gmail.com', icon: 'mail', detail: 'anisaanuar98@gmail.com' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/anisaanuar/', icon: 'linkedin', detail: 'linkedin.com/in/anisaanuar', external: true },
  { label: 'GitHub', href: 'https://github.com/anisaanuar', icon: 'github', detail: 'github.com/anisaanuar', external: true },
  { label: 'Resume', href: '/resume.pdf', icon: 'file', detail: 'Download as a PDF', external: true },
];

// A row of small grey icon links under every page: email, LinkedIn and GitHub.
export default function SocialLinks() {
  return (
    <ul className="social" aria-label="Contact and profiles">
      {LINKS.filter(({ label }) => label !== 'Resume').map(({ label, href, icon, external }) => (
        <li key={label}>
          <a href={href} aria-label={label} title={label} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            <Icon name={icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}
