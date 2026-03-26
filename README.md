# Family Bakery Website

A beautiful, responsive bakery website built with HTML, CSS, and JavaScript. Features a modern design with smooth scrolling, theme customization, and interactive elements.

![Bakery](image/bakery-light-1.png)

## 🌟 Features

- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Smooth Scrolling**: Navigate seamlessly between sections
- **Theme Customization**: Choose from 5 different color themes
- **Loading Animation**: Elegant spinner animation on page load
- **Scroll-to-Top Button**: Quick navigation back to the top
- **Dynamic Navigation Bar**: Changes color when scrolling
- **Interactive Gallery**: Showcases bakery products
- **Contact Information**: Integrated map and contact details

## 📁 Project Structure

```
/workspace
├── Bakery.html          # Main HTML file
├── style.css            # Main stylesheet (refactored)
├── main.js              # JavaScript functionality (refactored)
├── css/
│   └── bootstrap.min.css
├── js/
│   ├── bootstrap.min.js
│   ├── jquery-3.6.0.min.js
│   └── popper.min.js
└── image/               # All image assets
```

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No build process required - runs directly in the browser

### Installation

1. Clone or download this repository
2. Open `Bakery.html` in your web browser
3. Enjoy!

### Usage

```bash
# Simply open the HTML file
open Bakery.html

# Or use a local server for better performance
python -m http.server 8000
# Then visit http://localhost:8000/Bakery.html
```

## 🎨 Customization

### Color Themes

Click the gear icon (⚙️) on the left side of the page to open the theme panel. Choose from 5 preset colors:
- Light Green
- Tomato Red
- Cyan (#09c)
- Orange
- Dark Blue

### Modifying Styles

Edit `style.css` to customize:
- Colors and fonts
- Layout and spacing
- Responsive breakpoints
- Animations

### Modifying Functionality

Edit `main.js` to customize:
- Scroll behavior
- Animation durations
- Navigation settings
- Theme options

## 🛠 Technical Details

### Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with animations
- **JavaScript (ES6)**: Interactive functionality
- **jQuery 3.6.0**: DOM manipulation
- **Bootstrap 5**: Responsive grid system
- **Font Awesome**: Icon library
- **Google Fonts**: Alegreya & Alegreya Sans

### Code Improvements

The codebase has been refactored with:
- **Modular JavaScript**: Organized into reusable functions
- **Configuration Constants**: Easy to adjust settings
- **CSS Organization**: Grouped by sections with clear comments
- **Responsive Design**: Mobile-first approach
- **Performance**: Optimized animations and transitions
- **Code Quality**: Fixed syntax errors and improved readability

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Opera (latest)

## 📄 Sections

1. **Home**: Hero section with welcome message
2. **About**: Company information and values
3. **Our Offer**: Location and services
4. **Gallery**: Product showcase (Bagels, Breads, Cookies)
5. **Contact**: Contact information and map
6. **Footer**: Additional information and links

## 🔧 Development

### File Descriptions

- `Bakery.html`: Main HTML structure
- `style.css`: Custom styles (refactored with organized sections)
- `main.js`: JavaScript functionality (refactored with modular functions)
- `css/bootstrap.min.css`: Bootstrap framework
- `js/bootstrap.min.js`: Bootstrap JavaScript
- `js/jquery-3.6.0.min.js`: jQuery library
- `js/popper.min.js`: Popper.js for Bootstrap

### Code Quality

Recent improvements:
- ✅ Fixed typo in color property (`backgr oundColor` → `background-color`)
- ✅ Fixed invalid octal number (`04` → `4`)
- ✅ Added strict mode (`'use strict'`)
- ✅ Implemented IIFE pattern to avoid global scope pollution
- ✅ Added JSDoc comments for better documentation
- ✅ Improved event handling with `.on()` instead of deprecated methods
- ✅ Added proper error checking
- ✅ Enhanced CSS organization with clear section comments

## 📝 License

This project is open source and available for personal and commercial use.

## 👏 Credits

- Images from Unsplash and Pexels
- Font Awesome for icons
- Google Fonts for typography
- Bootstrap framework

## 📞 Support

For questions or issues, please open an issue in the repository.

---

**Built with ❤️ for bakery lovers everywhere**
