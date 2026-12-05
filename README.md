# Dharunprasath.S – Portfolio (React + Vite)

## Run locally
    npm install
    npm run dev

## Edit content
All text, links and projects live in `src/data.js`.

## Replace the resume
Overwrite `public/resume.pdf` with your own PDF (keep the file name).

## Add screenshots
Put images in `public/screenshots/` and set `image: '/screenshots/name.webp'` for the project in `src/data.js`.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel, choose Add New, then Project, and import the repository.
3. Keep the detected settings (also in `vercel.json`): Framework Vite, Install `npm install`, Build `npm run build`, Output `dist`.
4. Click Deploy.
