# 📊 Analytics Dashboard

A modern, responsive analytics dashboard built with React, TypeScript, Redux Toolkit, and Tailwind CSS. Features real-time data visualization with interactive charts, metric cards, and a clean, professional interface.

![Dashboard Preview](https://via.placeholder.com/800x400/3b82f6/ffffff?text=Analytics+Dashboard)

## ✨ Features

- **📈 Interactive Charts**: Line, Bar, and Pie charts using Recharts
- **📊 Metric Cards**: Key performance indicators with trend indicators
- **🎨 Modern UI**: Clean, responsive design with Tailwind CSS
- **⚡ Real-time Data**: Live data updates from mock API
- **🔧 TypeScript**: Full type safety throughout the application
- **📱 Responsive**: Mobile-first design that works on all devices
- **🎯 Redux State Management**: Centralized state with Redux Toolkit

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **HTTP Client**: Axios
- **Mock API**: JSON Server
- **Build Tool**: Vite

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd analytics-dashboard
   ```

2. **Run the automated setup**
   ```bash
   npm run setup
   ```

3. **Start the development servers**
   ```bash
   # Terminal 1: Start the development server
   npm run dev
   
   # Terminal 2: Start the JSON server (mock API)
   npm run json-server
   ```

4. **Open the dashboard**
   - Navigate to `http://localhost:5173`
   - The dashboard will load with sample data

## 📁 Project Structure

```
analytics-dashboard/
├── public/                     # Static assets
├── src/
│   ├── components/
│   │   ├── charts/            # Chart components
│   │   │   ├── BarChart.tsx
│   │   │   ├── LineChart.tsx
│   │   │   ├── PieChart.tsx
│   │   │   └── MetricCard.tsx
│   │   └── layout/            # Layout components
│   │       ├── DashboardLayout.tsx
│   │       ├── Header.tsx
│   │       └── Sidebar.tsx
│   ├── pages/                 # Page components
│   │   └── Dashboard.tsx
│   ├── store/                # Redux store
│   │   ├── index.ts
│   │   └── slices/
│   │       └── analyticsSlice.ts
│   ├── services/             # API services
│   │   ├── api.ts
│   │   └── analyticsService.ts
│   ├── types/               # TypeScript type definitions
│   │   └── analytics.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── db.json                   # Mock data
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── setup.js                 # Automated setup script
```

## 🎯 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run setup` | Automated setup with all fixes applied |
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run json-server` | Start mock API server |
| `npm start` | Alias for `npm run dev` |
| `npm run start:api` | Alias for `npm run json-server` |

## 📊 Data Structure

The dashboard displays data from `db.json` with the following structure:

```typescript
interface AnalyticsData {
  metrics: {
    revenue: number;        // Total revenue
    users: number;          // Total users
    conversionRate: number; // Conversion rate %
    bounceRate: number;     // Bounce rate %
  };
  timeSeries: Array<{
    date: string;
    value: number;
    label: string;
  }>;
  categories: Array<{
    name: string;
    value: number;
    percentage: number;
  }>;
  userGrowth: Array<{
    month: string;
    users: number;
  }>;
}
```

## 🎨 Customization

### Adding New Charts

1. Create a new component in `src/components/charts/`
2. Import and use in `src/pages/Dashboard.tsx`
3. Add data to `db.json` if needed

### Modifying Data

Edit `db.json` to change the displayed data:
- Update `metrics` for metric cards
- Modify `timeSeries` for line charts
- Change `categories` for pie charts
- Update `userGrowth` for bar charts

### Styling

The project uses Tailwind CSS. Customize styles by:
- Modifying `src/index.css`
- Updating `tailwind.config.js`
- Adding custom classes to components

## 🔧 Development

### Manual Setup (if automated setup fails)

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Fix main.ts to main.tsx**
   ```bash
   mv src/main.ts src/main.tsx
   ```

3. **Update index.html**
   Change `src="/src/main.ts"` to `src="/src/main.tsx"`

4. **Fix PostCSS config**
   ```javascript
   export default {
     plugins: {
       '@tailwindcss/postcss': {},
       autoprefixer: {},
     },
   }
   ```

5. **Install PostCSS plugin**
   ```bash
   npm install @tailwindcss/postcss
   ```

6. **Fix TypeScript imports**
   - Change all type imports to `import type { ... }`
   - Add `.js` extensions to relative imports

## 🐛 Troubleshooting

### Common Issues

| Issue | Solution |
|-------|----------|
| White screen | Check browser console for import errors |
| Tailwind not working | Verify PostCSS config and plugin installation |
| Data not loading | Ensure JSON server is running on port 3001 |
| TypeScript errors | Verify all imports use type-only syntax |
| Module not found | Check file extensions and import paths |

### Debug Steps

1. **Check console errors** in browser developer tools
2. **Verify servers are running** on correct ports
3. **Clear browser cache** (Ctrl+F5 or Cmd+Shift+R)
4. **Check file extensions** (.tsx for JSX files)
5. **Verify import paths** and type-only imports

## 📦 Production Build

```bash
# Build the project
npm run build

# Preview production build
npm run preview
```

The built files will be in the `dist/` directory.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Recharts](https://recharts.org/) - Chart library
- [Redux Toolkit](https://redux-toolkit.js.org/) - State management
- [Vite](https://vitejs.dev/) - Build tool

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Troubleshooting](#-troubleshooting) section
2. Review the [SETUP.md](SETUP.md) file for detailed setup instructions
3. Open an issue on GitHub

---

**Happy coding! 🚀**
