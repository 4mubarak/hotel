# Deployment Guide - HotelHub

This guide provides step-by-step instructions for deploying the HotelHub hotel reservation website to production.

## 🚀 Deployment Options

- **Recommended**: Vercel (optimized for Next.js)
- **Alternative**: Netlify, Railway, or any Node.js hosting platform

## 📋 Prerequisites

Before deploying, ensure you have:

- ✅ Completed local development setup
- ✅ A Supabase project with data
- ✅ Environment variables configured
- ✅ Code committed to a Git repository (GitHub, GitLab, or Bitbucket)

## 🔧 Pre-Deployment Checklist

### 1. Environment Variables Setup

Create production environment variables in your `.env.local`:

```env
# Production Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-production-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-production-service-role-key

# Production URLs
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=your-production-secret

# Optional: Production API Keys
STRIPE_PUBLIC_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
```

### 2. Supabase Production Setup

1. **Create Production Project**:
   ```bash
   # If using Supabase CLI
   supabase projects create your-production-project
   ```

2. **Run Migrations**:
   ```bash
   # Apply schema to production
   supabase db push
   ```

3. **Configure Authentication**:
   - Go to Supabase Dashboard > Authentication > URL Configuration
   - Add your production domain: `https://your-domain.com`
   - Update redirect URLs for OAuth providers

4. **Set up Row Level Security (RLS)**:
   - Verify all RLS policies are active
   - Test permissions with sample data

### 3. Code Optimization

1. **Build Verification**:
   ```bash
   npm run build
   ```

2. **Fix any build errors or warnings**

3. **Optimize Images**:
   - Ensure all images use Next.js Image component
   - Compress large assets

## 🚀 Deploy to Vercel

### Method 1: Vercel Dashboard (Recommended)

1. **Connect Repository**:
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your Git repository

2. **Configure Project**:
   - **Framework Preset**: Next.js
   - **Root Directory**: `hotel` (if in subdirectory)
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`

3. **Environment Variables**:
   ```
   NEXT_PUBLIC_SUPABASE_URL = https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY = your_anon_key_here
   ```

4. **Deploy**:
   - Click "Deploy"
   - Wait for build to complete (~2-5 minutes)

### Method 2: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy from project directory
cd hotel
vercel

# Follow prompts:
# ? Set up and deploy "hotel"? Y
# ? Which scope do you want to deploy to? Your Account
# ? Link to existing project? N
# ? What's your project's name? hotelhub
# ? In which directory is your code located? ./

# Set environment variables
vercel env add NEXT_PUBLIC_SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY

# Deploy to production
vercel --prod
```

## 🌍 Custom Domain Setup

### 1. Add Domain in Vercel

1. Go to Project Settings > Domains
2. Add your custom domain (e.g., `hotelhub.com`)
3. Follow DNS configuration instructions

### 2. DNS Configuration

Add these records to your DNS provider:

```
Type: CNAME
Name: www
Value: cname.vercel-dns.com

Type: A
Name: @
Value: 76.76.19.61
```

### 3. SSL Certificate

Vercel automatically provides SSL certificates for custom domains.

## 🔒 Security Configuration

### 1. Supabase Security

1. **RLS Policies**: Ensure all tables have proper RLS policies
2. **API Keys**: Use environment-specific keys
3. **CORS Settings**: Configure allowed origins

### 2. Next.js Security Headers

Already configured in `next.config.js`:

```javascript
const nextConfig = {
  headers: async () => [
    {
      source: '/(.*)',
      headers: [
        {
          key: 'X-Frame-Options',
          value: 'DENY'
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff'
        }
      ]
    }
  ]
}
```

## 📊 Post-Deployment Verification

### 1. Functional Testing

Test these critical paths:

- ✅ Homepage loads correctly
- ✅ User registration/login works
- ✅ Hotel search and filtering
- ✅ Hotel detail pages display
- ✅ Booking process completes
- ✅ Email confirmations send
- ✅ Database connections work
- ✅ Mobile responsiveness

