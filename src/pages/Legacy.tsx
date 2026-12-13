import {useLayoutEffect, useRef} from 'react';
import {Stack} from '@astryxdesign/core/Stack';
import {Shell} from '../components/Shell';
import type {NavKey} from '../site';

// Figure-heavy pages (Research Interests, project pages, notes): their hand-drawn
// figures and animations are served as they are, in the page's own HTML. This frame
// moves that article into the Astryx shell, so the nav and footer are shared.
export default function Legacy({nav}: {nav: NavKey}) {
  const host = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const article = document.getElementById('legacy');
    if (article && host.current && article.parentElement !== host.current) {
      host.current.appendChild(article);
    }
  }, []);
  return (
    <Shell nav={nav}>
      <Stack ref={host} />
    </Shell>
  );
}
