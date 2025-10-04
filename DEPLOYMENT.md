# Vercel Deployment Guide

This project is now configured to deploy on Vercel, which is much simpler than GitHub Pages.

## Quick Deploy

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Deploy from project root**:
   ```bash
   vercel
   ```

3. **Follow the prompts**:
   - Link to existing project or create new one
   - Choose your account
   - Confirm settings

## Automatic Deployments

Once connected to Vercel:
- Every push to `main` branch automatically deploys
- Pull requests get preview deployments
- No complex configuration needed

## Manual Deploy

```bash
vercel --prod
```

## Environment Variables

If you need environment variables, add them in:
1. Vercel Dashboard → Project Settings → Environment Variables
2. Or via CLI: `vercel env add`

## Benefits over GitHub Pages

✅ **Zero configuration** - Just run `vercel`  
✅ **Automatic HTTPS** - SSL certificates included  
✅ **Global CDN** - Fast worldwide performance  
✅ **Preview deployments** - Test before going live  
✅ **Serverless functions** - API routes work out of the box  
✅ **Custom domains** - Easy to add your own domain  

## Documentation

Your docs will be available at:
- Production: `https://your-project.vercel.app/docs`
- Preview: `https://your-project-git-branch.vercel.app/docs`

## Troubleshooting

If you encounter issues:
1. Check Vercel dashboard for build logs
2. Ensure all dependencies are in `client/package.json`
3. Verify build script runs successfully locally: `npm run build`
