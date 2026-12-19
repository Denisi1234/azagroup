# azagroup

Aza Group Limited website built with React, Vite, Motion (Framer Motion), and Three.js, with cPanel Git Version Control deployment and a PHP enquiry form.

## Local development

```bash
npm install
npm run dev
```

To build the production `index.html`, `services.html`, `contact.html`, and `bundle/` directly into the root folder:

```bash
npm run build
```

For a local PHP + production preview:

```bash
php -S 127.0.0.1:8000
```

## Deploy to cPanel

1. Run `npm run build` locally and commit the updated root HTML + `bundle/` files alongside source changes.
2. Push to GitHub (`main`).
3. In **cPanel > Git Version Control**, click **Manage**, open **Pull or Deploy**, click **Update from Remote**, then **Deploy HEAD Commit**.
   *(Because compiled `index.html`, `services.html`, `contact.html`, and `bundle/` live directly at the root, the site also works if uploaded directly to `public_html`.)*

## Contact form

The form sends quote requests and general enquiries via `send-enquiry.php` to `info@azagroup.co.tz`.
