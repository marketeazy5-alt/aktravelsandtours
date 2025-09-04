# Ak Travels & Tours Website

## Overview

Ak Travels & Tours is a modern, professional travel and tourism website built with vanilla HTML, CSS, and JavaScript. The project features a dual-theme system (Azure Horizon dark mode and light mode) with advanced animations and micro-interactions. The website showcases travel services including luxury tours, adventure expeditions, and family vacations through an engaging, responsive design that emphasizes visual storytelling and user experience.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Single Page Application (SPA)**: Built as a static website using vanilla HTML5, CSS3, and JavaScript
- **Component-Based Design**: Modular CSS and JavaScript classes for theme management, gallery controls, and interactive elements
- **Responsive Design**: Mobile-first approach using Flexbox and CSS Grid for layout management
- **Theme System**: CSS variables-based dual theme implementation with localStorage persistence

### Design Patterns
- **CSS Custom Properties**: Extensive use of CSS variables for theme switching and consistent styling
- **Observer Pattern**: IntersectionObserver API for scroll-triggered animations and lazy loading
- **Class-Based JavaScript**: Organized code structure with dedicated classes like ThemeManager
- **Progressive Enhancement**: Core functionality works without JavaScript, enhanced with interactive features

### Key Features
- **Dual Theme Support**: Azure Horizon dark mode and light mode with smooth transitions
- **Advanced Animations**: CSS keyframes for glowing buttons, 3D card effects, and scroll-triggered animations
- **Dynamic Media Gallery**: Touch-enabled swiping functionality for images and videos
- **Performance Optimization**: Lazy loading for images and asynchronous script loading
- **Accessibility Compliance**: WCAG standards with keyboard navigation and ARIA attributes

### State Management
- **Local Storage**: Theme preferences and user settings persistence
- **Global Variables**: Application state managed through JavaScript variables for testimonials, gallery items, and services
- **Event-Driven Architecture**: DOM event listeners for user interactions and theme changes

## External Dependencies

### Third-Party Libraries
- **Font Awesome 6.0.0**: Icon library for navigation and UI elements
- **Google Fonts (Inter)**: Typography system with multiple font weights (300-700)

### Asset Requirements
- **High-resolution travel images**: For gallery and background visuals
- **Background videos**: Full-screen hero section video content
- **Custom media content**: Travel destination photos and video clips

### Browser APIs
- **IntersectionObserver API**: For scroll-triggered animations and lazy loading
- **localStorage API**: Theme preference persistence
- **Touch Events API**: Mobile swiping functionality for gallery navigation

### SEO and Meta
- **Semantic HTML5**: Structured markup for search engine optimization
- **Meta tags**: Description, keywords, and viewport configuration
- **Responsive images**: Optimized loading for different screen sizes