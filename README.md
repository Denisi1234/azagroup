# azagroup

Aza Group Limited website built with React, Vite, and Motion (Framer Motion), with cPanel Git Version Control deployment and a PHP enquiry form.

## Local development

```bash
npm install
npm run dev
```

To build the static production bundle (and copy PHP + media assets into `dist/`):

```bash
npm run build
```

For a local PHP + production bundle preview:

```bash
php -S 127.0.0.1:8000 -t dist
```

## Connect cPanel once

1. In cPanel, open **Git Version Control > Create** and enable **Clone a Repository**.
2. Set the clone URL to `https://github.com/Denisi1234/azagroup.git`.
3. Choose a repository path outside your live website folder, for example `/home/YOUR_CPANEL_USERNAME/repositories/azagroup`.
4. Create the repository and use the `main` branch.
5. `.cpanel.yml` deploys `dist/.` into `$HOME/public_html`.

## Update the live website

1. Run `npm run build` locally and commit the updated `dist/` folder alongside source changes.
2. Push to GitHub (`main`).
3. In **cPanel > Git Version Control**, click **Manage**, open **Pull or Deploy**, click **Update from Remote**, then **Deploy HEAD Commit**.

## Contact form

The form sends quote requests and general enquiries via `send-enquiry.php` to `info@azagroup.co.tz`.
