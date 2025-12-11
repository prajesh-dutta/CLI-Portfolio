# 🖥️ Linux Terminal Portfolio

A fully interactive, responsive Linux terminal-style portfolio built with React, TypeScript, and Vite. Features authentic terminal experience with working Linux commands, complete color customization, and seamless cross-device compatibility.

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/prajesh-dutta/CLI-Portfolio
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🛠️ Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Fast build tool & dev server
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Animation library (available)

## 📁 Project Structure

```
portfolio/
├── public/
│   └── favicon.svg          # Browser tab icon (customize this!)
├── src/
│   ├── components/
│   │   └── Terminal.tsx     # Main terminal component
│   ├── data/
│   │   └── portfolio.ts     # Your personal data
│   ├── utils/
│   │   └── commands.ts      # Command definitions
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.ts
└── tailwind.config.js
```

## 🎨 Customization Guide

### 1. Update Personal Information

Edit `src/data/portfolio.ts`:

```typescript
export const portfolioData = {
    name: "Your Name",
    username: "yourusername",
    title: "Your Title",
    about: {
        bio: "Your bio...",
        education: "Your education...",
        location: "Your location",
    },
    skills: {
        languages: ["JavaScript", "Python", ...],
        // ... more skills
    },
    // ... rest of your data
};
```

### 2. Modify File System

Edit the `fileSystem` object in `src/utils/commands.ts`:

```typescript
export const fileSystem: Record<string, FileNode> = {
    home: {
        type: 'directory',
        name: 'home',
        children: {
            yourusername: {
                type: 'directory',
                name: 'yourusername',
                children: {
                    Documents: {
                        // Add your files here
                    },
                }
            }
        }
    }
};
```

### 3. Add New Commands

In `src/utils/commands.ts`, add to the `commands` object:

```typescript
export const commands = {
    // ... existing commands
    
    yourcommand: (args: string[]): CommandOutput => ({
        command: 'yourcommand',
        output: [
            'Your command output here',
            'Line 2',
            'Line 3',
        ],
    }),
};
```

### 4. Change Browser Tab Icon (Favicon)

Replace the file at `public/vite.svg` with your own SVG icon:

```bash
# Option 1: Replace vite.svg
cp your-icon.svg public/vite.svg

# Option 2: Use a different name and update index.html
# 1. Add your icon to public/ folder
# 2. Edit index.html:
```

```html
<!-- In index.html, change this line: -->
<link rel="icon" type="image/svg+xml" href="/vite.svg" />
<!-- To: -->
<link rel="icon" type="image/svg+xml" href="/your-icon.svg" />

<!-- For PNG/ICO icons: -->
<link rel="icon" type="image/png" href="/your-icon.png" />
```

**Recommended icon sizes:**
- SVG: Any size (scalable)
- PNG: 32x32, 64x64, or 512x512
- ICO: 16x16, 32x32, 48x48

### 5. Customize Colors

**Default Theme Colors** (edit in `src/components/Terminal.tsx`):

```typescript
const themeColors = {
    green: '#00ff41',
    amber: '#ffb000',
    blue: '#00d9ff',
    red: '#ff0040',
    purple: '#b026ff',
};
```

**CSS Variables** (edit in `src/index.css`):

```css
:root {
    --term-bg: #000000;      /* Background color */
    --term-fg: #00ff41;      /* Foreground/text color */
    --term-cursor: #00ff41;  /* Cursor color */
}
```

### 6. Change Initial Font Size

In `src/components/Terminal.tsx`:

```typescript
const [fontSize, setFontSize] = useState(14); // Change default size
```

### 7. Modify Scanline Effects

In `src/index.css`:

```css
.scanlines::before {
    /* Adjust scanline intensity */
    background: repeating-linear-gradient(0deg,
        rgba(0, 255, 65, 0.03),  /* Change opacity */
        rgba(0, 255, 65, 0.03) 1px,
        transparent 1px,
        transparent 2px);
}
```

## 🔧 Configuration Files

### Vite Configuration (`vite.config.ts`)

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/', // Change for subdirectory deployment
})
```

### Tailwind Configuration (`tailwind.config.js`)

```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Add custom Tailwind classes here
    },
  },
  plugins: [],
}
```

## 📦 Build & Deploy

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

### Deploy to Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  },
  "homepage": "https://yourusername.github.io/your-repo-name"
}
```

3. Deploy:
```bash
npm run deploy
```

### Deploy to Any Static Host

Simply upload the contents of the `dist/` folder after building.

## 🐛 Troubleshooting

### Dev Server Issues

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Try different port
npm run dev -- --port 3000
```

### Build Issues

```bash
# Check TypeScript errors
npx tsc --noEmit

# Clear Vite cache
rm -rf node_modules/.vite
```

### Icon Not Showing

1. Clear browser cache (Ctrl+Shift+R)
2. Check `public/` folder for icon file
3. Verify `index.html` link tag
4. Try different icon format (SVG → PNG)

## 📝 Development Tips

### Hot Module Replacement (HMR)

Vite provides instant HMR. Changes to:
- `.tsx/.ts` files - Instant React refresh
- `.css` files - Instant style updates
- `portfolio.ts` - Requires page reload

### TypeScript

- Strict mode enabled
- Check types: `npm run build`
- VSCode will show inline errors

### ESLint

```bash
# Run linter
npm run lint

# Auto-fix issues
npm run lint -- --fix
```

## 🌟 Features Overview

### Terminal Features
- ✅ Working Linux commands (ls, cd, cat, pwd, etc.)
- ✅ Real-time date/time
- ✅ Network information (ifconfig)
- ✅ File system navigation
- ✅ Command history (↑/↓)
- ✅ Tab autocomplete
- ✅ Ctrl+L to clear
- ✅ Ctrl+MouseWheel to zoom

### Customization
- ✅ 5 pre-configured themes
- ✅ Custom foreground/background colors
- ✅ Hex and named colors support
- ✅ Real-time color changes

### Responsive Design
- ✅ Mobile-optimized
- ✅ Tablet-friendly
- ✅ Desktop full-featured
- ✅ Touch-optimized input

## 📄 License

MIT License - Feel free to use this project for your portfolio!

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📧 Support

For issues or questions:
- Open an issue on GitHub
- Check existing issues for solutions

---

**Built with ❤️ using React + TypeScript + Vite**
