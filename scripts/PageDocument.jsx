import App from '../src/App.jsx';
import { pages, getAbsoluteUrlForView } from '../src/pages.js';

export default function PageDocument({ view, entry }) {
  const { title, description } = pages[view];
  const canonical = getAbsoluteUrlForView(view);
  const base = import.meta.env.BASE_URL;
  const preview = getAbsoluteUrlForView('landing') + 'screenshots/aarshap.png';
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:site_name" content="Awesome GitHub Websites" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={preview} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={preview} />
        <link rel="icon" href={base + 'logo.png'} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" />
        {entry.css.map(file => <link key={file} rel="stylesheet" href={base + file} />)}
        <script type="module" src={base + entry.file} />
      </head>
      <body>
        <div id="root"><App initialView={view} /></div>
      </body>
    </html>
  );
}
