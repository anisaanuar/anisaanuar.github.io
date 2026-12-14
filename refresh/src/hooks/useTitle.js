import { useEffect } from 'react';

// Sets the browser tab's title for the page that is showing.
export default function useTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} • Anisa Anuar` : 'Anisa Anuar';
  }, [title]);
}
