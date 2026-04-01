# Quiz App

A personality quiz app built with React and Vite that determines your elemental personality type based on your answers.

## Features

- 4-question personality quiz
- Element determination (Fire, Water, Earth, Air)
- Artwork display from The Metropolitan Museum of Art API
- Responsive design

## Development

```bash
npm install
npm run dev
```

## Deployment to GitHub Pages

1. **Update configuration files:**
   - In `package.json`, replace `[YOUR_USERNAME]` and `[YOUR_REPO_NAME]` in the `homepage` field with your actual GitHub username and repository name
   - In `vite.config.js`, replace `[YOUR_REPO_NAME]` with your actual repository name

2. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/[YOUR_USERNAME]/[YOUR_REPO_NAME].git
   git push -u origin main
   ```

3. **Deploy:**
   ```bash
   npm run deploy
   ```

4. **Enable GitHub Pages:**
   - Go to your repository on GitHub
   - Navigate to Settings → Pages
   - Under "Source", select "Deploy from a branch"
   - Select "gh-pages" branch and "/ (root)" folder
   - Click Save

Your app will be available at `https://[YOUR_USERNAME].github.io/[YOUR_REPO_NAME]/`

## Tech Stack

- React 19
- Vite
- React Router
- The Metropolitan Museum of Art API
