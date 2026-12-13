// Paths. The site can live under a sub-path (the test copy is served from /site-test/).
export const BASE = import.meta.env.BASE_URL;
export const u = (path: string) => BASE + path.replace(/^\//, '');
export const img = (name: string) => u(`assets/img/${name}`);

export type NavKey =
  | 'home'
  | 'experience'
  | 'research'
  | 'projects'
  | 'notes'
  | 'publications'
  | 'contact'
  | '';

export const EMAIL = 'cslee20a@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/chanseung-lee-37251732a';
export const CV = u('Chanseung%20Lee-CV.pdf');
