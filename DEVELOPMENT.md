# ShoreSquad Development Guide

## 🎯 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm start
```
The app opens at `http://localhost:8000` with live reload enabled.

### 3. Open in Editor
- VS Code: `code .`
- Cursor: `cursor .`

## 🛠️ Development Workflow

### Working with Live Server
- Saves automatically trigger page reload
- Changes are visible instantly
- No build step required

### Testing Features
1. **Map Feature**
   - Visit the "Map" section
   - Search for locations
   - Filter by date range
   - Click events to see details

2. **Weather Integration**
   - Grant location permission when prompted
   - Real weather will load for your area
   - Falls back to sample forecast if disabled

3. **Crew Management**
   - Create new squads via "Start a Crew"
   - Add crew members
   - View crew statistics

4. **Offline Mode**
   - Open DevTools → Application → Service Workers
   - Check "Offline" box
   - Navigate app - works without internet!

## 📝 Code Structure

### index.html
- Semantic HTML5 structure
- Accessibility landmarks (header, nav, main, footer)
- ARIA labels for screen readers
- Progressive enhancement

### css/styles.css
- CSS custom properties (variables) for theming
- Mobile-first responsive design
- Animations and transitions
- Dark mode support

### js/app.js
- Object-oriented design with classes
- Separation of concerns (MapManager, WeatherManager, CrewManager)
- Performance utilities (debounce, throttle, caching)
- Error handling and graceful degradation

## 🔌 API Integration

### Weather API Setup
1. Get API key from [OpenWeatherMap](https://openweathermap.org/api)
2. Replace `YOUR_API_KEY_HERE` in `js/app.js` line 12
3. Weather data will load automatically

### Sample Data
Currently using sample data. To use real data:
- Update `SAMPLE_EVENTS` in `js/app.js` with API calls
- Add authentication if needed
- Implement backend sync

## 🎨 Customization

### Change Colour Palette
Edit CSS variables in `css/styles.css`:
```css
:root {
    --primary: #0066CC;        /* Ocean Blue */
    --secondary: #22C55E;      /* Vibrant Green */
    --accent: #FF6B35;         /* Warm Coral */
    /* ... more colours ... */
}
```

### Modify Layout
- Update breakpoints in media queries (768px, 480px)
- Change font sizes in CSS variables
- Adjust spacing/padding values

## 🚀 Deployment

### Static Hosting (GitHub Pages, Netlify, Vercel)
```bash
# No build required - entire repo is static
git push origin main
```

### With Node.js Server
```bash
npm install express
# Create server.js to serve files
node server.js
```

### Docker
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY . .
RUN npm install
CMD ["npm", "start"]
```

## 🧪 Testing

### Manual Testing Checklist
- [ ] Load page on mobile
- [ ] Test all navigation links
- [ ] Try search functionality
- [ ] Test form submission
- [ ] Check offline mode
- [ ] Verify accessibility (Tab navigation)
- [ ] Test dark mode toggle
- [ ] Validate responsive design

### Browser DevTools
1. **Accessibility Audit**
   - DevTools → Lighthouse → Accessibility
   - Target: 90+ score

2. **Performance Audit**
   - DevTools → Lighthouse → Performance
   - Target: 85+ score

3. **Responsive Design**
   - DevTools → Toggle Device Toolbar (Ctrl+Shift+M)
   - Test on: iPhone, iPad, Android

## 📚 Resources

### Documentation
- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS Tricks](https://css-tricks.com/)
- [Leaflet.js](https://leafletjs.com/)

### Tools
- [Can I Use](https://caniuse.com/) - Browser compatibility
- [Contrast Checker](https://webaim.org/resources/contrastchecker/) - WCAG contrast
- [CSS Variables Generator](https://www.css-variables-generator.com/)

### APIs
- [OpenWeatherMap](https://openweathermap.org/api)
- [OpenStreetMap](https://www.openstreetmap.org/)
- [MDN Geolocation](https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API)

## 🐛 Debugging

### Common Issues

**Map not showing**
- Check browser console for errors
- Verify Leaflet.js CDN is loaded
- Check latitude/longitude values

**Weather not loading**
- Check API key is correct
- Verify geolocation permission
- Check OpenWeatherMap API status

**Service Worker issues**
- Clear browser cache
- DevTools → Application → Storage → Clear
- Unregister old service workers

**Offline mode not working**
- Ensure https (or localhost)
- Check Service Worker is registered
- Verify cache files exist

## 📞 Support

- Check README.md for feature overview
- Review code comments for implementation details
- Inspect browser console for error messages

## 🤝 Contributing

### Before Committing
```bash
git add .
git commit -m "feat: describe your change"
```

### Commit Message Format
- `feat:` New feature
- `fix:` Bug fix
- `style:` CSS/formatting
- `refactor:` Code reorganization
- `docs:` Documentation
- `test:` Testing

## 📈 Performance Tips

1. **Lazy Load Images**
   - Add `loading="lazy"` to img tags
   - Implement IntersectionObserver

2. **Optimize CSS**
   - Remove unused rules
   - Use CSS variables for theming
   - Minimize animations

3. **Optimize JavaScript**
   - Defer non-critical scripts
   - Use event delegation
   - Cache DOM queries

4. **Network**
   - Enable gzip compression
   - Use CDN for libraries
   - Cache API responses

## 🔐 Security

- Validate all user input
- Sanitize form data
- Use HTTPS in production
- Protect API keys
- Implement CORS headers

---

**Happy coding! 🏄‍♂️ Rally your crew. Clean the coast. 🌊**
