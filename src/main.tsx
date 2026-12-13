import {StrictMode} from 'react';
import type {ComponentType} from 'react';
import {createRoot} from 'react-dom/client';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import './site.css';
import {Theme} from '@astryxdesign/core/theme';
import {themes} from './astryx-themes';
import type {NavKey} from './site';
import Home from './pages/Home';
import Experience from './pages/Experience';
import ResearchProjects from './pages/ResearchProjects';
import Notes from './pages/Notes';
import Publications from './pages/Publications';
import Contact from './pages/Contact';
import Legacy from './pages/Legacy';

// Each page is its own HTML file; <body data-page> says which page this one is.
const PAGES: Record<string, ComponentType> = {
  home: Home,
  experience: Experience,
  'research-projects': ResearchProjects,
  notes: Notes,
  publications: Publications,
  contact: Contact,
};

const {page = 'home', nav = ''} = document.body.dataset;
const PageComponent = PAGES[page];

// A figure page opened by the figure-zoom script (?figzoom=N, inside its overlay) shows
// one figure alone, so the frame stays out of it.
const isFigureZoom = /[?&]figzoom=\d+/.test(location.search);

if (!isFigureZoom) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <Theme theme={themes.site} mode="light">
        {PageComponent ? <PageComponent /> : <Legacy nav={nav as NavKey} />}
      </Theme>
    </StrictMode>,
  );
}
