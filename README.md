# Portfolio Website

A modern, responsive portfolio website built with HTML5, CSS3, and JavaScript, optimized for deployment and performance.

## Features

- 🎨 Modern, responsive design
- ⚡ Fast loading with Vite build system
- 📱 Mobile-first approach
- 🎭 Smooth animations and transitions
- 🔍 SEO optimized
- ♿ Accessible design
- 🚀 Easy deployment to GitHub Pages, Netlify, or Vercel

## Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Flexbox and Grid
- **JavaScript (ES6+)** - Interactive functionality
- **Vite** - Build tool and development server
- **Particles.js** - Background animations

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/portfolio-website.git
cd portfolio-website
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Customization

### Personal Information

1. Open `src/main.js` and update the `portfolioConfig` object:
```javascript
const portfolioConfig = {
    name: "Your Name",
    title: "Your Title",
    location: "Your City, Country",
    email: "your.email@example.com",
    phone: "+1 (555) 123-4567",
    // ... other config
};
```

2. Update the HTML content in `src/index.html`:
   - Replace placeholder text with your information
   - Add your actual project images to the `assets` folder
   - Update social media links

### Styling

- Main styles are in `src/styles/main.css`
- Colors and themes can be customized using CSS custom properties
- Responsive breakpoints are defined in the media queries section

### Adding Projects

1. Add project images to the `assets` folder
2. Update the project cards in the HTML
3. Modify the project data in the JavaScript if needed

## Deployment

### GitHub Pages

1. Build the project:
```bash
npm run build
```

2. Deploy to GitHub Pages:
```bash
npm run deploy
```

### Netlify

1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy!

### Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

## Performance Optimization

- Images are lazy-loaded for better performance
- CSS and JavaScript are minified in production
- Critical resources are preloaded
- Particles.js is loaded asynchronously

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Contact

- Email: your.email@example.com
- LinkedIn: [Your LinkedIn Profile](https://linkedin.com/in/yourusername)
- GitHub: [Your GitHub Profile](https://github.com/yourusername)

---

Made with ❤️ by [Your Name](https://github.com/yourusername)
