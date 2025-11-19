# 🌍 AIESEC - NGO Website for Social Impact

Modern, minimalist NGO website for AIESEC, the world's largest youth-led organization developing leadership through international exchanges and volunteer opportunities.

## ✨ Features

### For Visitors
- 🎯 **Explore Causes**: Browse various social causes organized by category (Education, Environment, Health, Community)
- 📅 **Upcoming Events**: Discover and register for leadership summits, workshops, hackathons, and volunteering opportunities
- 🔍 **Filter by Category**: Easily filter causes by area of interest
- 📊 **Track Progress**: See real-time volunteer participation and progress for each cause
- 📱 **Responsive Design**: Seamless experience across all devices
- 🌟 **Beautiful Animations**: Smooth scroll effects, fade-ins, and interactive elements

### For Volunteers
- 👤 **User Registration**: Complete registration system with interests and preferences
- 🤝 **Join Causes**: Register for social causes you're passionate about
- 🎫 **Event Registration**: Sign up for events with real-time availability tracking
- 📧 **Contact Form**: Direct communication with AIESEC team
- 💌 **Newsletter Subscription**: Stay updated with latest opportunities
- 🔐 **Secure Authentication**: Login system for personalized experience

## 🎨 Design

- **Style**: Minimalist, modern, elegant
- **Color Scheme**:
  - Gold (#D4AF37) - Premium accent
  - Dark Blue (#0A1F44) - Primary
  - Charcoal (#1A1A1A) - Text
  - Clean whites and grays for contrast
- **Typography**: Inter for body, Playfair Display for headings
- **Animations**: Smooth transitions, scroll effects, parallax hero, counter animations
- **Responsivo**: Fully responsive design optimized for mobile, tablet, and desktop

## 🚀 Technologies

- **HTML5**: Semantic structure with accessibility in mind
- **CSS3**: Modern design with CSS Grid, Flexbox, custom properties
- **JavaScript (Vanilla)**: Interactive functionality without frameworks
- **localStorage**: Client-side data persistence
- **Google Fonts**: Inter and Playfair Display

## 📦 Project Structure

```
IA13/
├── index.html              # Main landing page
├── login.html             # Login and registration
├── styles.css            # Complete CSS styling
├── app.js                # Main application logic
├── auth.js               # Authentication system
├── database.js           # Data management (localStorage)
└── README.md             # Documentation
```

## 🎯 Usage

### For Users (Explore & Join)

1. Open `index.html` in your browser
2. Scroll through the homepage to see:
   - Hero section with animated stats
   - Social causes you can join
   - Upcoming events
   - About AIESEC
3. Filter causes by category (Education, Environment, Health, Community)
4. Click "Join Cause" to participate (requires registration)
5. Register for events to receive updates

### For New Volunteers (Registration)

1. Click "Registrarse" in the navigation or hero section
2. Fill out the registration form with:
   - Personal information (name, email, phone)
   - Country
   - Areas of interest
   - Password
3. Accept terms and conditions
4. Submit to create your account
5. You'll be automatically logged in and can join causes

## 💾 Database

The project uses **localStorage** to store data:
- **volunteers**: Registered volunteers/users
- **causes**: Social causes with progress tracking
- **events**: Upcoming events with registration
- **registrations**: User registrations for causes/events
- **contacts**: Contact form submissions
- **currentUser**: Current session

### Sample Data

The system includes 8 sample causes:
- Education for All
- Amazon Reforestation
- Community Health
- Youth Leadership Development
- Clean Water Access
- Gender Equality
- Digital Literacy
- Child Nutrition

And 6 sample events:
- Youth Leadership Summit 2025
- Social Entrepreneurship Workshop
- Global Volunteering Marathon
- UN SDGs & Youth Webinar
- Social Good Hackathon
- Cultural Exchange Fair

## 🔐 Security

**Note**: This is a demonstration project. In production:
- Passwords should be hashed (bcrypt, argon2)
- Use a real database (MongoDB, PostgreSQL, MySQL)
- Implement server-side validation
- Add CSRF and XSS protection
- Use HTTPS
- Implement rate limiting
- Add email verification

## 📱 Responsive Design

The site is fully responsive and adapts to:
- 📱 Mobile (< 480px)
- 📱 Tablet (481px - 768px)
- 💻 Desktop (769px - 1024px)
- 🖥️ Large Desktop (> 1024px)

## 🌟 Special Features

1. **Animated Hero Stats**: Counter animation when scrolling into view
2. **Parallax Effects**: Smooth parallax scrolling on hero section
3. **Intersection Observer**: Elements animate into view on scroll
4. **Progress Bars**: Visual progress tracking for causes and events
5. **Filter System**: Dynamic cause filtering by category
6. **Mobile Navigation**: Hamburger menu for mobile devices
7. **Form Validation**: Real-time validation with helpful error messages
8. **Success Notifications**: Animated toast notifications
9. **Smooth Scrolling**: Navigation between sections
10. **Active Nav Highlighting**: Current section highlighted in navigation

## 🎓 SEO Optimization

- Comprehensive meta tags (description, keywords, author)
- Open Graph tags for social sharing
- Semantic HTML5 structure
- Alt text for all images
- Proper heading hierarchy (H1, H2, H3)
- Optimized page titles
- Mobile-friendly viewport settings
- Fast loading with minimal dependencies

## 🔧 Customization

### Change Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --primary-gold: #D4AF37;
    --dark-blue: #0A1F44;
    --charcoal: #1A1A1A;
    /* ... more colors */
}
```

### Add More Causes

Edit `database.js` in the `initSampleCauses()` function.

### Add More Events

Edit `database.js` in the `initSampleEvents()` function.

## 📄 License

This project is open source and available for educational and commercial use.

## 👨‍💻 Development

For local development:

1. Clone the repository
2. Open `index.html` in your browser
3. No server required - works directly in the browser
4. Use browser DevTools for debugging
5. Clear localStorage to reset database

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the project
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 🌐 AIESEC Mission

AIESEC is a global platform for young people to develop their leadership potential through international internships and volunteer experiences. We activate leadership in youth to create positive impact in society.

### Our Values
- **Activating Leadership**: We strive to be leaders
- **Demonstrating Integrity**: We are honest and trustworthy
- **Living Diversity**: We embrace differences
- **Enjoying Participation**: We find joy in what we do
- **Acting Sustainably**: We think long-term

## 📞 Contact

For questions or support:
- Email: info@aiesec.org
- Phone: +1 (555) 123-4567
- Social Media: Facebook, Instagram, Twitter, LinkedIn

---

**Developed with passion for social impact** 🌍✨

*Peace and fulfillment of humankind's potential*
