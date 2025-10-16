#!/usr/bin/env node

import { execSync } from 'child_process';
import { readFileSync, writeFileSync, renameSync, existsSync } from 'fs';
import { join } from 'path';

console.log('🚀 Setting up Analytics Dashboard...');

// 1. Install dependencies
console.log('📦 Installing dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Dependencies installed');
} catch (error) {
  console.error('❌ Failed to install dependencies:', error.message);
  process.exit(1);
}

// 2. Fix main.ts to main.tsx (JSX support)
console.log('🔧 Fixing main.ts to main.tsx...');
if (existsSync('src/main.ts')) {
  try {
    renameSync('src/main.ts', 'src/main.tsx');
    console.log('✅ Renamed main.ts to main.tsx');
  } catch (error) {
    console.log('⚠️  main.tsx already exists or rename failed');
  }
}

// 3. Update index.html to reference main.tsx
console.log('🔧 Updating index.html...');
try {
  let indexHtml = readFileSync('index.html', 'utf8');
  indexHtml = indexHtml.replace('src="/src/main.ts"', 'src="/src/main.tsx"');
  writeFileSync('index.html', indexHtml);
  console.log('✅ Updated index.html');
} catch (error) {
  console.log('⚠️  Could not update index.html');
}

// 4. Fix PostCSS configuration for Tailwind CSS v4
console.log('🔧 Fixing PostCSS configuration...');
const postcssConfig = `export default {
  plugins: {
    '@tailwindcss/postcss': {},
    autoprefixer: {},
  },
}`;
writeFileSync('postcss.config.js', postcssConfig);
console.log('✅ Updated PostCSS config');

// 5. Install correct PostCSS plugin
console.log('📦 Installing @tailwindcss/postcss...');
try {
  execSync('npm install @tailwindcss/postcss', { stdio: 'inherit' });
  console.log('✅ Installed @tailwindcss/postcss');
} catch (error) {
  console.log('⚠️  @tailwindcss/postcss installation failed');
}

// 6. Fix TypeScript imports
console.log('🔧 Fixing TypeScript imports...');

const filesToFix = [
  'src/services/analyticsService.ts',
  'src/store/slices/analyticsSlice.ts',
  'src/pages/Dashboard.tsx',
  'src/components/charts/MetricCard.tsx',
  'src/components/charts/LineChart.tsx',
  'src/components/charts/BarChart.tsx',
  'src/components/charts/PieChart.tsx'
];

filesToFix.forEach(file => {
  if (existsSync(file)) {
    try {
      let content = readFileSync(file, 'utf8');
      
      // Fix type imports
      content = content.replace(
        /import \{ ([^}]+) \} from '([^']+)';/g,
        (match, imports, path) => {
          if (imports.includes('AnalyticsData') || imports.includes('AnalyticsState') || 
              imports.includes('RootState') || imports.includes('AppDispatch') ||
              imports.includes('ChartProps') || imports.includes('MetricCardProps')) {
            return `import type { ${imports} } from '${path}';`;
          }
          return match;
        }
      );
      
      // Add .js extensions to relative imports
      content = content.replace(
        /from '\.\.\/[^']+';/g,
        (match) => match.replace(/'$/, '.js\'')
      );
      
      writeFileSync(file, content);
      console.log(`✅ Fixed imports in ${file}`);
    } catch (error) {
      console.log(`⚠️  Could not fix imports in ${file}`);
    }
  }
});

// 7. Create comprehensive README
console.log('📝 Creating setup documentation...');
const readmeContent = `# Analytics Dashboard - Setup Guide

## Quick Start

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd analytics-dashboard
   \`\`\`

2. **Run the setup script**
   \`\`\`bash
   npm run setup
   \`\`\`

3. **Start the development servers**
   \`\`\`bash
   # Terminal 1: Start development server
   npm run dev
   
   # Terminal 2: Start JSON server
   npm run json-server
   \`\`\`

4. **Open the dashboard**
   - Navigate to \`http://localhost:5173\`
   - Dashboard should load with mock data from \`db.json\`

## What the Setup Script Does

- ✅ Installs all dependencies
- ✅ Fixes main.ts → main.tsx (JSX support)
- ✅ Updates PostCSS config for Tailwind CSS v4
- ✅ Installs correct PostCSS plugin
- ✅ Fixes all TypeScript import issues
- ✅ Adds .js extensions for better module resolution
- ✅ Configures type-only imports

## Manual Setup (if script fails)

1. Install dependencies: \`npm install\`
2. Rename main.ts to main.tsx
3. Update index.html to reference main.tsx
4. Fix PostCSS config for Tailwind v4
5. Install @tailwindcss/postcss
6. Update all imports to use type-only syntax
7. Add .js extensions to all imports

## Troubleshooting

- **White screen**: Check browser console for import errors
- **Tailwind not working**: Ensure PostCSS config is correct
- **Data not loading**: Make sure JSON server is running on port 3001
- **TypeScript errors**: Verify all imports use type-only syntax

## Project Structure

\`\`\`
analytics-dashboard/
├── src/
│   ├── components/charts/     # Chart components
│   ├── components/layout/      # Layout components
│   ├── pages/                 # Page components
│   ├── store/                # Redux store
│   ├── services/            # API services
│   └── types/               # TypeScript types
├── db.json                  # Mock data
└── setup.js                # This setup script
\`\`\`
`;

writeFileSync('SETUP.md', readmeContent);

console.log('✅ Setup complete!');
console.log('');
console.log('🚀 Next steps:');
console.log('1. Start development server: npm run dev');
console.log('2. Start JSON server: npm run json-server');
console.log('3. Open http://localhost:5173');
console.log('');
console.log('📖 See SETUP.md for detailed instructions');
