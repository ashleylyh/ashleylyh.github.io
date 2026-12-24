// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_TITLE = 'Ashley Li | Computer Vision Researcher and Engineer';
export const SITE_DESCRIPTION = 'Yu-Hsi (Ashley) Li, MASc student at the University of Waterloo working on computer vision and 3D/4D reconstruction. Research, projects and experience.';
export const GENERATE_SLUG_FROM_TITLE = true
// Animated page changes. Keep false: with full page loads Google Analytics counts every page exactly once.
export const TRANSITION_API = false

// How your name may appear in author lists; matches are highlighted on the Publications page.
export const AUTHOR_NAMES = ['Yu-Hsi Li', 'Yu-Hsi (Ashley) Li', 'Ashley Li', 'Yu-Hsi Ashley Li']

// Google Analytics 4 measurement ID (same property as the v1 site). Set to '' to disable.
export const GA_MEASUREMENT_ID = 'G-2DGSYVJ7BS'


// Word links in the home intro. A link with an empty url is hidden.
export const CONTACT_LINKS = [
  { label: 'ashley.li@uwaterloo.ca', url: 'mailto:ashley.li@uwaterloo.ca' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/yuhsi-li/' },
  { label: 'GitHub', url: 'https://github.com/ashleylyh' },
  { label: 'CV (PDF)', url: '' }, // put the file in public/ and set e.g. '/ashley-li-cv.pdf' (use a copy without a phone number)
]
