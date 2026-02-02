# AI Trade - High Fidelity Crypto UI

A pixel-perfect replica of a modern cryptocurrency trading interface, built with React, TypeScript, and Tailwind CSS. This project demonstrates high-quality UI/UX implementation with complex animations and interactive states.

## Features

- **Real-time Market Overview**: Dynamic asset list with live simulation of price changes.
- **Interactive Charts**: Custom SVG animations for market activity (Live Quant Activity).
- **AI Assistant**: A floating, context-aware AI chat interface with "Quick Assist" bubble and full chat mode.
- **Complex Animations**: 
  - Organic liquid morphing buttons.
  - Confetti effects for subscriptions.
  - Smooth backdrop blurs and page transitions.
- **Responsive Design**: Mobile-first approach simulating a native app experience.

## Tech Stack

- **React**: Component-based architecture.
- **TypeScript**: Type safety and better developer experience.
- **Tailwind CSS**: Utility-first styling for rapid UI development.
- **Canvas Confetti**: For celebration effects.
- **Vite**: Local dev server and production build output (`dist`).

## Getting Started

### Local Development

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start dev server:

   ```bash
   npm run dev
   ```

3. Open `http://localhost:3000`.

### Build

```bash
npm run build
```

The production output will be generated in `dist/`.

## Deploy to Vercel

This folder is already structured for Vercel deployment:

- **Root Directory**: set to `ai-nlp-trading`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Environment Variables**:
  - `GEMINI_API_KEY` (used by `vite.config.ts` via `loadEnv`)

## Project Structure

- `/components`: Reusable UI components (Header, AssetRow, FloatingAssistant, etc.).
- `/types.ts`: TypeScript interfaces for data models.
- `/constants.ts`: Mock data and configuration.
- `App.tsx`: Main application controller and routing logic.
- `index.html`: Entry point and global styles/animations.

## License

MIT
