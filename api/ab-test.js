// Golden Wings Robyn - A/B Testing API
// Returns different signup form variations to test conversion rates

export default function handler(req, res) {
  // Get visitor's test variant (A or B)
  const variants = ['A', 'B'];
  const visitorId = req.headers['x-forwarded-for'] || req.connection.remoteAddress || 'unknown';
  
  // Simple hash to assign consistent variant per visitor
  const hash = visitorId.split('').reduce((a, b) => {
    a = ((a << 5) - a) + b.charCodeAt(0);
    return a & a;
  }, 0);
  
  const variant = variants[Math.abs(hash) % variants.length];
  
  // Define test variations
  const testVariations = {
    A: {
      variant: 'A',
      headline: 'Be the First to Know!',
      subheadline: 'Join our exclusive pre-launch list for Golden Wings Robyn',
      buttonText: 'Notify Me',
      buttonColor: '#FFD700',
      benefits: [
        'Early bird pricing',
        'Exclusive updates',
        'Behind-the-scenes content'
      ],
      urgency: false
    },
    B: {
      variant: 'B', 
      headline: 'Don\'t Miss This Journey! ✈️',
      subheadline: 'Get VIP access to the Golden Wings Robyn Kickstarter launch',
      buttonText: 'Get VIP Access',
      buttonColor: '#FF6B6B',
      benefits: [
        '🎁 Exclusive early bird rewards',
        '📧 Priority launch notifications', 
        '🎬 Bonus documentary content',
        '⭐ VIP backer status'
      ],
      urgency: true,
      urgencyText: 'Limited spots available!'
    }
  };
  
  // Track the test assignment
  console.log(`A/B Test Assignment: Visitor ${visitorId.slice(-6)} assigned to variant ${variant}`);
  
  res.status(200).json({
    ...testVariations[variant],
    timestamp: new Date().toISOString(),
    visitorId: visitorId.slice(-6) // Only last 6 chars for privacy
  });
}