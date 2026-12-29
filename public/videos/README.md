# Adding Videos to Third Gear Films (`thirdgearfilms.co`)

You can add your videos in **any** of three formats — raw `.mp4` files (recommended), Vimeo IDs, or Instagram Reel links — by editing `src/data/siteData.js`.

## Option 1: Raw `.mp4` Files (Recommended)
1. Compress your `.mp4` clips (H.264, 1080p, ideally 5–15 MB for fast web playback).
2. Drop them inside this folder (`public/videos/`). Suggested filenames:
   - `apex-velocity-cut.mp4`
   - `apex-velocity-reel.mp4`
   - `kinetic-pulse-reel-01.mp4`
   - `kinetic-pulse-reel-02.mp4`
   - `noir-atelier-bts.mp4`
   - `aarav-meera-film.mp4`
   - `afterglow-ridge-film.mp4`
   - `third-gear-showreel.mp4`
3. In `src/data/siteData.js`, set `videoUrl: '/videos/your-file.mp4'` on the project or individual cut inside `cuts: [...]` (and/or inside `INSTAGRAM_REELS`).
   - Grid tiles automatically play a muted, looping preview on hover/scroll and open in the full sound-toggle lightbox when clicked.

## Option 2: Vimeo Embeds (Great for 5–8 min Wedding or Ad Films)
- Set `vimeoId: '123456789'` on any cut in `STORIES_IN_MOTION` inside `src/data/siteData.js`.

## Option 3: Instagram Reel Links (For the Vertical Reels Carousel)
- In `INSTAGRAM_REELS` inside `src/data/siteData.js`, paste your Reel URL as `instagramUrl: 'https://www.instagram.com/reel/YOUR_REEL_ID/'` (or set `videoUrl` to play a raw `.mp4` directly with zero Instagram UI).
