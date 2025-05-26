// Golden Wings Robyn - Dynamic Countdown API
// Returns time until documentary release or Kickstarter launch

export default function handler(req, res) {
  // Set your launch date here
  const LAUNCH_DATE = new Date('2025-02-14T12:00:00-06:00'); // Feb 14, 2025 at noon CST
  
  const now = new Date();
  const difference = LAUNCH_DATE - now;
  
  if (difference <= 0) {
    // Campaign has launched!
    return res.status(200).json({
      launched: true,
      message: "🚀 WE'RE LIVE ON KICKSTARTER!",
      kickstarterUrl: "https://www.kickstarter.com/projects/golden-wings-robyn",
      slayLevel: "MAXIMUM"
    });
  }
  
  // Calculate time remaining
  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);
  
  // Return countdown data
  res.status(200).json({
    launched: false,
    days,
    hours,
    minutes,
    seconds,
    totalMilliseconds: difference,
    launchDate: LAUNCH_DATE.toISOString(),
    message: `${days} days until Golden Wings takes flight!`,
    slayLevel: days < 7 ? "COSMIC" : days < 30 ? "LEGENDARY" : "BUILDING"
  });
}