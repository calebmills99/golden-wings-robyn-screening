# Newsletter Templates - Golden Wings Robyn

Professional email newsletter templates for your Kickstarter pre-launch campaign.

## 📁 Template Structure

```
newsletter-templates/
├── html/                    # HTML email templates
│   ├── base-template.html   # Master template with placeholders
│   ├── welcome-email.html   # Welcome series for new subscribers  
│   ├── campaign-update.html # Progress updates and news
│   └── launch-announcement.html # Campaign launch notification
├── plain-text/             # Plain text versions
│   ├── welcome-email.txt
│   └── launch-announcement.txt
└── images/                  # Email assets (logos, headers, etc.)
```

## 🎨 Design Features

- **Golden Wings Branding**: Consistent color palette (#FFD700, #FF6B6B)
- **Mobile Responsive**: Optimized for all email clients
- **High Conversion**: Strategic CTAs and urgency elements
- **Email Client Compatible**: Works in Gmail, Outlook, Apple Mail, etc.

## 📧 Template Types

### 1. Welcome Email (`welcome-email.html`)
**Purpose**: Sent immediately after someone joins your pre-launch list
**Key Elements**:
- Warm welcome message
- Benefits of being an early supporter
- Expectation setting for future emails
- Social media links

### 2. Campaign Updates (`campaign-update.html`)
**Purpose**: Regular updates leading up to launch
**Key Elements**:
- Progress countdown timer
- Development milestones
- Behind-the-scenes content
- Community growth metrics

### 3. Launch Announcement (`launch-announcement.html`)
**Purpose**: THE BIG MOMENT - campaign goes live
**Key Elements**:
- Urgent call-to-action
- Early bird reward tiers
- Social sharing buttons
- Limited-time offers

### 4. Base Template (`base-template.html`)
**Purpose**: Master template with variables for custom emails
**Usage**: Replace {{PLACEHOLDERS}} with your content

## 🔧 Customization Guide

### Required Replacements in Base Template:
```
{{PREHEADER_TEXT}} - Preview text (50-90 characters)
{{HEADLINE}} - Main email headline
{{SUBHEADLINE}} - Supporting text under headline
{{MAIN_CONTENT}} - Primary email body content
{{CTA_LINK}} - Your call-to-action URL
{{CTA_TEXT}} - Button text (e.g., "Back Us Now")
{{ADDITIONAL_CONTENT}} - Secondary content after CTA
{{FACEBOOK_URL}} - Your Facebook page URL
{{TWITTER_URL}} - Your Twitter profile URL  
{{INSTAGRAM_URL}} - Your Instagram profile URL
{{UNSUBSCRIBE_URL}} - Unsubscribe link
{{PREFERENCES_URL}} - Email preferences link
```

### Social Media URLs to Update:
- Replace `#` with your actual social media URLs
- Add UTM parameters for tracking

### Images to Add:
- Logo (recommended: 200x60px)
- Hero images (recommended: 600x300px)
- Product photos
- Team photos

## 📱 Email Service Integration

### Mailchimp
1. Copy HTML template to Mailchimp template editor
2. Replace placeholders with Mailchimp merge tags
3. Test across different email clients

### ConvertKit
1. Create new email template
2. Paste HTML code
3. Replace variables with ConvertKit liquid tags

### Other Services
Most email services accept HTML templates. Replace placeholders with your service's specific merge tag syntax.

## ✅ Pre-Send Checklist

- [ ] All placeholder text replaced
- [ ] Links tested and working
- [ ] Images uploaded and optimized
- [ ] Social media URLs updated
- [ ] Mobile preview tested
- [ ] Spam score checked
- [ ] Plain text version included
- [ ] Unsubscribe link functional

## 🎯 Performance Tips

1. **Subject Lines**: Keep under 50 characters
2. **Preview Text**: Use the preheader effectively
3. **CTAs**: One primary CTA per email
4. **Images**: Optimize for fast loading
5. **Testing**: A/B test subject lines and content
6. **Timing**: Send during optimal hours for your audience

## 📊 Tracking & Analytics

Recommended UTM parameters for links:
```
?utm_source=email&utm_medium=newsletter&utm_campaign=kickstarter_prelaunch
```

Track these metrics:
- Open rates
- Click-through rates  
- Conversion to Kickstarter page
- Social shares
- Unsubscribe rates

## 🚀 Launch Strategy

**Week -4**: Welcome email to new subscribers
**Week -2**: Campaign update with countdown
**Week -1**: Final preparation update
**Day 0**: LAUNCH announcement
**Day 3**: Early momentum update
**Week 2**: Mid-campaign push
**Final Week**: Last chance urgency

Ready to launch your successful Kickstarter campaign! 🚀