### 2. Performance Testing

```bash
# Check Core Web Vitals
# Use Google PageSpeed Insights
# https://pagespeed.web.dev/

# Or use Lighthouse CLI
npm install -g lighthouse
lighthouse https://your-domain.com --view
```

### 3. SEO Verification

- ✅ Meta tags render correctly
- ✅ OpenGraph images display
- ✅ Sitemap accessible at `/sitemap.xml`
- ✅ Robots.txt at `/robots.txt`

## 🚨 Monitoring & Maintenance

### 1. Error Tracking

Set up error monitoring with Sentry:

```bash
npm install @sentry/nextjs
```

Add to `next.config.js`:
```javascript
const { withSentry } = require('@sentry/nextjs');

module.exports = withSentry({
  // Your existing config
});
```

### 2. Analytics Setup

Add Google Analytics or Plausible:

```javascript
// In app/layout.tsx
import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <GoogleAnalytics gaId="GA_MEASUREMENT_ID" />
      </body>
    </html>
  )
}
```

### 3. Database Monitoring

Monitor Supabase usage:
- Database size and performance
- API request limits
- Authentication metrics

## 🔄 Continuous Deployment

### Automatic Deployments

Vercel automatically deploys when you push to your main branch:

```bash
# Make changes
git add .
git commit -m "Update feature"
git push origin main

# Vercel automatically builds and deploys
```

### Branch Previews

Every pull request gets a preview deployment:
- Test features before merging
- Share with stakeholders
- QA testing environment

## 🐛 Troubleshooting

### Common Issues

1. **Build Failures**:
   ```bash
   # Check build logs in Vercel dashboard
   # Common fixes:
   - Remove unused imports
   - Fix TypeScript errors
   - Check environment variables
   ```

2. **Supabase Connection Issues**:
   ```bash
   # Verify environment variables
   # Check Supabase project status
   # Confirm RLS policies
   ```

3. **Image Loading Issues**:
   ```javascript
   // Add domain to next.config.js
   images: {
     domains: ['images.unsplash.com', 'your-domain.com']
   }
   ```

### Debug Commands

```bash
# Local production build
npm run build && npm run start

# Check environment variables
vercel env ls

# View deployment logs
vercel logs

# Check domain configuration
vercel domains ls
```

## 📱 Mobile App Deployment

If you plan to create a mobile app later:

1. **PWA Setup**: Already configured in the project
2. **API Endpoints**: Use the same Supabase backend
3. **App Store Deployment**: Consider React Native or Flutter

## 💰 Cost Optimization

### Vercel Pricing

- **Hobby Plan**: Free (suitable for development)
- **Pro Plan**: $20/month (recommended for production)
- **Enterprise**: Custom pricing

### Supabase Pricing

- **Free Tier**: 500MB database, 50MB file storage
- **Pro Tier**: $25/month (recommended for production)
- **Team/Enterprise**: Scaled pricing

### Optimization Tips

1. **Image Optimization**: Use Next.js Image component
2. **Bundle Analysis**: `npm run analyze`
3. **Database Indexing**: Add indexes for frequent queries
4. **Caching**: Implement Redis for session storage

## 📞 Support & Resources

### Documentation

- [Vercel Documentation](https://vercel.com/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)

### Community Support

- [Next.js Discord](https://discord.gg/nextjs)
- [Supabase Discord](https://discord.supabase.com)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/next.js)

### Professional Support

For enterprise deployments, consider:
- Vercel Enterprise Support
- Supabase Enterprise Plans
- Custom deployment consulting

---

## 🎉 Deployment Complete!

Congratulations! Your HotelHub application is now live. Remember to:

1. Monitor performance and errors
2. Keep dependencies updated
3. Backup your database regularly
4. Scale resources as needed
5. Gather user feedback for improvements

**Your hotel reservation website is ready to serve customers worldwide! 🌍**