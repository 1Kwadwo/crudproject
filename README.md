# Book Management System

A modern, responsive web application for managing books, authors, categories, and sales with a beautiful dashboard interface.

## Features

### 📊 Dashboard

- **Real-time Metrics**: Total books, low stock alerts, today's sales, and overdue returns
- **Low Stock Alerts**: Automatic detection and display of books with low inventory
- **Overdue Returns**: Track and manage overdue book returns
- **Interactive Cards**: Hover effects and smooth animations

### 📚 Books Management

- **CRUD Operations**: Create, Read, Update, and Delete books
- **Search Functionality**: Search books by title, author, or category
- **Stock Management**: Track inventory levels with automatic alerts
- **Price Tracking**: Manage book pricing and sales data

### 👥 Authors Management

- **Author Profiles**: Store author information including bio and contact details
- **Book Count**: Automatic tracking of books per author
- **Search & Filter**: Find authors quickly with search functionality

### 🏷️ Categories Management

- **Category Organization**: Organize books by categories
- **Description Support**: Add detailed descriptions for each category
- **Book Count**: Track number of books in each category

### 💰 Sales Management

- **Sale Recording**: Record book sales with quantity and date
- **Automatic Stock Updates**: Stock levels update automatically when sales are recorded
- **Sales History**: View and manage sales records

### 📈 Reports

- **Analytics Dashboard**: Placeholder for charts and analytics
- **Sales Reports**: Track sales performance
- **Inventory Reports**: Monitor stock levels

## Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with gradients, animations, and responsive design
- **JavaScript (ES6+)**: Full CRUD functionality and interactive features
- **Font Awesome**: Beautiful icons throughout the interface
- **LocalStorage**: Data persistence without backend requirements

## Design Features

### 🎨 Modern UI/UX

- **Gradient Backgrounds**: Beautiful purple gradient navigation
- **Card-based Layout**: Clean, organized information display
- **Smooth Transitions**: Hover effects and page transitions
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile

### 🎯 Interactive Elements

- **Hover Effects**: Cards lift and glow on hover
- **Modal Dialogs**: Clean forms for data entry
- **Search Bars**: Real-time filtering of data
- **Action Buttons**: Edit and delete functionality with confirmations

### 📱 Responsive Design

- **Mobile-First**: Optimized for all screen sizes
- **Flexible Grid**: CSS Grid and Flexbox for perfect layouts
- **Touch-Friendly**: Large buttons and touch targets for mobile

## Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- No additional software required

### Installation

1. Clone or download the repository
2. Open `index.html` in your web browser
3. Start managing your books!

### Usage

1. **Dashboard**: View overview metrics and alerts
2. **Books**: Add, edit, delete, and search books
3. **Authors**: Manage author information
4. **Categories**: Organize books by categories
5. **Sales**: Record and track sales
6. **Reports**: View analytics (placeholder for future charts)

## Data Persistence

The application uses **localStorage** to persist data locally in your browser. This means:

- ✅ No backend required
- ✅ Data persists between sessions
- ✅ Works offline
- ✅ No data sent to external servers

## Sample Data

The application comes pre-loaded with sample data:

- **6 Books**: Classic literature with realistic pricing
- **6 Authors**: Famous authors with contact information
- **5 Categories**: Common book categories
- **2 Sample Sales**: Recent sales data

## Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

## Deployment

### GitHub Pages

1. Push your code to a GitHub repository
2. Go to Settings > Pages
3. Select source branch (usually `main`)
4. Your site will be available at `https://username.github.io/repository-name`

### Netlify

1. Drag and drop the project folder to Netlify
2. Your site will be deployed instantly
3. Get a custom domain or use the provided Netlify URL

### Vercel

1. Connect your GitHub repository to Vercel
2. Deploy automatically on every push
3. Get instant previews and production deployments

## Customization

### Colors

Modify the CSS variables in `styles.css`:

```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --success-color: #2ecc71;
  --danger-color: #e74c3c;
  --warning-color: #f39c12;
}
```

### Adding New Features

1. **Charts**: Integrate Chart.js or D3.js for analytics
2. **Export**: Add CSV/PDF export functionality
3. **Backend**: Connect to a real database
4. **Authentication**: Add user login system

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you have any questions or need help:

- Create an issue on GitHub
- Check the documentation
- Review the code comments

## Future Enhancements

- [ ] Chart.js integration for analytics
- [ ] Export functionality (CSV, PDF)
- [ ] Advanced search filters
- [ ] Bulk operations
- [ ] User authentication
- [ ] Multi-language support
- [ ] Dark mode theme
- [ ] Print-friendly layouts

---

**Built with ❤️ using HTML, CSS, and JavaScript**
