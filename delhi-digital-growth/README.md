# Delhi Digital Growth – Website + CMS

Modern marketing website for **Delhi Digital Growth** with **Decap CMS** (free content management system).

Hosted easily on **Cloudflare Pages**.

---

## What’s Included

**Website pages**
- `index.html` – Home
- `about.html` – About
- `services.html` – Services
- `contact.html` – Contact + Lead form
- `blog/` – Blog listing + 3 sample posts

**CMS (Content Management System)**
- `admin/` – Decap CMS admin panel
- `content/blog/` – Blog posts in Markdown (easy to edit)
- `content/settings.json` – Site settings

---

## How the CMS Works

You get a visual editor at:

**`yoursite.com/admin/`**

From there you can:
- Create / edit / delete blog posts
- Change title, description, category, content
- Upload images
- No coding required

---

## Setup CMS (Important Steps)

### 1. Put the site on GitHub (required for CMS)

1. Create a free GitHub account
2. Create a new repository (example: `delhi-digital-growth`)
3. Upload all files from this folder to the repository

### 2. Deploy on Cloudflare Pages

1. Go to [dash.cloudflare.com](https://dash.cloudflare.com)
2. Workers & Pages → Create → Pages → Connect to Git
3. Select your GitHub repository
4. Build settings:
   - Framework preset: **None**
   - Build command: leave empty
   - Output directory: `/` (or leave blank)
5. Deploy

### 3. Enable CMS Backend (choose one)

**Option A – Recommended for beginners (Netlify Identity + Git Gateway)**

Even if you host on Cloudflare, you can still use free Netlify Identity for login:

1. Go to [app.netlify.com](https://app.netlify.com) and create a free account
2. Add a new site → “Import an existing project” → connect the same GitHub repo
3. In Netlify → Identity → Enable Identity
4. Identity → Services → Enable **Git Gateway**
5. Invite yourself as a user (Identity → Invite users)

Then open: `https://your-cloudflare-site.com/admin/`

**Option B – Pure GitHub backend (no Netlify)**

Edit `admin/config.yml` and change the backend section to:

```yaml
backend:
  name: github
  repo: your-username/delhi-digital-growth   # ← change this
  branch: main
```

You will login with your GitHub account.

---

## How to Edit Content

1. Go to `https://yoursite.com/admin/`
2. Login
3. Click **Blog Posts**
4. Create new post or edit existing ones
5. Write in Markdown (or use the rich editor)
6. Click **Publish** → it commits to GitHub → Cloudflare automatically redeploys

---

## Current Blog Posts (Markdown)

Located in `content/blog/`:

- `how-to-rank-local-business-delhi.md`
- `google-ads-mistakes-delhi-businesses.md`
- `digital-marketing-strategy-sme-delhi.md`

You can edit these files directly or through the CMS.

---

## Quick Local Preview

Just open `index.html` in your browser.

To test the admin locally you need a local server + backend, so it’s easier to test after deploying.

---

## Next Steps After Deploy

1. Change the email & phone in `contact.html` and `content/settings.json`
2. Connect the contact form (Formspree or Cloudflare Workers)
3. Add your real logo
4. Invite team members to the CMS if needed

---

## Project Structure

```
delhi-digital-growth/
├── admin/
│   ├── index.html          ← CMS login page
│   └── config.yml          ← CMS configuration
├── content/
│   ├── blog/               ← Blog posts (Markdown)
│   └── settings.json
├── blog/                   ← HTML versions of blog posts
├── index.html
├── about.html
├── services.html
├── contact.html
└── README.md
```

---

Need help connecting the CMS or customising further? Just tell me.
