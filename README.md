# Hariharan C: Portfolio

A fast, accessible, static portfolio. No framework and no build step, so it deploys anywhere.

## Deploy on Netlify

**Option A: drag and drop (2 minutes)**
1. Go to app.netlify.com and open **Add new site -> Deploy manually**
2. Drag this whole folder into the box
3. Open the link Netlify gives you

**Option B: from GitHub (recommended)**
1. Push this folder to a GitHub repo
2. Netlify -> **Add new site -> Import an existing project** -> pick the repo
3. Build command: leave empty. Publish directory: `.`
4. Deploy. Every `git push` updates the site automatically.

## After the first deploy
1. Site configuration -> **Change site name** to `hariharanc` (or any name you like)
2. If your final address is not `https://hariharan23c.netlify.app`, find and replace that text in
   `index.html`, `robots.txt` and `sitemap.xml`
3. Chat box: messages arrive in Netlify -> **Forms**. Add an email notification under
   Forms -> Form notifications so you get them in your inbox.

## Edit your content
Everything (projects, experience, skills) is in `js/data.js`.

- **Add a project:** copy one object in `projects`, change the text and links.
- **Add a screenshot:** put an image in `assets/img/`, then set `image: "assets/img/name.png"`.
- **Change a skill level:** 3 = used in projects, 2 = working knowledge, 1 = learning the basics.
- **Update your resume:** replace `assets/Hariharan_C_Resume.pdf` and keep the same file name.

## Structure
```
index.html        page content and SEO tags
css/styles.css    design (light and dark themes)
js/data.js        your content
js/main.js        renders projects, experience, skills
assets/           photo, resume, share image
thanks.html       shown after the contact form
404.html          not-found page
netlify.toml      security headers and caching
```

Achievements and certifications are in `index.html`, section `about`.
