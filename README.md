# Thac · Software developer

An interactive portfolio of web, AI, desktop and game projects. Built with HTML, CSS and JavaScript. No build step, package downloads or client secrets.

## Local preview

Run `python -m http.server 8080 --directory dist` and visit http://localhost:8080.

- `dist/index.html` contains navigation, background and contact details.
- `dist/work.js` holds case studies, project filters and skills.
- `dist/sculpture.js` projects 14,080 vertices onto Canvas 2D. Drag or use arrow keys, change the surface and pause motion. The renderer respects reduced motion and stops off screen.
- `dist/style.css` defines the desktop and mobile layouts.

## Deployment

Serve `dist` as static files from the main branch. For Netlify the publish directory is set in netlify.toml. For Cloudflare Pages use `exit 0` as the build command and `dist` for output.

Configure the contact alias with the mail provider before launch. Keep the destination address out of version control.
