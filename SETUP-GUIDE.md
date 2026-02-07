# 🚀 Quick Setup Guide

## 📋 Prerequisites Checklist

Before starting, ensure you have:

- [ ] A code editor (VS Code, Sublime Text, etc.)
- [ ] Modern web browser (Chrome, Firefox, Safari)
- [ ] Basic understanding of file management
- [ ] Your business WhatsApp number ready

## 🛠️ Step-by-Step Setup

### 1. **Create Required Folder Structure**
```bash
# Navigate to your project folder
cd /Users/Web\ Development/Hajira

# Create asset directories
mkdir -p assets/videos assets/images
```

### 2. **Add Required Media Files**

**MANDATORY FILES:**
```
assets/
├── videos/
│   └── hero-3d.mp4          # Hero background video (MP4 format)
│   └── video1.mp4           # Henna Art Video Gallery #1
│   └── video2.mp4           # Henna Art Video Gallery #2
│   └── video3.mp4           # Henna Art Video Gallery #3
│   └── video4.mp4           # Henna Art Video Gallery #4
│   └── video5.mp4           # Henna Art Video Gallery #5
│   └── video6.mp4           # Henna Art Video Gallery #6
└── images/
    ├── gallery1.jpg         # Bridal design
    ├── gallery2.jpg         # Bridal design
    ├── gallery3.jpg         # Arabic design
    ├── gallery4.jpg         # Arabic design
    ├── gallery5.jpg         # Traditional design
    ├── gallery6.jpg         # Traditional design
    ├── gallery7.jpg         # Minimal design
    └── gallery8.jpg         # Minimal design
```

**VIDEO REQUIREMENTS:**
- Format: MP4
- Resolution: Minimum 1920x1080
- Duration: 10-30 seconds
- Content: Elegant henna/mehendi related visuals
- Must be royalty-free or self-created

**IMAGE REQUIREMENTS:**
- Format: JPG or PNG
- Resolution: Minimum 800x800 pixels
- Quality: High-resolution henna photos
- Categories: Bridal, Arabic, Traditional, Minimal

### 3. **Configure WhatsApp Integration** ⭐ **MOST IMPORTANT**

Open `script.js` and find line 183:

```javascript
// CHANGE THIS TO YOUR ACTUAL WHATSAPP NUMBER
const WHATSAPP_NUMBER = '919XXXXXXXXX'; // Replace with your 10-digit number

// CORRECT FORMAT EXAMPLES:
// India: '919876543210'
// USA: '12345678901'
// UK: '447123456789'
```

### 4. **Update Business Information**

In `index.html`, update these sections:

**Lines ~455-460: Address Information**
```html
<p class="gold-soft">Izzah's Henna</p>
<p class="gold-soft">2nd St, Anna Nagar</p>
<p class="gold-soft">Tiruvannamalai, Tiruvannamalai 606601</p>
```

**Lines ~465-470: Contact Information**
```html
<p class="gold-soft"><i class="fas fa-phone"></i> +91 YOUR-PHONE-NUMBER</p>
<p class="gold-soft"><i class="fas fa-envelope"></i> YOUR-EMAIL@domain.com</p>
```

### 5. **Test Your Website**

**Desktop Testing:**
1. Double-click `index.html` to open in browser
2. Test all navigation links
3. Verify hero video plays automatically
4. Check gallery filtering works
5. Test booking form submission

**Mobile Testing:**
1. Open browser developer tools (F12)
2. Toggle device toolbar
3. Test mobile menu functionality
4. Verify responsive design
5. Check touch interactions

### 6. **Optional Enhancements**

**Add More Gallery Items:**
- Copy existing gallery-item divs
- Add more images to assets/images/
- Add more videos to assets/videos/

**Customize Colors:**
In `style.css`, modify the `:root` variables:
```css
--gold-primary: #d4af37;  /* Change main gold color */
--gold-light: #f9d689;    /* Change light gold */
--henna-green: #2d8d45;   /* Change mehendi green */
```

**Modify Fonts:**
1. Change Google Fonts import in `index.html` head
2. Update `--font-heading` and `--font-body` in CSS

## 🎯 Testing Checklist

### Essential Tests:
- [ ] Hero video autoplays and loops
- [ ] Custom cursor works on desktop
- [ ] Mobile menu opens/closes properly
- [ ] Gallery filters by category
- [ ] Lightbox opens for images and videos
- [ ] Booking form validates correctly
- [ ] WhatsApp redirects work
- [ ] All sections animate on scroll
- [ ] Website is responsive on all devices
- [ ] No console errors in browser

### Browser Compatibility:
- [ ] Google Chrome (latest)
- [ ] Mozilla Firefox (latest)
- [ ] Safari (latest)
- [ ] Microsoft Edge (latest)
- [ ] Mobile browsers (iOS Safari, Android Chrome)

## 🚨 Troubleshooting

### Common Issues & Solutions:

**Issue: Hero video not showing**
- Solution: Verify `assets/videos/hero-3d.mp4` exists
- Solution: Check video format is MP4
- Solution: Ensure video is not corrupted

**Issue: WhatsApp not working**
- Solution: Check number format in script.js
- Solution: Verify no spaces or special characters
- Solution: Test with country code included

**Issue: Gallery images not loading**
- Solution: Verify all 8 images exist in assets/images/
- Solution: Check file names match exactly
- Solution: Ensure images are valid JPG/PNG files

**Issue: Mobile menu not working**
- Solution: Test on actual mobile device
- Solution: Check for JavaScript errors in console
- Solution: Verify hamburger element exists

**Issue: Animations not smooth**
- Solution: Close other browser tabs
- Solution: Clear browser cache
- Solution: Test on different device

## 📱 Mobile Optimization Tips

1. **Touch Targets**: All buttons are minimum 44px for easy tapping
2. **Fast Loading**: Optimized for mobile networks
3. **Responsive Images**: Scale properly on all screen sizes
4. **Smooth Scrolling**: Optimized for mobile touch scrolling

## 🔒 Security Notes

- **No backend required**: All functionality is client-side
- **Form data**: Only collects what's needed for booking
- **Privacy**: No data stored or transmitted to servers
- **Secure**: WhatsApp integration uses official API

## 🎨 Brand Customization

**Quick Brand Updates:**
- Business name: Search and replace "Izzah's Henna"
- Colors: Modify CSS variables in `:root`
- Fonts: Update Google Fonts and CSS variables
- Logo: Add your logo image to assets/images/

## 📞 Support Resources

**For Technical Issues:**
1. Check browser console for error messages
2. Verify all file paths are correct
3. Test with different browsers
4. Ensure all required files are present

**For Design Questions:**
1. Modify CSS variables for color changes
2. Adjust animation timing in CSS
3. Update content directly in HTML
4. Add custom styles at bottom of CSS file

---

## ✅ Final Verification

Before going live, ensure:

- [ ] All required media files are added
- [ ] WhatsApp number is correctly configured
- [ ] Business information is updated
- [ ] Website tested on multiple devices
- [ ] All functionality working properly
- [ ] No console errors present
- [ ] Loading times are acceptable
- [ ] Mobile experience is smooth

**Your premium henna website is now ready to attract and convert customers! 🎉**