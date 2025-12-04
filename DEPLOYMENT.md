# Deployment Guide: Torres HVAC Website

This guide will walk you through deploying the Torres HVAC website to Vercel using GitHub.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Local Setup](#local-setup)
3. [Git & GitHub Setup](#git--github-setup)
4. [Vercel Deployment](#vercel-deployment)
5. [Custom Domain Setup](#custom-domain-setup)
6. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### 1. Install Node.js (if not already installed)

**Check if Node.js is installed:**
```bash
node --version
npm --version
```

If these commands don't work, install Node.js:

**For Windows:**
1. Visit [https://nodejs.org/](https://nodejs.org/)
2. Download the LTS (Long Term Support) version
3. Run the installer and follow the prompts
4. Restart your terminal/command prompt

**Verify installation:**
```bash
node --version  # Should show v18.x.x or higher
npm --version   # Should show 9.x.x or higher
```

### 2. Create a GitHub Account (if needed)

1. Visit [https://github.com](https://github.com)
2. Sign up for a free account
3. Verify your email address

### 3. Create a Vercel Account

1. Visit [https://vercel.com](https://vercel.com)
2. Sign up with your GitHub account (recommended for easy integration)

---

## Local Setup

### Step 1: Install Dependencies

Open your terminal/command prompt in the project folder and run:

```bash
npm install
```

This will install all required packages (Next.js, React, Tailwind CSS, etc.).

**Expected output:** You should see packages being downloaded. This may take 1-2 minutes.

### Step 2: Test Locally

Start the development server:

```bash
npm run dev
```

**Expected output:**
```
- ready started server on 0.0.0.0:3000, url: http://localhost:3000
- event compiled client and server successfully
```

Open your browser and visit: **http://localhost:3000**

You should see the Torres HVAC homepage.

**To stop the server:** Press `Ctrl + C` in your terminal.

### Step 3: Build Test (Optional but Recommended)

Test that the production build works:

```bash
npm run build
```

**Expected output:** Should complete without errors. You'll see:
```
✓ Compiled successfully
```

If you see any errors, fix them before deploying.

---

## Git & GitHub Setup

### Step 1: Initialize Git Repository

In your project folder, run:

```bash
git init
```

**Expected output:**
```
Initialized empty Git repository in C:/Users/mikas/torres-hvac/.git/
```

### Step 2: Stage All Files

```bash
git add .
```

**Expected output:** No output (this is normal).

### Step 3: Create Initial Commit

```bash
git commit -m "Initial commit"
```

**Expected output:**
```
[main (root-commit) abc1234] Initial commit
 X files changed, Y insertions(+)
```

### Step 4: Rename Branch to Main (if needed)

```bash
git branch -M main
```

**Expected output:** No output (this is normal).

### Step 5: Create GitHub Repository

1. Go to [https://github.com](https://github.com)
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name:** `Izzyweb` (already created at https://github.com/mikasr411/Izzyweb)
   - **Description:** "Torres HVAC Marketing Website"
   - **Visibility:** Choose Public or Private
   - **DO NOT** check "Initialize with README" (we already have files)
5. Click **"Create repository"**

**Note:** Your repository already exists at https://github.com/mikasr411/Izzyweb. You can skip creating a new repository and proceed directly to connecting your local repository.

### Step 6: Connect Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these:

```bash
git remote add origin https://github.com/mikasr411/Izzyweb.git
```

**Your repository URL:** `https://github.com/mikasr411/Izzyweb`

### Step 7: Push to GitHub

```bash
git push -u origin main
```

**First time:** GitHub may ask you to authenticate:
- If using HTTPS: Enter your GitHub username and password (or personal access token)
- If using SSH: Make sure your SSH key is set up

**Expected output:**
```
Enumerating objects: X, done.
Counting objects: 100% (X/X), done.
Writing objects: 100% (X/X), done.
To https://github.com/mikasr411/Izzyweb.git
 * [new branch]      main -> main
Branch 'main' set up to track 'remote branch 'main' from 'origin'.
```

**Success!** Your code is now on GitHub.

---

## Vercel Deployment

### Step 1: Import Project to Vercel

1. Go to [https://vercel.com](https://vercel.com)
2. Click **"Add New..."** → **"Project"**
3. You'll see a list of your GitHub repositories
4. Find **"torres-hvac"** and click **"Import"**

### Step 2: Configure Project Settings

Vercel will auto-detect Next.js. Verify these settings:

- **Framework Preset:** Next.js (should be auto-detected)
- **Root Directory:** `./` (leave as default)
- **Build Command:** `npm run build` (should be auto-filled)
- **Output Directory:** `.next` (should be auto-filled)
- **Install Command:** `npm install` (should be auto-filled)

**Click "Deploy"**

### Step 3: Wait for Deployment

Vercel will:
1. Install dependencies
2. Build your project
3. Deploy to a production URL

**Expected time:** 1-3 minutes

### Step 4: View Your Site

Once deployment completes, you'll see:
- ✅ **"Congratulations! Your project has been deployed"**
- A URL like: `https://izzyweb.vercel.app` or `https://izzyweb-mikasr411.vercel.app`

Click the URL to view your live site!

### Step 5: Automatic Deployments

**Great news!** Vercel automatically deploys when you push to GitHub:
- Push to `main` branch → Production deployment
- Create a pull request → Preview deployment

**To update your site:**
```bash
git add .
git commit -m "Update website"
git push
```

Vercel will automatically rebuild and redeploy!

---

## Custom Domain Setup

### Step 1: Add Domain in Vercel

1. Go to your project dashboard on Vercel
2. Click **"Settings"** tab
3. Click **"Domains"** in the left sidebar
4. Enter your domain (e.g., `torreshvac.com`)
5. Click **"Add"**

### Step 2: Configure DNS

Vercel will show you DNS records to add. You'll need to add these to your domain registrar:

**Option A: Apex Domain (torreshvac.com)**
- Type: `A`
- Name: `@` or leave blank
- Value: `76.76.21.21` (Vercel's IP - check Vercel dashboard for current IP)

**Option B: Subdomain (www.torreshvac.com)**
- Type: `CNAME`
- Name: `www`
- Value: `cname.vercel-dns.com` (check Vercel dashboard for exact value)

### Step 3: Wait for DNS Propagation

- DNS changes can take 24-48 hours to propagate
- Vercel will show "Valid Configuration" when ready
- You can check status in the Vercel dashboard

### Step 4: SSL Certificate

Vercel automatically provides SSL certificates (HTTPS) for your domain. No action needed!

---

## Troubleshooting

### Issue: `npm install` fails

**Solution:**
- Make sure Node.js is installed: `node --version`
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` folder and `package-lock.json`, then run `npm install` again

### Issue: `npm run build` fails

**Solution:**
- Check for TypeScript errors: `npm run lint`
- Make sure all imports are correct
- Check that all required files exist

### Issue: Git push fails with authentication error

**Solution:**
- Use a Personal Access Token instead of password:
  1. GitHub → Settings → Developer settings → Personal access tokens
  2. Generate new token with `repo` permissions
  3. Use token as password when pushing

### Issue: Vercel deployment fails

**Solution:**
- Check build logs in Vercel dashboard
- Make sure `package.json` has correct scripts
- Verify all dependencies are in `package.json` (not just `package-lock.json`)

### Issue: Site shows 404 errors

**Solution:**
- Next.js App Router should handle routing automatically
- Check that all page files are in `app/` directory
- Verify `next.config.js` is correct

---

## Quick Reference: Important Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server (local testing)
npm start

# Git commands
git init
git add .
git commit -m "Your message"
git branch -M main
git remote add origin https://github.com/mikasr411/Izzyweb.git
git push -u origin main
```

---

## Project Structure

```
torres-hvac/
├── app/                    # Next.js App Router pages
├── components/             # React components
├── lib/                    # Utilities and constants
├── public/                 # Static assets (if any)
├── .gitignore             # Git ignore rules
├── next.config.js         # Next.js configuration
├── package.json           # Dependencies and scripts
├── tailwind.config.ts     # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
└── vercel.json            # Vercel configuration (optional)
```

---

## Next Steps After Deployment

1. ✅ Update business information in `lib/constants.ts`:
   - Phone number: Already updated to (559) 270-7696
   - License number: Already updated to 108183
   - Email: Update when you have one
   - Address: Update with actual address

2. ✅ Connect contact form to email service or CRM
   - See `components/ContactForm.tsx` for TODO comment

3. ✅ Add actual domain in Vercel settings

4. ✅ Set up Google Analytics (optional)

5. ✅ Submit sitemap to Google Search Console

---

## Support

- **Vercel Docs:** [https://vercel.com/docs](https://vercel.com/docs)
- **Next.js Docs:** [https://nextjs.org/docs](https://nextjs.org/docs)
- **GitHub Docs:** [https://docs.github.com](https://docs.github.com)

---

**Last Updated:** 2024

