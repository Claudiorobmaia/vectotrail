# VectoTrail landing page

Single-page project built with HTML, CSS, and JavaScript. No installation is required.

## How to open

1. Extract the ZIP file.
2. Open the project folder in VS Code.
3. Right-click `index.html` and choose **Open with Live Server**.

## Main files

- Page content, navigation, contact details, and form: `index.html`.
- Help Center content: `help/index.html` (published at `/help/`).
- Colors and section backgrounds: `assets/css/style.css`.
- Topographic background: `assets/css/map-background.css` and `assets/js/map-background.js`.
- General interactions: `assets/js/script.js`.
- Scroll-controlled hero video: `assets/js/video-scroll.js`.
- Interface carousel: `assets/js/carousel.js`.
- Images and logo: `assets/images`.
- Hero video: `assets/video/videovectotrail-scroll.mp4`.

## Background images

Copy the replacement image to `assets/images`, then update these variables at the beginning of `style.css`:

```css
--hero-image: url('../images/sua-foto-hero.jpg');
--engineering-image: url('../images/sua-foto-engenharia.jpg');
--video-image: url('../images/your-video-section-image.jpg');
```

Use large horizontal images, preferably at least 1920 × 1080 pixels.

The interface carousel images and text are configured in `assets/js/carousel.js`.

## Help page

The main hamburger menu already links to `/help/`. Keep the `help` folder beside the main `index.html` when uploading or deploying the project.
