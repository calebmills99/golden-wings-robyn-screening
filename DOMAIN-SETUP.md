# 🌐 Connect golden-wings-robyn.com to Vercel

## Step 1: In Vercel Dashboard
1. Go to your project: https://vercel.com/dashboard
2. Click on "golden-wings-robyn-kickstarter"
3. Go to "Settings" → "Domains"
4. Click "Add Domain"
5. Enter: `golden-wings-robyn.com`

## Step 2: In Squarespace DNS Settings
Add these DNS records:

### For root domain (golden-wings-robyn.com):
- Type: A
- Host: @
- Value: 76.76.21.21

### For www subdomain:
- Type: CNAME
- Host: www
- Value: cname.vercel-dns.com

### For analytics subdomain (optional):
- Type: CNAME
- Host: analytics
- Value: cname.vercel-dns.com

## Step 3: Wait for DNS Propagation
- Usually takes 5-30 minutes
- Vercel will automatically issue SSL certificates

## Result:
- `golden-wings-robyn.com` → Main site
- `analytics.golden-wings-robyn.com` → Analytics dashboard (if desired)
- All traffic encrypted with HTTPS! 🔒