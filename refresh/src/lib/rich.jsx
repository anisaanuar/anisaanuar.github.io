import { Link } from 'react-router-dom';

// Small helpers that turn the lightweight markup in the content files into elements.
//
//   **bold**   _italic_   *italic*   [words](https://…)   [words](internal-key)
//
// Internal keys go to a page of this site (see INTERNAL); anything starting with http, mailto or / is a normal link.

const INTERNAL = {
  pride: '/leadership#outside-of-work',
  appearances: '/leadership#guest-appearances',
};

const TOKEN = /(\*\*[^*]+\*\*|_[^_]+_|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;

export function rich(text) {
  return text.split(TOKEN).map((part, i) => {
    if (!part) return null;
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('_') && part.endsWith('_') && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, target] = link;
      const internal = INTERNAL[target];
      if (internal) {
        return (
          <Link key={i} to={internal}>
            {label}
          </Link>
        );
      }
      const external = /^https?:/.test(target);
      return (
        <a key={i} href={target} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {label}
        </a>
      );
    }
    return part;
  });
}
