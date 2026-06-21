# Implementation Plan - TopperAI Foundation Setup

This plan outlines the steps to build the initial foundation for TopperAI, a production-grade AI education platform. It covers architecture, dependency management, and core configurations.

## Proposed Changes

### 1. Dependency Management
Install core libraries required for the project.
- **Styling**: `nativewind`, `tailwindcss`
- **State Management**: `zustand`, `@tanstack/react-query`
- **Storage**: `@react-native-async-storage/async-storage`
- **Icons**: `lucide-react-native`
- **Utilities**: `clsx`, `tailwind-merge` (for dynamic class names)

### 2. Configuration Files

#### [tsconfig.json](file:///C:/neXIs/TopperAI/tsconfig.json)
- Add path alias `"@/*": ["./src/*"]` to simplify imports.

#### [babel.config.js](file:///C:/neXIs/TopperAI/babel.config.js)
- Configure `nativewind/babel` and `react-native-reanimated/plugin`.

#### [metro.config.js](file:///C:/neXIs/TopperAI/metro.config.js)
- Update to support NativeWind.

#### [tailwind.config.js](file:///C:/neXIs/TopperAI/tailwind.config.js)
- Define content paths and theme extensions.

#### [app.json](file:///C:/neXIs/TopperAI/app.json)
- Ensure basic configuration for Expo Router and splash screen.

---

### 3. Folder Architecture
Create the following directory structure under `src/`:
- `components/ui`, `components/common`, `components/layouts`
- `features/`, `services/`, `store/`, `hooks/`, `constants/`, `utils/`, `types/`, `assets/`, `providers/`, `lib/`

---

### 4. Core Providers & Theme

#### [NEW] [AppProvider.tsx](file:///C:/neXIs/TopperAI/src/providers/AppProvider.tsx)
- Unified provider for React Query and any future global providers.

#### [NEW] [theme.ts](file:///C:/neXIs/TopperAI/src/constants/theme.ts)
- Define brand colors, spacing, and typography constants.

#### [NEW] [global.css](file:///C:/neXIs/TopperAI/src/styles/global.css)
- Entry point for NativeWind styles.

---

### 5. Expo Router Layout

#### [src/app/_layout.tsx](file:///C:/neXIs/TopperAI/src/app/_layout.tsx)
- Wrap the main Slot/Stack with `AppProvider`.

## Verification Plan

### Automated Checks
- Run `npx tsc` to verify TypeScript path aliases and types.
- Check `package.json` for correct dependency versions.

### Manual Verification
- Verify folder structure using `list_files`.
- Run `expo start` (if possible in this environment) to ensure no configuration errors.
- Inspect `src/app/_layout.tsx` to confirm provider injection.
