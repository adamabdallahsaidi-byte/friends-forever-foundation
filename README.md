# Friends Forever Foundation Website

Production-ready static Next.js website for Friends Forever Foundation Tanzania.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Deploy to Netlify

1. Upload every file and folder in this project to the root of your GitHub repository.
2. In Netlify choose **Add new site → Import an existing project → GitHub**.
3. Select the repository.
4. Netlify will read `netlify.toml` automatically:
   - Build command: `npm run build`
   - Publish directory: `out`
5. Click **Deploy**.

## Editing content

Most content is in `app/page.js`. Images and video are inside `public/`.
