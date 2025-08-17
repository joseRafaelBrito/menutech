# 🍕 Restaurant Manager (MenuTech)

A modern, full-stack restaurant management application built with React, TypeScript, Node.js, and Express. Features include menu management, shopping cart functionality, user authentication, and a responsive design.

## ✨ Features

- **🍽️ Menu Management**: Browse and search through restaurant menu items
- **🛒 Shopping Cart**: Add items to cart with quantity management
- **👤 User Authentication**: Secure user login and registration
- **📱 Responsive Design**: Modern UI that works on all devices
- **🔍 Search & Filter**: Find menu items by category, price, and popularity
- **⭐ Reviews & Ratings**: Customer reviews and ratings for each dish
- **🚨 Allergy Information**: Important dietary and allergy information
- **📊 Dashboard**: Analytics and overview of restaurant operations

## 🚀 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Radix UI** for accessible components
- **React Query** for data fetching
- **Wouter** for routing

### Backend
- **Node.js** with Express
- **TypeScript** for type safety
- **In-memory storage** with seeded data
- **RESTful API** design

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/joseRafaelBrito/menutech.git
   cd menutech
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5000`

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build both client and server
- `npm run build:client` - Build only the client (for deployment)
- `npm run start` - Start production server
- `npm run check` - TypeScript type checking
- `npm run deploy` - Deploy to GitHub Pages

## 🌐 Deployment

### GitHub Pages Deployment

This project is configured for automatic deployment to GitHub Pages.

1. **Deploy to GitHub Pages**
   ```bash
   npm run deploy
   ```

2. **Access your live site**
   Visit: `https://joseRafaelBrito.github.io/menutech/`

### Manual Deployment

If you prefer manual deployment:

1. **Build the client**
   ```bash
   npm run build:client
   ```

2. **Upload the `dist` folder** to your hosting provider

## 📁 Project Structure

```
menutech/
├── client/                 # React frontend application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom React hooks
│   │   └── App.tsx        # Main application component
│   └── index.html         # HTML entry point
├── server/                 # Express backend server
│   ├── routes.ts          # API route definitions
│   ├── storage.ts         # Data storage and seeding
│   └── index.ts           # Server entry point
├── shared/                 # Shared TypeScript schemas
├── dist/                   # Build output (after npm run build)
└── package.json            # Project dependencies and scripts
```

## 🔧 Configuration

### Vite Configuration
- **Base URL**: Configured for GitHub Pages (`/menutech/`)
- **Build Output**: `dist/` directory
- **Aliases**: `@/` for client source, `@shared/` for shared schemas

### Environment Variables
- `NODE_ENV`: Set to `development` or `production`
- `PORT`: Server port (defaults to 5000)

## 📱 API Endpoints

- `GET /api/dishes` - Get all dishes
- `GET /api/dishes/extended` - Get dishes with extended info
- `GET /api/dishes/:id` - Get specific dish
- `GET /api/categories` - Get all categories
- `GET /api/cart/:userId` - Get user's cart
- `POST /api/cart` - Add item to cart

## 🎨 Customization

### Adding New Menu Items
Edit `server/storage.ts` to add new dishes to the seeded data.

### Styling
Modify `client/src/index.css` for global styles or individual component files for specific styling.

### Features
Add new features by extending the existing components and API endpoints.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Unsplash** for beautiful food images
- **Radix UI** for accessible components
- **Tailwind CSS** for utility-first styling
- **Vite** for fast development experience

## 📞 Support

If you have any questions or need help, please open an issue on GitHub or contact the development team.

---

**Made with ❤️ for better restaurant management**
