// Golden Wings Robyn - Customizable Analytics Pixel API
// Deploy to Vercel for tracking newsletter engagement

export default async function handler(req, res) {
  // Set CORS headers for cross-origin requests
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }
  
  try {
    // Extract tracking parameters
    const {
      campaign = 'unknown',
      email_type = 'unknown',
      subscriber_id = 'anonymous',
      action = 'open',
      timestamp = Date.now(),
      user_agent = req.headers['user-agent'] || 'unknown',
      ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress || 'unknown'
    } = req.query;
    
    // Create tracking event
    const trackingEvent = {
      event_id: `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      campaign,
      email_type,
      subscriber_id,
      action,
      timestamp: new Date(parseInt(timestamp)).toISOString(),
      user_agent,
      ip: ip.split(',')[0].trim(), // Get first IP if multiple
      referrer: req.headers.referer || 'direct',
      golden_wings_session: req.headers.cookie || 'no_session'
    };
    
    // Log the event (in production, send to your analytics service)
    console.log('📊 Golden Wings Analytics Event:', trackingEvent);
    
    // You can integrate with various analytics services here:
    
    // 1. Google Analytics 4
    if (process.env.GA4_MEASUREMENT_ID) {
      await sendToGA4(trackingEvent);
    }
    
    // 2. Custom database (Supabase, Airtable, etc.)
    if (process.env.DATABASE_URL) {
      await saveToDatabase(trackingEvent);
    }
    
    // 3. Webhook to other services
    if (process.env.WEBHOOK_URL) {
      await sendWebhook(trackingEvent);
    }
    
    // Return 1x1 transparent pixel
    const pixel = Buffer.from(
      'R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
      'base64'
    );
    
    res.setHeader('Content-Type', 'image/gif');
    res.setHeader('Content-Length', pixel.length);
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
    
    res.status(200).send(pixel);
    
  } catch (error) {
    console.error('❌ Analytics Pixel Error:', error);
    
    // Still return pixel even if tracking fails
    const pixel = Buffer.from(
      'R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
      'base64'
    );
    
    res.setHeader('Content-Type', 'image/gif');
    res.status(200).send(pixel);
  }
}

// Google Analytics 4 integration
async function sendToGA4(event) {
  if (!process.env.GA4_MEASUREMENT_ID || !process.env.GA4_API_SECRET) {
    return;
  }
  
  try {
    const response = await fetch(`https://www.google-analytics.com/mp/collect?measurement_id=${process.env.GA4_MEASUREMENT_ID}&api_secret=${process.env.GA4_API_SECRET}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        client_id: event.subscriber_id,
        events: [{
          name: 'email_engagement',
          parameters: {
            campaign_name: event.campaign,
            email_type: event.email_type,
            engagement_action: event.action,
            custom_timestamp: event.timestamp
          }
        }]
      })
    });
    
    console.log('📈 Sent to GA4:', response.status);
  } catch (error) {
    console.error('❌ GA4 Error:', error);
  }
}

// Database integration (customize for your database)
async function saveToDatabase(event) {
  try {
    // Example with Supabase
    // const { createClient } = require('@supabase/supabase-js');
    // const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY);
    // await supabase.from('email_analytics').insert(event);
    
    // Example with Airtable
    // await fetch(`https://api.airtable.com/v0/${process.env.AIRTABLE_BASE_ID}/Analytics`, {
    //   method: 'POST',
    //   headers: {
    //     'Authorization': `Bearer ${process.env.AIRTABLE_API_KEY}`,
    //     'Content-Type': 'application/json'
    //   },
    //   body: JSON.stringify({ fields: event })
    // });
    
    console.log('💾 Saved to database');
  } catch (error) {
    console.error('❌ Database Error:', error);
  }
}

// Webhook integration
async function sendWebhook(event) {
  try {
    await fetch(process.env.WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(event)
    });
    
    console.log('🔗 Sent webhook');
  } catch (error) {
    console.error('❌ Webhook Error:', error);
  }
}