# HMFI3 Frontend (PHP contact)

This is a Vite + React frontend that expects an existing PHP endpoint at /contact.php.

Quick start:
1. npm install
2. npm run dev
3. Build: npm run build

To integrate with your existing site:
- Build (npm run build) and copy `dist` into the place your server serves static files.
- Ensure `/contact.php` remains reachable on your server. The contact form posts `name`, `email`, and `message` as form fields.

Replace src/styles/main.scss import with the path to your existing SCSS to reuse styles.
