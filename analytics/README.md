# Golden Wings Analytics System 📊

**Customizable analytics pixel system for tracking newsletter engagement and Kickstarter campaign performance.**

## 🚀 What This Does

Track **EVERYTHING** about your email campaigns:
- Email opens
- Link clicks  
- Campaign performance
- Subscriber engagement
- A/B testing results

## 📁 Structure

```
analytics/
├── api/
│   └── pixel.js              # Vercel API endpoint for tracking
├── client/
│   └── pixel-generator.js    # JavaScript utilities for generating pixels
└── README.md                 # This file
```

## 🎯 Features

### **1. Email Open Tracking**
- 1x1 invisible pixel tracks when emails are opened
- Captures timestamp, user agent, IP address
- Works with all email clients

### **2. Click Tracking** 
- Track clicks on buttons and links
- UTM parameter integration
- Conversion funnel analysis

### **3. Campaign Analytics**
- Separate tracking for different email types
- Custom campaign parameters
- Real-time engagement data

### **4. Multi-Platform Integration**
- Google Analytics 4
- Custom databases (Supabase, Airtable)
- Webhooks to any service
- Email service integration (Mailchimp, ConvertKit)

## 🔧 Setup & Deployment

### **1. Deploy to Vercel**
```bash
cd /path/to/golden-wings-robyn-kickstarter
vercel --prod
```

### **2. Environment Variables**
Add these to your Vercel dashboard:
```
GA4_MEASUREMENT_ID=G-XXXXXXXXXX
GA4_API_SECRET=your_api_secret
DATABASE_URL=your_database_connection_string
WEBHOOK_URL=https://your-webhook-endpoint.com
```

### **3. Get Your Pixel URL**
After deployment: `https://your-app.vercel.app/api/pixel`

## 📧 Integration with Newsletter Templates

### **Method 1: Manual Integration**
Add tracking pixels to your existing newsletter templates:

```html
<!-- Add this before closing </body> tag -->
<img src="https://your-app.vercel.app/api/pixel?campaign=kickstarter-launch&email_type=launch-announcement&subscriber_id={{SUBSCRIBER_ID}}" 
     alt="" width="1" height="1" style="display:none !important;">
```

### **Method 2: JavaScript Generator**
Use the pixel generator for dynamic tracking:

```javascript
// Import the generator
const { EmailPixels } = require('./analytics/client/pixel-generator.js');

// Generate pixels for different campaigns
const welcomePixel = EmailPixels.kickstarter.welcome('subscriber_123');
const launchPixel = EmailPixels.kickstarter.launch('subscriber_456');
```

### **Method 3: Email Service Integration**

**Mailchimp:**
```html
<!-- Add to template -->
<img src="https://your-app.vercel.app/api/pixel?campaign=*|CAMPAIGN_NAME|*&subscriber_id=*|UNIQID|*&email_type=newsletter" 
     alt="" width="1" height="1" style="display:none;">
```

**ConvertKit:**
```html
<!-- Add to template -->
<img src="https://your-app.vercel.app/api/pixel?campaign=kickstarter&subscriber_id={{ subscriber.id }}&email_type=sequence" 
     alt="" width="1" height="1" style="display:none;">
```

## 📈 Tracking Parameters

### **Required Parameters:**
- `campaign` - Campaign identifier (e.g., 'kickstarter-launch')
- `email_type` - Type of email (e.g., 'welcome', 'update', 'launch')
- `subscriber_id` - Unique subscriber identifier

### **Optional Parameters:**
- `action` - Event type ('open', 'click', 'conversion')
- `custom_param` - Any additional data you want to track

### **Example URLs:**
```
# Email open tracking
/api/pixel?campaign=kickstarter-launch&email_type=announcement&subscriber_id=sub_123

# Button click tracking  
/api/pixel?campaign=kickstarter-launch&email_type=announcement&subscriber_id=sub_123&action=cta-click

# Custom event tracking
/api/pixel?campaign=league-charter&email_type=invitation&subscriber_id=sub_456&action=signup
```

## 🎨 Email Template Integration

### **Updated Welcome Email Template:**
```html
<!-- Add at the end of your welcome-email.html -->
<img src="https://your-app.vercel.app/api/pixel?campaign=kickstarter-welcome&email_type=welcome&subscriber_id={{SUBSCRIBER_ID}}" 
     alt="" width="1" height="1" style="position:absolute;top:-9999px;visibility:hidden;opacity:0;">
```

### **Updated Launch Email Template:**
```html
<!-- Add tracking to CTA buttons -->
<a href="https://your-app.vercel.app/api/redirect?url=https%3A//kickstarter.com/projects/golden-wings-robyn&campaign=launch&action=cta-click&subscriber_id={{SUBSCRIBER_ID}}" 
   class="cta-button">Back Us Now</a>

<!-- Add open tracking pixel -->
<img src="https://your-app.vercel.app/api/pixel?campaign=kickstarter-launch&email_type=launch&subscriber_id={{SUBSCRIBER_ID}}" 
     alt="" width="1" height="1" style="display:none;">
```

## 📊 Analytics Dashboard Ideas

Create a simple dashboard to view your data:

1. **Vercel Analytics** (built-in)
2. **Google Analytics 4** (if integrated)
3. **Custom dashboard** with your database data
4. **Airtable views** (if using Airtable integration)

## 🔥 Advanced Features

### **A/B Testing**
```javascript
// Track different email versions
const pixelA = generatePixel({ campaign: 'test-A', email_type: 'welcome' });
const pixelB = generatePixel({ campaign: 'test-B', email_type: 'welcome' });
```

### **Conversion Tracking**
```javascript
// Track when someone backs your Kickstarter
fetch('/api/pixel?action=conversion&campaign=kickstarter&subscriber_id=123');
```

### **Engagement Scoring**
Track multiple touches to score subscriber engagement automatically.

## 🚀 **SLAY MODE ACTIVATED**

Your Golden Wings Robyn campaign now has **PROFESSIONAL-GRADE** analytics that rival Fortune 500 companies! 

**Track everything. Optimize everything. DOMINATE everything.** ⚡✨

Ready to deploy and start collecting data? 📈🎯