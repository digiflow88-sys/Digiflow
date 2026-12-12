# DigiFlow Solutions – Configuration & Netlify Deployment Guide

## 1. Pre-Launch Configuration
Before deploying to production, configure your business details via Netlify Environment Variables (Site configuration -> Environment variables) or update `src/config/siteConfig.ts`:

- `VITE_SITE_URL`: Your production domain (e.g., `https://digiflowsolutions.com`)
- `VITE_WHATSAPP_NUMBER`: Digits-only international WhatsApp number without `+` or spaces (e.g., `94771234567`)
- `VITE_CONTACT_EMAIL`: Public business email address to display on the Contact page and Footer
- `VITE_FORM_ENDPOINT`: Optional external form handler URL (e.g., Formspree or a Netlify Function `/.netlify/functions/contact`)
- `VITE_NETLIFY_FORMS`: Set to `"true"` to submit the enquiry form directly through Netlify Forms
- `VITE_LINKEDIN_URL`, `VITE_GITHUB_URL`, `VITE_FACEBOOK_URL`, `VITE_INSTAGRAM_URL`: Optional social profile URLs

Also update the canonical domain URL in:
- `index.html` (`canonical`, `og:url`, and JSON-LD `url`)
- `public/sitemap.xml`
- `public/robots.txt`

To enable a **Live Demo** button on any portfolio project, set its `liveDemoUrl` in `src/data/projects.ts`.

## 2. Netlify Build Settings
The repository includes `netlify.toml` and `public/_redirects` for automatic SPA routing:
- **Build command:** `npm run build`
- **Publish directory:** `dist`

## 3. Deploying to Netlify
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. In Netlify, choose **Add new site -> Import an existing project**.
3. Confirm the build command (`npm run build`) and publish directory (`dist`).
4. Add your `VITE_*` environment variables in Netlify's Site Settings.
5. Deploy the site.

## 4. Security Notes
- Never prefix private keys (such as `GEMINI_API_KEY` or database service keys) with `VITE_`.
- Keep all private credentials exclusively in server-side Netlify Functions or server environment variables.
