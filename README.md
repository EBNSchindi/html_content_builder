# PowerPoint Component Generator

A beautiful, professional web application for creating high-quality, screenshot-ready HTML components for PowerPoint presentations.

![PowerPoint Component Generator](https://img.shields.io/badge/Next.js-16.0.1-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8)

## Features

- **Visual Component Editor**: Create and edit HTML/CSS components with live preview
- **Project Organization**: Organize components in folders with search functionality
- **Template Library**: 8 pre-built starter templates (Cards, Stats, Timeline, etc.)
- **Live Preview**: Real-time preview with zoom controls (50%-150%)
- **Export to PNG**: High-quality PNG export for PowerPoint presentations
- **Favorites System**: Mark frequently used components as favorites
- **Keyboard Shortcuts**: Efficient workflow with keyboard commands
- **Local Storage**: All data persists in browser local storage
- **Responsive Design**: Clean, professional UI with Tailwind CSS

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Storage**: Browser Local Storage
- **Export**: html-to-image

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone or navigate to the project directory:
```bash
cd /home/ubuntudani/Projects/html_content_builder
```

2. Install dependencies (already done):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Creating Components

1. Click **"New Component"** button or press `Cmd/Ctrl + N`
2. Choose a template or start with a blank canvas
3. Enter a component name
4. Click "Create Component"

### Editing Components

1. Select a component from the sidebar
2. Click **"Edit"** or press `Cmd/Ctrl + E`
3. Modify HTML and CSS in the editor
4. Preview updates in real-time
5. Click "Save" to apply changes

### Organizing Components

- **Search**: Use the search bar to filter components by name
- **Favorites**: Click the star icon to mark components as favorites
- **Recent**: View recently accessed components at the top of the sidebar

### Exporting Components

1. Select a component
2. Adjust zoom level (50%, 75%, 100%, 125%, 150%)
3. Choose background color
4. Click **"Export PNG"** to download high-resolution screenshot

### Keyboard Shortcuts

- `Cmd/Ctrl + N` - Create new component
- `Cmd/Ctrl + E` - Edit selected component
- `Cmd/Ctrl + D` - Duplicate selected component
- `Delete` - Delete selected component
- `Escape` - Close modals

## Project Structure

```
html_content_builder/
├── app/
│   ├── globals.css           # Global styles + Tailwind config
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Main application page
├── components/
│   ├── editor/
│   │   └── CodeEditor.tsx    # HTML/CSS editor modal
│   ├── layout/
│   │   ├── Sidebar.tsx       # Left sidebar
│   │   └── PreviewArea.tsx   # Center preview area
│   ├── modals/
│   │   ├── NewComponentModal.tsx
│   │   └── DeleteConfirmModal.tsx
│   ├── preview/
│   │   ├── ComponentPreview.tsx
│   │   ├── PreviewControls.tsx
│   │   └── EmptyState.tsx
│   ├── sidebar/
│   │   ├── ProjectTree.tsx
│   │   └── ProjectNode.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Input.tsx
│       └── Modal.tsx
├── lib/
│   ├── hooks/
│   │   ├── useComponents.ts  # Component management
│   │   └── useLocalStorage.ts
│   ├── storage/
│   │   ├── localStorage.ts   # Storage utilities
│   │   └── storageKeys.ts
│   └── utils/
│       ├── cn.ts             # Tailwind class merger
│       └── export.ts         # PNG export utility
├── types/
│   ├── component.ts          # TypeScript types
│   └── index.ts
└── constants/
    └── defaultTemplates.ts   # Starter templates
```

## Available Templates

1. **Blank Canvas** - Start from scratch
2. **Card** - Centered card with shadow
3. **Stats Dashboard** - Display key metrics
4. **Timeline** - Vertical timeline with steps
5. **Feature Grid** - 2x2 feature showcase
6. **Quote Block** - Testimonial with attribution
7. **Comparison Table** - Side-by-side comparison
8. **Process Steps** - Numbered process flow

## Building for Production

```bash
npm run build
```

The optimized production build will be created in the `.next` folder.

## Data Storage

All components and app state are stored in browser local storage:
- `ppt-component-generator-project` - Components and folder structure
- `ppt-component-generator-app-state` - App preferences and selected component

**Note**: Data persists only in the browser. To backup your components, use the browser's local storage export tools or implement a custom export feature.

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Development

### Code Style

- TypeScript with strict mode
- ESLint for code quality
- Tailwind CSS for styling
- Component-based architecture

### Adding New Templates

Edit `constants/defaultTemplates.ts`:

```typescript
{
  name: 'My Template',
  html: '<div>HTML content</div>',
  css: '.my-class { color: blue; }',
  category: 'Custom',
  width: 800,
  height: 600,
  backgroundColor: '#ffffff',
}
```

## Known Limitations

- Storage limited by browser's local storage quota (~5-10MB)
- Export quality depends on browser rendering
- No cloud sync (local storage only)
- Single-user application

## Future Enhancements

- Cloud storage integration
- Component sharing via URL
- Animation support
- Responsive preview modes
- Team collaboration
- Version history
- Custom fonts support
- Direct PowerPoint export

## License

MIT

## Author

Built with Next.js, TypeScript, and Tailwind CSS.

---

**Ready to create stunning PowerPoint components!** 🎨✨

For issues or questions, please check the [documentation](https://nextjs.org/docs) or [open an issue](https://github.com/yourusername/html_content_builder/issues).
