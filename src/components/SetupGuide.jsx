import { useRef, useState } from 'react';
import FaqSection from './FaqSection.jsx';

const repo = 'https://github.com/codewithsadee/vcard-personal-portfolio';
const demo = 'https://codewithsadee.github.io/vcard-personal-portfolio/';
const pagesDocs = 'https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site';

const steps = [
  {
    title: 'Fork vCard and open your copy',
    body: <>Open the source repository, choose <strong>Fork</strong>, and name your public fork <code>portfolio</code>. Copy its HTTPS URL from the Code menu. Replace YOUR-USERNAME below with your GitHub username and run these commands. Open <code>index.html</code> in your browser to see the starting design.</>,
    code: 'git clone https://github.com/YOUR-USERNAME/portfolio.git\ncd portfolio',
  },
  {
    title: 'Make the profile yours',
    body: <>In <code>index.html</code>, change the browser tab title and search for <code>Richard hanrick</code>. Update the displayed name, its title attribute, your role, and the About paragraph. Put your portrait in <code>assets/images/</code>, then update the avatar image path and its alt text. Replace both the visible email and its <code>mailto:</code> link. Remove sample testimonials and personal details you don’t want to publish.</>,
  },
  {
    title: 'Turn the Finance card into your first project',
    body: <>Find <code>Finance</code> inside the project list in <code>index.html</code>. Change the card title to your project name and replace its link target <code>#</code> with your live demo or repository URL. Save a screenshot in <code>assets/images/</code> and replace <code>./assets/images/project-1.jpg</code> with its relative path. Write alt text describing what the screenshot shows. Keep an existing filter category, such as <code>web development</code>, in the card’s data-category attribute and update the visible category to match.</>,
  },
  {
    title: 'Preview and push your edits',
    body: <>Refresh the local page. Open Portfolio, select the category you used, and follow your project link. Narrow the window, open Show Contacts, and check your email link. Review the changed files, including new images, then commit from your fork’s default branch. Keep the template’s LICENSE file with your copy.</>,
    code: 'git status --short\ngit add index.html assets/images/\ngit diff --cached --stat\ngit commit -m "Personalize vCard portfolio"\ngit push',
  },
  {
    title: 'Publish from the repository root',
    body: <>In your fork, open <strong>Settings → Pages</strong>. Under Build and deployment, choose <strong>Deploy from a branch</strong>. Select the branch you just pushed, choose <strong>/(root)</strong>, and save. The template already has its entry file at the root. You can publish it without installing packages or running a build.</>,
  },
  {
    title: 'Check the published portfolio',
    body: <>When the Pages deployment succeeds in Actions, open <strong>Visit site</strong> in Settings → Pages. For a fork named portfolio, expect <code>https://YOUR-USERNAME.github.io/portfolio/</code>. Test the project filter, screenshot and contact link there. If an image works locally but disappears online, match its filename capitalization and use a relative path such as <code>./assets/images/my-project.png</code> so the browser stays under <code>/portfolio/</code>.</>,
  },
];

const prompt = `Help me personalize my fork of codewithsadee/vcard-personal-portfolio and prepare it for GitHub Pages.

GitHub username and fork name: [username]/[repository]
Name, role and short bio: [your details]
Public contact and social links: [links you want to share]
Portrait file: [path]
Featured project: [name, what it does, live or source URL, screenshot path, category]

Inspect index.html and assets/ first. If you can’t see my files, ask me to attach index.html and the asset filenames. Ask for missing details before writing my bio or describing my project.

Update the page title, sidebar, About text, portrait, and contact links. Replace the Finance card with my project, including its link, screenshot, alt text and filter category. Remove unused demo content. Preserve the working navigation, filters and MIT license.

If you have file access, make the local edits. Otherwise show exact replacements and where to put them. Tell me how to preview the result, verify the links and images, and publish from my fork’s default branch and /(root) folder. Include my expected Pages URL.`;

export default function SetupGuide({ templatesPath }) {
  const promptField = useRef(null);
  const [copyStatus, setCopyStatus] = useState('');

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopyStatus('Prompt copied.');
    } catch {
      promptField.current.focus();
      promptField.current.select();
      setCopyStatus('Prompt selected. Use your device’s Copy command.');
    }
  }

  return (
    <article className="setup-view animation-fade-in">
      <header className="setup-hero">
        <h1 className="setup-title">How to build a GitHub Pages portfolio from a real example</h1>
        <p className="setup-subtitle">
          Start with vCard by codewithsadee, a portfolio built with HTML, CSS and JavaScript.
          You’ll replace the demo profile with yours, add a project people can open,
          and publish the result at your own GitHub Pages URL.
        </p>
        <img className="setup-preview" src={`${import.meta.env.BASE_URL}screenshots/codewithsadee.png`}
          width="1024" height="768" alt="The vCard starter showing the profile header, About Me section and Portfolio tab" />
        <div className="setup-actions">
          <a className="setup-secondary-btn" href={demo}>View the live demo</a>
          <a className="setup-secondary-btn" href={repo}>Open the source repository</a>
          <a className="setup-secondary-btn" href={`${repo}/blob/master/LICENSE`}>Read the MIT license</a>
        </div>
      </header>
      <div className="setup-grid">
        {steps.map((step, index) => (
          <section key={step.title} className="setup-card">
            <span className="setup-card-badge">Step {index + 1}</span>
            <h2 className="setup-card-title">{step.title}</h2>
            <p className="setup-card-body">{step.body}</p>
            {step.code && <pre className="setup-code-block"><code>{step.code}</code></pre>}
          </section>
        ))}
      </div>
      <section className="setup-card setup-reference">
        <h2 className="setup-card-title"><label htmlFor="portfolio-prompt">Customize vCard with Claude Code or ChatGPT</label></h2>
        <p className="setup-card-body">Copy the prompt, fill in the brackets, and paste it into Claude Code in your fork or into ChatGPT with your files attached.</p>
        <textarea id="portfolio-prompt" className="setup-code-block setup-prompt" readOnly rows={10} ref={promptField} value={prompt} />
        <div className="setup-actions">
          <button className="btn-primary" type="button" onClick={copyPrompt}>Copy prompt</button>
          <span role="status">{copyStatus}</span>
        </div>
      </section>
      <FaqSection title="GitHub Pages setup questions" items={setupFaq} />
      <div className="setup-actions">
        <a className="setup-secondary-btn" href={templatesPath}>Browse more portfolio examples</a>
        <a className="setup-secondary-btn" href={pagesDocs}>GitHub’s publishing guide</a>
      </div>
    </article>
  );
}

export const setupFaq = [
  {
    question: 'Can I publish at my username.github.io address?',
    answer: 'Yes. Name your repository YOUR-USERNAME.github.io, replacing YOUR-USERNAME with your GitHub username. If you already use that address for a site, a fork named portfolio gives this project its own /portfolio/ path.',
  },
  {
    question: 'How do I update the site after the first deployment?',
    answer: 'Commit your edits and push to the branch selected in Settings → Pages. GitHub publishes the next version from that branch. Check the deployment in Actions before refreshing the live site.',
  },
];
