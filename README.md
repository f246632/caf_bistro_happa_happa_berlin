# Café & Bistro happa-happa Berlin - Website

A beautiful, modern, and fully responsive website for Café & Bistro happa-happa, located in Berlin-Weißensee.

![Website Preview](./images/source/hero-1.jpg)

## 📋 About the Café

**Café & Bistro happa-happa** has been serving the Berlin-Weißensee community since 2008. This family-friendly café offers:

- ☕ Excellent coffee and tea selection
- 🥐 Fresh breakfast items daily
- 🍲 Homemade soups and pasta
- 🍰 Delicious cakes and pastries
- 🌿 Vegan and vegetarian options
- ☀️ Rooftop terrace
- 💻 Laptop-friendly workspace

**Location:** Smetanastraße 17, 13088 Berlin, Deutschland
**Phone:** +49 30 29045225
**Hours:** Monday-Saturday, 08:00-18:00

## 🌟 Website Features

### Design & User Experience
- **Modern, Professional Design** - Clean Berlin café aesthetic with warm color palette
- **Fully Responsive** - Perfect display on all devices (mobile, tablet, desktop, 4K)
- **Fast Loading** - Optimized images and efficient code
- **Smooth Animations** - Elegant transitions and scroll effects
- **Accessibility** - WCAG 2.1 AA compliant with keyboard navigation support

### Sections
1. **Hero Section** - Stunning full-screen introduction
2. **About** - Café story and unique features
3. **Menu** - Complete food and drink offerings
4. **Gallery** - Beautiful photo showcase with lightbox
5. **Reviews** - Real customer testimonials
6. **Location** - Interactive Google Maps integration
7. **Contact** - Contact form and social media links

### Technical Features
- Semantic HTML5
- Modern CSS3 (Grid, Flexbox, Custom Properties)
- Vanilla JavaScript (no dependencies)
- SEO optimized with Schema.org markup
- Open Graph meta tags for social sharing
- Lazy loading images
- Touch-friendly mobile gallery
- Form validation
- Smooth scrolling navigation

## 🚀 Live Website

**GitHub Pages:** https://f246632.github.io/caf_bistro_happa_happa_berlin
**Repository:** https://github.com/f246632/caf_bistro_happa_happa_berlin

## 📁 Project Structure

```
caf_bistro_happa_happa_berlin/
├── index.html                 # Main HTML file
├── css/
│   ├── style.css             # Main styles
│   └── responsive.css        # Responsive design
├── js/
│   ├── main.js               # Core functionality
│   └── gallery.js            # Gallery & modal
├── images/
│   ├── source/               # Original images (10 photos)
│   ├── optimized/            # Web-optimized images
│   ├── thumbnails/           # Thumbnail versions
│   └── icons/                # UI icons
├── reviews.json              # Customer reviews data
├── menu.json                 # Menu items data
└── README.md                 # This file
```

## 💻 Local Development

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Optional: Local web server for testing

### Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/f246632/caf_bistro_happa_happa_berlin.git
   cd caf_bistro_happa_happa_berlin
   ```

2. **Open locally:**
   - Simply open `index.html` in your browser, or
   - Use a local server (recommended):

   **Using Python:**
   ```bash
   python -m http.server 8000
   # Visit http://localhost:8000
   ```

   **Using Node.js:**
   ```bash
   npx http-server
   # Visit http://localhost:8080
   ```

   **Using VS Code:**
   - Install "Live Server" extension
   - Right-click `index.html` → "Open with Live Server"

### Making Changes

1. Edit HTML in `index.html`
2. Modify styles in `css/style.css` or `css/responsive.css`
3. Update JavaScript in `js/main.js` or `js/gallery.js`
4. Test changes across different screen sizes
5. Commit and push to GitHub

## 🎨 Customization

### Colors
Edit CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #8B6F47;     /* Warm brown */
    --primary-dark: #6B4F27;      /* Dark brown */
    --secondary-color: #C9A66B;   /* Light tan */
    --accent-color: #D4A574;      /* Golden accent */
    /* ... */
}
```

### Content
- **Menu Items:** Edit `menu.json` or update directly in `index.html`
- **Reviews:** Modify `reviews.json`
- **Contact Info:** Update in `index.html` sections
- **Images:** Replace files in `images/source/` directory

### Fonts
Currently using:
- **Headings:** Playfair Display (serif)
- **Body:** Lato (sans-serif)

Change in `<head>` of `index.html` and CSS variables.

## 📊 Research & Data Sources

### Information Gathered:
- **Social Media:**
  - Instagram: [@happahappaberlin](https://www.instagram.com/happahappaberlin/)
  - Facebook: [cafehappahappaberlin](https://www.facebook.com/cafehappahappaberlin/)

- **Review Sources:**
  - Restaurant Guru (4.6/5 rating)
  - Yelp (32+ reviews)
  - TripAdvisor

- **Menu Research:**
  - Specialties: Red lentil soup (customer favorite)
  - Offerings: Coffee, cakes, soups, pasta, sandwiches, focaccia
  - Features: Vegan options, fresh ingredients, rooftop terrace

- **Hours:** Monday-Saturday 08:00-18:00, Sunday closed

### Images:
- 10 high-quality photos from Google Maps
- Showing interior, atmosphere, exterior views
- All optimized for web performance

## 🔧 Technical Details

### Performance Optimizations
- Lazy loading for images
- Debounced scroll events
- Minimal external dependencies
- Optimized CSS delivery
- Compressed images

### Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

### Accessibility Features
- Semantic HTML elements
- ARIA labels and roles
- Keyboard navigation support
- Focus management
- Skip to content link
- High contrast mode support
- Reduced motion support

## 📱 Social Media

- **Instagram:** [@happahappaberlin](https://www.instagram.com/happahappaberlin/)
- **Facebook:** [Café & Bistro happa happa](https://www.facebook.com/cafehappahappaberlin/)
- **Google Maps:** [View on Google Maps](https://www.google.com/maps/search/?api=1&query=Café%20-%20Bistro%20happa-happa%20Berlin&query_place_id=ChIJae75psRNqEcRUGZvc6gjIJ4)

## 📄 License

This website was created for Café & Bistro happa-happa Berlin. All content and images are property of the café.

## 🙏 Credits

- **Design & Development:** Custom website created with modern web standards
- **Photos:** Google Maps user contributions
- **Fonts:** Google Fonts (Playfair Display, Lato)
- **Icons:** Custom SVG icons

## 📞 Contact

For questions or updates to the website, please contact:

**Café & Bistro happa-happa**
Smetanastraße 17
13088 Berlin, Deutschland
Tel: +49 30 29045225

---

**Last Updated:** October 24, 2024
**Version:** 1.0.0

🎨 Built with care for the Berlin café community ☕
