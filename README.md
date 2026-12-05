# Mayuu — Living ASCII Portrait

A personal, browser-based ASCII portrait studio. Choose any photo and it becomes a glowing animated portrait made from characters. The engine supports breathing, blinking, cursor-following eyes, wind-swept hair, particles, ripples and PNG capture.

## Run it
1. Open `index.html` in Chrome, Edge, Firefox or Safari.
2. Tap **Choose your photo** and select a clear, front-facing portrait.
3. Move your mouse or finger over the portrait; tap/click to create ripples.

No build step or dependencies required. Photos are processed locally in your browser and are not uploaded.

## Controls
- Move mouse / finger: spotlight, ripples and eye tracking (after calibration)
- Click / tap: ripple
- `C`: calibrate eye positions and chin
- `D`: show calibration/debug overlay
- `T`: switch dark / paper theme
- `S`: save current frame as PNG
- `R`: replay reveal
- Drag and drop: load another photo

## GitHub Pages
Enable **Settings → Pages → Deploy from a branch → main / root**. The default project does not contain your photo. Do not publish a portrait image unless you are comfortable making it public.

## Personal portrait setup
Run `node tools/embed-photo.js my-photo.jpg` to generate a local `my-portrait.js`. That file is ignored by Git so your photo is not committed accidentally.

## Credits
Animation engine based on the supplied Animated ASCII Portrait project. Original project license: MIT (see `LICENSE`).