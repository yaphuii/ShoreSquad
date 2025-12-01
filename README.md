# 🏄 ShoreSquad - Beach Cleanup Map App

**Rally your crew. Track weather. Hit the next beach cleanup.**

ShoreSquad mobilizes young people to clean beaches by combining interactive maps, real-time weather tracking, and social features that make eco-action fun and connected.

## 🌊 Project Overview

### One-Line Pitch
Rally your crew, track weather, and hit the next beach cleanup with our dope map app!

### Why It Matters
ShoreSquad creates value by mobilizing Gen Z to clean beaches using weather intelligence and maps for easy planning, combined with social features to make environmental action fun and community-driven.

## 🎨 Brand Design

### Colour Palette
- **Primary Ocean Blue**: `#0066CC` - Trust, environment, water connection
- **Secondary Vibrant Green**: `#22C55E` - Growth, sustainability, action
- **Accent Warm Coral**: `#FF6B35` - Energy, youth, enthusiasm
- **Background Light Surf**: `#F0F9FF` - Clean, welcoming, modern
- **Text Deep Navy**: `#1E293B` - Readability, professionalism
- **Success Lime Green**: `#84CC16` - Action, positivity

### UX Design Principles
1. **Mobile-First** - Optimized for Gen Z's primary device
2. **Accessibility** - WCAG 2.1 AA compliant with semantic HTML
3. **Community-Centric** - Highlight crew features and team achievements
4. **Clear CTAs** - Prominent action buttons
5. **Visual Hierarchy** - Beach cleanup events featured prominently
6. **Micro-interactions** - Smooth transitions and feedback
7. **Reduced Friction** - Minimal form fields, quick onboarding
8. **Dark Mode Support** - Respects user preferences

## 🚀 JavaScript Features

### Interactivity
- **Geolocation API** - Auto-locate users for nearby cleanup events
- **Interactive Leaflet Maps** - Full mapping capability for cleanup discovery
- **Real-time Weather API** - OpenWeather integration for live conditions
- **Event Delegation** - Efficient DOM handling for large datasets
- **Smooth Scroll Navigation** - Enhanced UX with anchor links

### Performance
- **Intelligent Caching** - LocalStorage with TTL for offline capability
- **Debouncing & Throttling** - Optimized search and scroll performance
- **Lazy Loading** - Images load on-demand
- **Service Workers** - PWA support with offline fallback
- **Resource Prefetching** - Critical assets preloaded

### Accessibility
- **Semantic HTML5** - Proper heading hierarchy and landmarks
- **ARIA Labels** - Screen reader support for interactive elements
- **Keyboard Navigation** - Full tab support and focus management
- **Focus Indicators** - Visible focus states for keyboard users
- **Reduced Motion** - Respects prefers-reduced-motion

## 📁 Project Structure

```
ShoreSquad/
├── index.html              # HTML5 boilerplate with semantic markup
├── css/
│   └── styles.css         # Responsive design with CSS variables
├── js/
│   └── app.js             # Main application logic
├── sw.js                   # Service Worker for PWA
├── manifest.json          # PWA manifest
├── .liveserverrc          # Live Server configuration
├── .vscode/
│   └── settings.json      # VS Code settings
├── .gitignore             # Git ignore file
├── package.json           # Dependencies and scripts
└── README.md              # Project documentation
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14+)
- npm or yarn
- Live Server extension for VS Code (or npm install -g live-server)

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ShoreSquad.git
   cd ShoreSquad
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```
   This opens the app in your default browser at `http://localhost:8000`

4. **Alternative: Use Live Server extension**
   - Right-click `index.html`
   - Select "Open with Live Server"

## 🌐 Features

### 📍 Interactive Map
- Browse cleanup events near you
- Click events for details
- Join events with one click
- Filter by location and date

### 🌤️ Weather Integration
- Real-time conditions for your area
- 3-day forecast
- Wind, humidity, and temperature tracking
- Optimal cleanup planning

### 👥 Crew Management
- Create and manage your squad
- Track crew member achievements
- View cleanup statistics
- Social impact metrics

### 📊 Impact Tracking
- Total cleanups organized
- Volunteers mobilized
- Trash collected (kg)
- Active crews count

### ⚡ Progressive Web App
- Works offline
- Installable on mobile
- Fast loading with service workers
- Responsive design

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🔒 Privacy & Security

- No tracking or analytics by default
- Local storage only (no server)
- Respects browser permissions
- GDPR-ready architecture

## 🚀 Performance Metrics

- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 2.5s
- **Lighthouse Score**: 90+
- **Accessibility Score**: 95+

## 🎯 Future Enhancements

- [ ] Real API integration with cleanup event database
- [ ] User authentication system
- [ ] Social sharing features
- [ ] Cleanup challenge gamification
- [ ] Photo gallery integration
- [ ] Progress notifications
- [ ] Crew leaderboards
- [ ] Export impact reports

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

### Development Workflow
1. Create a feature branch: `git checkout -b feature/your-feature`
2. Make your changes
3. Commit: `git commit -m 'Add feature: description'`
4. Push: `git push origin feature/your-feature`
5. Open a pull request

## 📝 License

MIT License - Feel free to use ShoreSquad for commercial and private projects.

## 👨‍💻 Author

Created by the ShoreSquad Team - Mobilizing Gen Z for Ocean Health

## 🌍 Getting Started

1. **Explore Events** - Check the map to find nearby cleanup events
2. **Check Weather** - Make sure conditions are favorable
3. **Join Your Crew** - Create or join a squad of like-minded eco-warriors
4. **Make an Impact** - Join a cleanup and see the difference you make!

## 📞 Support

For issues, questions, or feedback:
- Open an issue on GitHub
- Email: support@shoresquad.app

---

**Rally your crew. Clean the coast. 🌊🏄**
