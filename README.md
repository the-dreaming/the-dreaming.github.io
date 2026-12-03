# The Dreaming

A static portfolio for the projects in this GitHub account. Project copy is in English and the site starts in dark mode; the visitor's theme choice is saved locally.

## Add a project

1. Copy one of the directories under `projects/`.
2. Update its `index.html` content, GitHub URL, title, and metadata.
3. Add a card linking to `projects/<project-name>/` in `index.html`.

## Publishing

Publishing is automatic after GitHub Pages has been enabled once:

1. In the repository, open **Settings → Pages**.
2. Under **Build and deployment**, select **GitHub Actions** as the source.
3. Push or merge to `main`.

The workflow in `.github/workflows/deploy-pages.yml` deploys every push to `main`. The deployment URL is displayed in the workflow run; for this repository it will normally be `https://the-dreaming.github.io/`.
