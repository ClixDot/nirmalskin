# Nirmal Skin & Hair Clinic website

React and Vite.

- `npm install`, then `npm run dev` to work on the site
- `npm run build` creates the live files in `dist`

## Where things are

- Colours and fonts: top of `src/styles.css`
- Clinic details and home page text: `src/clinic.js`
- Menu, services, reviews, videos: `src/data/site.json`
- Treatment pages: `src/data/pages`; blog posts: `src/data/posts`; doctors: `src/data/doctors.json`
- Photos: `public/images`

## Hosting

Every address must serve `index.html`. `.htaccess` (Apache) and `_redirects` (Netlify) are included.
Forms post to the clinic's API at `https://api.nirmalskinclinic.com/api/`.
Google Tag Manager runs only on nirmalskinclinic.com.
