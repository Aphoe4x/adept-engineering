# Adept Masterpiece demo

A single page demo site for an MEP contracting company in Lagos, built to be shown to engineering firms that have no website. It is the sales asset, not a client build.

**Live:** https://adept-engineering.adept-care-preview.workers.dev/

## What is in here

```
index.html              the whole page, one file
assets/css/style.css    design system copied from Adept Care, plus demo components at the end
assets/js/main.js       sticky header, mobile menu, FAQ
assets/js/rfq.js        the request for quote builder (copy enquiry or open an email)
assets/img/favicon.svg
```

No build step, no dependencies, no framework. Open `index.html` in a browser and it works.

## Placeholder policy

Every number, certificate, project and client on this page is a placeholder. The page says so in three places: the sample bar at the top, the note under the sample projects, and the note under the compliance grid.

Nothing here is a claim about a real company. Do not send this page as if the projects or certificates were real, and do not describe a prospect's firm as if these were their projects. The pitch is the layout and the tools, not the content.

Contact details are deliberately fake (`0800 000 0000`, `hello@adeptengineering.ng`). The quote builder copies the message to the clipboard rather than dialling a dead number.

## Editing it for a prospect

1. Replace the brand name in the header, footer and `<title>`.
2. Replace the phone, email and address.
3. Replace the three sample projects with their real ones, or delete the section.
4. Put their actual certificates and numbers in the compliance grid, or delete it.
5. Keep the quote builder. It is the part that makes the page feel like a working tool.

## Deploy

The live site runs on Cloudflare Workers with static assets, because GitHub Pages is unreachable from this network.

```
npx -y wrangler@latest deploy
```

`wrangler.jsonc` points the assets directory at the repository root and `.assetsignore` keeps config files out of the upload.

## Copy rules

No em dashes. Ranges like `8am-6pm` are fine. Keep sentences short. Do not invent certifications, client names or project figures.
