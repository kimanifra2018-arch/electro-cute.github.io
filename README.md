Electro Cute Installs — Static Website

A lightweight static website for Electro Cute Installs with a blue color scheme and a client quotation/contact form.

Files

- index.html — main site
- styles.css — styling and blue palette
- script.js — form handler that opens the user's email client to send the request

Deploy to GitHub Pages

1. Initialize a repo (if you haven't already):

```bash
git init
git add .
git commit -m "Initial site"
```

2. Create a GitHub repo and push (replace `origin` URL):

```bash
git remote add origin <your-github-repo-url>
git branch -M main
git push -u origin main
```

3. Enable GitHub Pages in the repository settings: set the source to the `main` branch (root) and save. The site will be available at `https://<your-username>.github.io/<repo>/` shortly.

Notes

- The contact form is static and opens the user's email client with the filled details. If you want server-side handling (saving requests or sending emails automatically), I can add instructions for using Formspree, Netlify Forms, or a small server endpoint.
- Contact phone used: +254 743 804 494
- Motto: "For every power full concerns"
