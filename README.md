# Golden Wings Robyn - Squarespace Kickstarter Campaign

Custom code repository for the Golden Wings Robyn Kickstarter pre-launch campaign on Squarespace.

## 🎯 Purpose

This repository contains custom code injections, tracking scripts, and marketing integrations for your Squarespace website at www.golden-wings-robyn.com.

## 📁 Repository Structure

```
golden-wings-robyn-kickstarter/
├── code-injection/
│   ├── header/           # Code for Settings > Advanced > Code Injection > Header
│   ├── footer/           # Code for Settings > Advanced > Code Injection > Footer
│   ├── custom-css/       # Custom CSS for Design > Custom CSS
│   └── marketing/        # Marketing and analytics scripts
├── assets/               # Images and files to upload to Squarespace
└── README.md            # This file
```

## 🚀 How to Use

### 1. Code Injection (Settings > Advanced > Code Injection)

**Header Code:** Copy contents from `code-injection/header/` files
**Footer Code:** Copy contents from `code-injection/footer/` files

### 2. Custom CSS (Design > Custom CSS)

Copy contents from `code-injection/custom-css/` files

### 3. Marketing Tools

Scripts in `code-injection/marketing/` for:
- Kickstarter pre-launch widget
- Email capture enhancement
- Analytics tracking
- Social media pixels

## 🛠️ Squarespace Integration Points

- **Code Injection**: Add custom HTML/JS/CSS
- **Custom CSS**: Override default styles
- **Code Blocks**: Add custom functionality to specific pages
- **Marketing**: Integrate third-party tools

## 🎬 Video Processing Tools

### Scene Storyboard Generator

The `scene_storyboard.py` script detects scene changes in video files and generates a visual storyboard for documentary planning and review.

**Requirements:**
- Python 3.7+
- ffmpeg (must be installed and in PATH)
- Pillow (install via: `pip install -r requirements.txt`)

**Usage:**
```bash
python3 scene_storyboard.py video.mp4 -t 0.4 -c 5 -o storyboard.png
```

**Options:**
- `-t, --threshold`: Scene change detection sensitivity (0-1, default: 0.4)
- `-c, --cols`: Number of columns in the storyboard grid (default: 5)
- `-o, --output`: Output filename (default: storyboard.png)

## 📝 Kickstarter Campaign Checklist

- [ ] Install Kickstarter pre-launch widget
- [ ] Set up email capture with Mailchimp/ConvertKit
- [ ] Add Facebook Pixel for retargeting
- [ ] Configure Google Analytics
- [ ] Create countdown timer
- [ ] Add social sharing buttons
- [ ] Set up referral tracking

## 🔗 Resources

- [Squarespace Code Injection Guide](https://support.squarespace.com/hc/en-us/articles/205815908)
- [Kickstarter Pre-Launch Best Practices](https://www.kickstarter.com/blog)
- [Squarespace Developer Platform](https://developers.squarespace.com)

## 📄 License

© 2025 Golden Wings Robyn. All rights reserved.