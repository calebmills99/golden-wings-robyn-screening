// Golden Wings Robyn - Analytics Pixel Generator
// Client-side utility for generating tracking pixels

class GoldenWingsAnalytics {
  constructor(config = {}) {
    this.baseUrl = config.baseUrl || 'https://your-vercel-app.vercel.app';
    this.defaultCampaign = config.campaign || 'golden-wings-robyn-screening';
    this.subscriberId = config.subscriberId || this.generateAnonymousId();
  }
  
  // Generate anonymous subscriber ID
  generateAnonymousId() {
    return 'gw_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }
  
  // Generate tracking pixel URL
  generatePixelUrl(options = {}) {
    const params = new URLSearchParams({
      campaign: options.campaign || this.defaultCampaign,
      email_type: options.emailType || 'newsletter',
      subscriber_id: options.subscriberId || this.subscriberId,
      action: options.action || 'open',
      timestamp: Date.now(),
      ...options.customParams
    });
    
    return `${this.baseUrl}/api/pixel?${params.toString()}`;
  }
  
  // Generate HTML pixel for email templates
  generatePixelHtml(options = {}) {
    const pixelUrl = this.generatePixelUrl(options);
    const altText = options.altText || '';
    
    return `<img src="${pixelUrl}" alt="${altText}" width="1" height="1" style="display:none !important; visibility:hidden !important; opacity:0 !important; position:absolute !important; top:-9999px !important;" />`;
  }
  
  // Generate tracking link with pixel
  generateTrackingLink(originalUrl, options = {}) {
    const trackingOptions = {
      ...options,
      action: 'click'
    };
    
    const pixelUrl = this.generatePixelUrl(trackingOptions);
    
    // For click tracking, you might want to redirect through your API
    return `${this.baseUrl}/api/redirect?url=${encodeURIComponent(originalUrl)}&${new URLSearchParams(trackingOptions).toString()}`;
  }
  
  // Track custom events (for use in web pages)
  track(eventName, properties = {}) {
    const pixelUrl = this.generatePixelUrl({
      action: eventName,
      ...properties
    });
    
    // Create invisible image to trigger tracking
    const img = new Image();
    img.src = pixelUrl;
  }
}

// Email Template Pixel Helpers
const EmailPixels = {
  // Kickstarter campaign pixels
  kickstarter: {
    welcome: (subscriberId) => new GoldenWingsAnalytics({ subscriberId }).generatePixelHtml({
      emailType: 'welcome',
      campaign: 'kickstarter-welcome'
    }),
    
    update: (subscriberId, updateNumber) => new GoldenWingsAnalytics({ subscriberId }).generatePixelHtml({
      emailType: 'campaign-update',
      campaign: `kickstarter-update-${updateNumber}`
    }),
    
    launch: (subscriberId) => new GoldenWingsAnalytics({ subscriberId }).generatePixelHtml({
      emailType: 'launch-announcement', 
      campaign: 'kickstarter-launch'
    }),
    
    reminder: (subscriberId, daysLeft) => new GoldenWingsAnalytics({ subscriberId }).generatePixelHtml({
      emailType: 'reminder',
      campaign: `kickstarter-reminder-${daysLeft}days`
    })
  },
  
  // League charter pixels
  league: {
    invitation: (subscriberId) => new GoldenWingsAnalytics({ subscriberId }).generatePixelHtml({
      emailType: 'league-invitation',
      campaign: 'league-charter'
    })
  }
};

// Bulk pixel generation for email service integration
function generateBulkPixels(subscriberList, emailType, campaign) {
  return subscriberList.map(subscriber => ({
    email: subscriber.email,
    subscriberId: subscriber.id,
    pixel: new GoldenWingsAnalytics({
      subscriberId: subscriber.id
    }).generatePixelHtml({
      emailType,
      campaign
    })
  }));
}

// Export for different environments
if (typeof module !== 'undefined' && module.exports) {
  // Node.js
  module.exports = { GoldenWingsAnalytics, EmailPixels, generateBulkPixels };
} else if (typeof window !== 'undefined') {
  // Browser
  window.GoldenWingsAnalytics = GoldenWingsAnalytics;
  window.EmailPixels = EmailPixels;
  window.generateBulkPixels = generateBulkPixels;
}

// Usage Examples:
/*

// 1. Basic pixel for email open tracking
const analytics = new GoldenWingsAnalytics({
  baseUrl: 'https://golden-wings-analytics.vercel.app',
  subscriberId: 'user_12345'
});

const openPixel = analytics.generatePixelHtml({
  emailType: 'welcome',
  campaign: 'kickstarter-prelaunch'
});

// 2. Click tracking link
const trackingLink = analytics.generateTrackingLink(
  'https://www.kickstarter.com/projects/golden-wings-robyn',
  { action: 'cta-click', campaign: 'launch-email' }
);

// 3. Quick campaign pixels
const welcomePixel = EmailPixels.kickstarter.welcome('subscriber_123');
const launchPixel = EmailPixels.kickstarter.launch('subscriber_123');

// 4. Bulk generation for Mailchimp/ConvertKit
const pixels = generateBulkPixels([
  { email: 'user1@example.com', id: 'sub_1' },
  { email: 'user2@example.com', id: 'sub_2' }
], 'launch-announcement', 'kickstarter-launch');

*/