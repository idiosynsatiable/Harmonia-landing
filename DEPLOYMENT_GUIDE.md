# Harmonia Landing Page - Vercel Deployment Guide

## Quick Start (5 minutes)

### Option 1: Deploy with Vercel CLI

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Login to Vercel
vercel login

# 3. Deploy from this directory
cd /home/ubuntu/harmonia-static
vercel --prod
```

### Option 2: Deploy via GitHub (Recommended)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial Harmonia landing page"
   git remote add origin https://github.com/idiosynsatiable/harmonia-landing.git
   git push -u origin main
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Click "Deploy"

3. **Configure Custom Domain:**
   - Go to Project Settings → Domains
   - Add your custom domain (e.g., harmonia.app)
   - Follow DNS instructions

## What Gets Deployed

- `index.html` - Beautiful landing page with all features, pricing, testimonials
- `package.json` - Metadata and scripts
- `vercel.json` - Vercel configuration with caching and security headers

## Features

✅ Fully responsive (mobile, tablet, desktop)
✅ Beautiful purple/indigo healing color scheme
✅ Fast loading (static HTML, no build needed)
✅ SEO optimized with meta tags
✅ Security headers configured
✅ Caching optimized for performance

## Custom Domain Setup

### Using Vercel's Domain Registration

1. In Vercel Dashboard → Project Settings → Domains
2. Click "Add Domain"
3. Enter your desired domain (e.g., harmonia.app)
4. Follow the purchase/setup instructions

### Using External Domain Registrar

1. In Vercel Dashboard → Project Settings → Domains
2. Click "Add Domain"
3. Enter your domain
4. Update DNS records at your registrar:
   - Point nameservers to Vercel's nameservers, OR
   - Add CNAME record pointing to your Vercel deployment

## Environment Variables (Optional)

If you want to add analytics or other services later:

1. Go to Project Settings → Environment Variables
2. Add your API keys
3. Reference them in your HTML/JavaScript

## Monitoring & Analytics

### Vercel Analytics
- Built-in performance monitoring
- Real-time deployment status
- Automatic HTTPS/SSL

### Add Google Analytics (Optional)
Add this to `<head>` section of index.html:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## Updating the Landing Page

1. Edit `index.html` locally
2. Commit and push changes:
   ```bash
   git add index.html
   git commit -m "Update landing page content"
   git push
   ```
3. Vercel automatically redeploys on push

## Support

- **Vercel Support**: https://vercel.com/support
- **Harmonia Support**: support@harmonia.app
- **Creator**: Dallas Cullen Whitten (idiosynsatiable)

---

**Your Harmonia landing page is now live and ready to convert visitors into users!** 🚀
