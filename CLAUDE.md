# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

WhiteboardProject - Aplikasi whiteboard interaktif berbasis React untuk belajar Claude Code dan Serena tools.

## Build & Development Commands

- `npm install`: Install dependencies
- `npm run dev`: Start development server (Vite)
- `npm run build`: Build for production
- `npm run preview`: Preview production build locally

## Architecture

Project ini menggunakan arsitektur modular dengan pembagian tanggung jawab yang jelas:

```
src/
├── components/
│   ├── Canvas/
│   │   └── Whiteboard.tsx          # Main canvas dengan Konva Stage/Layer
│   ├── Toolbar/
│   │   ├── Toolbar.tsx             # Container toolbar
│   │   ├── ToolButton.tsx          # Reusable button component
│   │   ├── ColorPicker.tsx         # Color selection component
│   │   └── StrokeWidthSlider.tsx   # Stroke width control
│   ├── Elements/
│   │   ├── LineElement.tsx         # Render line/pen strokes
│   │   ├── RectElement.tsx         # Render rectangles
│   │   ├── CircleElement.tsx       # Render circles
│   │   ├── TextElement.tsx         # Render text elements
│   │   └── ImageElement.tsx        # Render images
│   ├── Tools/
│   │   └── ImageTool.tsx           # Image upload logic
│   └── Controls/
│       └── ClearButton.tsx         # Clear canvas button
├── hooks/
│   ├── useWhiteboardState.ts       # Central state (useReducer)
│   ├── useDrawing.ts               # Drawing interaction logic
│   └── useStorage.ts               # localStorage persistence
├── types/
│   └── whiteboard.ts               # TypeScript interfaces
├── utils/
│   ├── storage.ts                  # Storage utilities
│   └── canvas.ts                   # Canvas helper functions
├── App.tsx                         # Root component
└── main.tsx                        # Entry point
```

### Component Categories:
- **Canvas**: Container utama untuk Konva Stage dan Layer.
- **Toolbar**: Komponen UI untuk pemilihan tool, warna, dan ukuran stroke.
- **Elements**: Komponen individu untuk merender objek (Line, Rect, Circle, Text, Image).
- **Tools**: Logika interaksi untuk setiap tool (image upload).
- **Controls**: Komponen kontrol seperti ClearButton.
- **hooks**: Custom hooks untuk state management, drawing logic, dan storage.
- **types**: Definisi TypeScript untuk elemen dan state aplikasi.

## Tech Stack

- **Framework**: React 18 + Vite
- **Canvas Library**: Konva.js (via `react-konva`)
- **Language**: TypeScript
- **State**: `useReducer` untuk state whiteboard yang kompleks
- **Storage**: localStorage untuk persistensi data

## UI/UX Design Guidelines (iOS Style)

Ikuti prinsip desain iOS untuk konsistensi visual:

### Visual Design
- **Glassmorphism**: Gunakan backdrop-filter blur untuk efek frosted glass
- **Border Radius**: Gunakan border-radius besar (12-20px) untuk elemen UI
- **Shadows**: Subtle shadows dengan opacity rendah
- **Colors**: Warna-warna soft dengan gradients halus
- **Spacing**: Padding dan margin konsisten (8px grid system)

### Animations & Transitions
- **Smooth Transitions**: Gunakan CSS transitions (0.2s-0.3s ease)
- **Spring Animations**: Untuk interaksi sentuh/klik
- **Haptic Feedback**: Visual feedback saat hover/active

### Components Style
- **Buttons**: Rounded, dengan hover states yang halus
- **Toolbar**: Floating toolbar dengan blur background
- **Icons**: SF Symbols style (simple, outlined)
- **Color Picker**: Grid-based dengan visual feedback

### Drag & Drop
- **Visual Cues**: Border dashed saat drag over
- **Drop Zone**: Highlight area yang valid untuk drop
- **Smooth Animation**: Element mengikuti cursor dengan smooth


## Coding Conventions
- Gunakan TypeScript untuk semua file.
- Ikuti prinsip SOLID dan best practices React.
- Gunakan functional components dan hooks.
- Komentar harus jelas dan menjelaskan "mengapa" bukan "apa".
- Ikuti konvensi penamaan camelCase untuk variabel dan fungsi, PascalCase untuk komponen.
- Struktur folder harus mencerminkan modularitas dan tanggung jawab komponen.
- use context7 mcp untuk menggunakan library/framework latest.

## Git Commit Message
- git commit 10 file dengan pesan sesuai 10 file tersebut sampai selesai semua file.
- Gunakan format konvensi commit: `<type>(<scope>): <subject>`
  - type: feat, fix, docs, style, refactor, test, chore
  - scope: bagian aplikasi yang terpengaruh (misal: Canvas, Toolbar)
  - subject: deskripsi singkat perubahan

## Keyboard Shortcuts

Supports comprehensive keyboard shortcuts for productivity:

| Category | Shortcut | Action |
|----------|----------|--------|
| **Tools** | V | Select Tool |
| | P | Pen Tool |
| | R | Rectangle Tool |
| | C | Circle Tool |
| | T | Text Tool |
| **Edit** | Ctrl/Cmd + Z | Undo |
| | Ctrl/Cmd + Y (or Shift+Z) | Redo |
| | Ctrl/Cmd + C | Copy |
| | Ctrl/Cmd + V | Paste |
| | Ctrl/Cmd + D | Duplicate |
| | Del / Backspace | Delete |
| **View** | Ctrl + | Zoom In |
| | Ctrl - | Zoom Out |
| | Ctrl 0 | Reset Zoom |
| | ? | Show Shortcuts Overlay |
