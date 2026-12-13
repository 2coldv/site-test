import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

// The neutral Astryx theme tuned to chanseunglee.com: Roboto, the site's blue as
// the accent, its soft black for text, a white page, 16px body text, a light page
// title and regular-weight section headings.
export const siteTheme = defineTheme({
  name: 'site',
  extends: neutralTheme,
  typography: {
    scale: {base: 16, ratio: 1.2},
    body: {
      family: 'Roboto',
      fallbacks: '-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif',
    },
  },
  tokens: {
    '--text-display-3-size': '2.25rem',
    '--text-display-3-weight': '300',
    '--text-display-3-leading': '1.2',
    '--text-heading-1-weight': '300',
    '--text-heading-2-size': '1.5rem',
    '--text-heading-2-weight': '400',
    '--text-heading-2-leading': '1.3',
    '--text-heading-3-size': '1.15rem',
    '--text-heading-3-weight': '400',
    '--text-heading-3-leading': '1.4',
    '--text-large-size': '1.1rem',
    '--text-large-weight': '400',
    '--text-large-leading': '1.7',
    '--text-body-leading': '1.6',
    '--color-accent': ['#1f5fd1', '#7aa7f7'],
    '--color-text-accent': ['#1f5fd1', '#7aa7f7'],
    '--color-text-primary': ['#1b1e24', '#e8e8e8'],
    '--color-text-secondary': ['#646b76', '#a3a9b3'],
    '--color-background-body': ['#ffffff', '#1c1c1d'],
    '--color-background-surface': ['#ffffff', '#1c1c1d'],
  },
  components: {
    // The nav starts at the same left edge as the 900px text column.
    'top-nav': {
      base: {
        paddingInline: 'max(var(--spacing-1), calc(50% - 450px - var(--spacing-3)))',
      },
    },
    // Nav links: blue on hover and blue for the page you are on, as on the live site.
    'top-nav-item': {
      base: {
        transition: 'color 160ms ease',
        ':hover': {color: 'var(--color-accent)', backgroundColor: 'transparent'},
      },
      selected: {color: 'var(--color-accent)', backgroundColor: 'transparent'},
    },
    'top-nav-menu': {
      base: {
        transition: 'color 160ms ease',
        ':hover': {color: 'var(--color-accent)', backgroundColor: 'transparent'},
      },
    },
    // Education and Skills: the label is as dark as the text and a step heavier.
    'metadata-list-item': {
      base: {color: 'var(--color-text-primary)', fontWeight: 'var(--font-weight-medium)'},
    },
  },
});
