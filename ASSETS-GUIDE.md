# ASSET DIRECTORY STRUCTURE

## Required Files

### Videos (assets/videos/)
```
hero-3d.mp4          ← MANDATORY: Hero background video
video1.mp4           ← MANDATORY: Henna Art Video Gallery #1
video2.mp4           ← MANDATORY: Henna Art Video Gallery #2
video3.mp4           ← MANDATORY: Henna Art Video Gallery #3
video4.mp4           ← MANDATORY: Henna Art Video Gallery #4
video5.mp4           ← MANDATORY: Henna Art Video Gallery #5
video6.mp4           ← MANDATORY: Henna Art Video Gallery #6
```

### Images (assets/images/)
```
gallery1.jpg         ← Bridal design
gallery2.jpg         ← Bridal design
gallery3.jpg         ← Arabic design
gallery4.jpg         ← Arabic design
gallery5.jpg         ← Traditional design
gallery6.jpg         ← Traditional design
gallery7.jpg         ← Minimal design
gallery8.jpg         ← Minimal design
```

## File Requirements

### Hero Video (hero-3d.mp4)
- Format: MP4 (H.264 codec recommended)
- Resolution: 1920×1080 minimum (4K preferred)
- Duration: 10-30 seconds
- Content: Elegant henna/mehendi related visuals
- File size: Under 10MB for optimal loading
- Must be royalty-free or self-created

### Gallery Images
- Format: JPG or PNG
- Resolution: 800×800 pixels minimum
- Aspect ratio: 1:1 (square) recommended
- Quality: High-resolution, professionally shot
- File size: Under 500KB each (optimize for web)
- Categories should match gallery filtering

### Gallery Videos (Optional)
- Format: MP4
- Resolution: 1920×1080 recommended
- Duration: 15-60 seconds
- Content: Henna application process, finished designs
- File size: Under 5MB each

## Organization Tips

1. **Name files descriptively**:
   - gallery-bridal-1.jpg
   - gallery-arabic-1.jpg
   - etc.

2. **Optimize before uploading**:
   - Compress images without losing quality
   - Use tools like TinyPNG or ImageOptim

3. **Backup original files**:
   - Keep high-resolution originals separately
   - Store in cloud backup

4. **Consistent styling**:
   - Maintain similar lighting and backgrounds
   - Ensure consistent image quality
   - Match the luxury aesthetic of the site

## Adding More Content

To add more gallery items:

### For Images:
1. Add new image to assets/images/
2. Update index.html with new gallery-item div
3. Set appropriate data-category
4. Add descriptive alt text

### For Videos:
1. Add new video to assets/videos/
2. Copy video-item structure in HTML
3. Update source path
4. Add overlay content

## File Validation Checklist

Before final deployment:
- [ ] All required files present
- [ ] File names match HTML references
- [ ] Video plays in all modern browsers
- [ ] Images load without errors
- [ ] File sizes optimized for web
- [ ] Content matches luxury brand aesthetic