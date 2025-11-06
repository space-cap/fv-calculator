# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Language Preference

**IMPORTANT: Always respond in Korean (한글) when working in this repository.**

## Project Overview

This is an FV Calculator application built with React 19, TypeScript, and Vite. It uses Tailwind CSS v4 for styling. The project is currently in its initial setup phase with the standard Vite + React template structure.

## Development Commands

### Running the Application
```bash
npm run dev
```
Starts the Vite development server with Hot Module Replacement (HMR) for rapid development.

### Building for Production
```bash
npm run build
```
This command runs TypeScript compilation (`tsc -b`) followed by Vite build. Both steps must succeed for a successful build.

### Linting
```bash
npm run lint
```
Runs ESLint on all TypeScript/TSX files in the project.

### Preview Production Build
```bash
npm run preview
```
Serves the production build locally for testing before deployment.

## Technology Stack

- **React 19.1.1**: Latest React with StrictMode enabled
- **TypeScript 5.9.3**: Configured with strict mode and bundler module resolution
- **Vite 7**: Build tool with React plugin and Tailwind CSS v4 plugin
- **Tailwind CSS 4.1.16**: Utility-first CSS framework (using Vite plugin, not PostCSS)
- **ESLint 9**: Configured with TypeScript, React hooks, and React refresh plugins

## Architecture & Structure

### TypeScript Configuration
- **tsconfig.json**: Solution-style config with project references
- **tsconfig.app.json**: Application code configuration
  - Target: ES2022
  - Module: ESNext with bundler resolution
  - Strict mode enabled with additional linting rules
  - JSX: react-jsx (React 17+ transform)
- **tsconfig.node.json**: Vite configuration files (vite.config.ts, etc.)

### ESLint Configuration
The project uses the flat config format (`eslint.config.js`) with:
- Recommended JavaScript rules
- TypeScript ESLint recommended rules
- React Hooks recommended-latest rules
- React Refresh Vite-specific rules
- Ignores `dist` directory

### Entry Points
- **index.html**: Root HTML file that imports `/src/main.tsx`
- **src/main.tsx**: React application entry point with StrictMode wrapper
- **src/App.tsx**: Main application component

### Styling
- Tailwind CSS v4 is integrated via the Vite plugin (`@tailwindcss/vite`)
- Global styles in `src/index.css`
- Component styles in `src/App.css`

## Important Notes

### TypeScript Build Process
The build script runs `tsc -b` before Vite build to ensure type checking passes. If you encounter build errors, check TypeScript compilation separately with `tsc -b`.

### Tailwind CSS v4
This project uses Tailwind CSS v4 with the Vite plugin, not the traditional PostCSS approach. Configuration is handled differently than v3 projects.

### Module Resolution
The project uses TypeScript's "bundler" module resolution, which allows importing TypeScript extensions and uses verbatim module syntax. This is optimized for Vite's bundler.
