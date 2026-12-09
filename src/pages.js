export const pages = {
  landing: {
    path: "/",
    title:
      'Awesome GitHub Websites | Curated GitHub Profile & Portfolio Inspiration',
    description:
      'Discover hand-picked GitHub-hosted profile websites and portfolio inspiration. Explore standout examples, source links, and design ideas.',
    type: 'WebPage',
    faq: [
      {
        question: 'What is the fastest way to create a GitHub profile website?',
        answer:
          'Pick a template, customize your content, and publish it through GitHub Pages. Most developers can launch a first version in under a day.',
      },
      {
        question: 'Are these examples free to use?',
        answer:
          'Many projects are open source. Always review each repository license before reusing code, design assets, or branding.',
      },
      {
        question: 'Do I need React or a framework to launch on GitHub Pages?',
        answer:
          'No. You can deploy plain HTML/CSS/JS or any static output from frameworks like React, Next.js static export, Astro, and Vue.',
      },
    ],
  },
  templates: {
    path: "/templates/",
    title: 'GitHub Profile Website Templates | Awesome GitHub Websites',
    description:
      'Browse a curated templates gallery for GitHub profile websites. Filter by style, stack, and popularity to find the best starter for your portfolio.',
    type: 'CollectionPage',
    faq: [
      {
        question: 'How do I choose the right template?',
        answer:
          'Choose a template that matches your content volume, preferred tech stack, and maintenance effort. Start simple and iterate after launch.',
      },
      {
        question: 'Can I deploy template forks directly on GitHub Pages?',
        answer:
          'Yes. Fork or clone the template repository, update content, push your changes, and enable GitHub Pages from repository settings.',
      },
      {
        question: 'What should I customize first in a portfolio template?',
        answer:
          'Start with your bio, project highlights, social links, and personal branding such as colors, avatar, and contact details.',
      },
    ],
  },
  book: {
    path: "/profile-book/",
    title: 'Profile Book | Awesome GitHub Websites',
    description:
      'Flip through a visual book of curated GitHub profile websites and developer portfolios to discover modern design patterns and ideas.',
    type: 'WebPage',
  },
  swipe: {
    path: "/swipe/",
    title: 'Swipe GitHub Portfolio Websites | Awesome GitHub Websites',
    description:
      'Browse curated GitHub portfolio websites in a Tinder-style card deck. Like favorites, skip others, and save portfolio inspiration locally.',
    type: 'CollectionPage',
  },
  setup: {
    path: "/github-pages-setup/",
    title: 'How to Build a GitHub Pages Portfolio with vCard | Awesome GitHub Websites',
    description: 'Customize the vCard portfolio template, add your own project, and deploy from a GitHub Pages branch. Includes a prompt for Claude Code or ChatGPT.',
    type: 'HowTo',
  },
};

const base = import.meta.env.BASE_URL;
const origin = (import.meta.env.VITE_SITE_URL || 'https://dipen-dedania.github.io').replace(/\/+$/, '');

export function getPathForView(view) {
  return base + pages[view].path.slice(1);
}

export function getAbsoluteUrlForView(view) {
  return origin + getPathForView(view);
}

export function getViewFromPath(pathname) {
  const directory = pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '') + '/';
  return Object.keys(pages).find(view => getPathForView(view) === directory);
}
