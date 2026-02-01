# Getting Started with CineDB

## Quick Start Guide

### Prerequisites
- Node.js 16 or higher
- npm or yarn package manager

### Installation Steps

1. **Navigate to the project directory**:
   ```bash
   cd "c:\Users\akash\OneDrive\Desktop\my project\AI_Div\ai-movie"
   ```

2. **Install all dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open in your browser**:
   - The app will automatically open at `http://localhost:5173`
   - If not, manually navigate to that URL

## 🎯 What's Included

### Pages
- **Home Page** (`/`) - Browse trending movies with infinite scroll
- **Movie Details** (`/movie/:id`) - View detailed info, cast, crew, trailers, and recommendations
- **Search** (`/search`) - Search and filter movies by various criteria

### Components
- **Header** - Navigation and search bar
- **MovieCard & MovieGrid** - Display movies in responsive grid
- **FilterSidebar** - Filter movies by genre, rating, year
- **Hero** - Stunning hero sections
- **Footer** - Footer with links and info

### Features
✅ Fetch all movie data from TMDB API
✅ Premium color scheme (Purple & Pink gradient)
✅ Responsive design (Mobile, Tablet, Desktop)
✅ Search functionality
✅ Movie filters by genre
✅ Detailed movie information
✅ Cast & crew information
✅ Video trailers
✅ Similar movie recommendations
✅ Infinite scroll/pagination
✅ Dark theme with premium styling

## 🔧 API Configuration

Your TMDB API Key is: `41ee980e4b5f05f6693fda00eb7c4fd4`

It's already configured in `src/services/tmdbAPI.ts`

## 📊 Project Structure

```
ai-movie/
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/          # Page components
│   ├── services/       # API services
│   ├── App.tsx         # Main app
│   ├── main.tsx        # Entry point
│   └── index.css       # Global styles
├── public/             # Static assets
├── index.html          # HTML template
├── package.json        # Dependencies
├── vite.config.ts      # Vite config
├── tsconfig.json       # TypeScript config
├── tailwind.config.js  # Tailwind config
└── README.md           # Documentation
```

## 🚀 Available Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Color Scheme

The app uses a premium dark theme with:
- **Primary Purple**: #9333ea
- **Accent Pink**: #ec4899
- **Dark Background**: #0f172a
- **Dark Cards**: #1e293b
- **Hover States**: #334155

## 💡 Tips

1. The home page displays trending movies - you can load more with the button
2. Click any movie card to see detailed information
3. Use the search bar to find specific movies
4. Movies are loaded with lazy image loading for better performance
5. All data is fetched from the official TMDB API in real-time

## 🐛 Troubleshooting

### Port 5173 already in use?
Edit `vite.config.ts` and change the port number in the server config.

### Movies not loading?
- Check your internet connection
- Verify the TMDB API key is valid
- Check the browser console for error messages

### Styling looks wrong?
- Clear your browser cache
- Make sure Tailwind CSS compiled properly
- Check if `index.css` is imported in `main.tsx`

## 📚 Learn More

- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TMDB API Documentation](https://www.themoviedb.org/settings/api)

## 🎉 You're All Set!

Your movie database app is ready to use. Start by running `npm install` and `npm run dev`.

Enjoy exploring movies! 🍿🎬
