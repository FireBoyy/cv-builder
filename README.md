# Professional CV Builder

A full-featured, professional CV/Resume builder web application similar to cv.se, built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

✨ **Complete CV Builder Features:**
- 📝 Personal Information with profile photo upload
- 💼 Work Experience with drag & drop reordering
- 🎓 Education history
- 🏆 Skills with proficiency levels
- 🌍 Languages
- 📜 Certificates & Licenses
- 🚀 Projects showcase
- 👥 Professional References
- ✍️ Professional Summary

🎨 **Multiple Professional Templates:**
- **Modern** - Clean and contemporary design
- **Classic** - Traditional professional layout
- **Creative** - Bold and artistic with sidebar
- **Minimal** - Simple and elegant

🛠️ **Powerful Editing Tools:**
- Real-time preview
- Customizable color schemes (8 options)
- Adjustable font size (Small, Medium, Large)
- Spacing control (Compact, Normal, Relaxed)
- Drag & drop section reordering
- Show/Hide sections
- Auto-save functionality

📥 **Export & Save:**
- Export to high-quality PDF
- Save/Load CV data as JSON
- Browser local storage persistence

## Installation

1. **Navigate to the project directory:**
   ```bash
   cd cv-builder
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

## Running the Application

### Development Mode

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

Build for production:

```bash
npm run build
npm start
# or
yarn build
yarn start
```

## Usage Guide

### Getting Started

1. **Home Page** - Click "Start Building Now" or "View Templates"
2. **Choose Template** - Select from 4 professional templates
3. **Edit Content** - Fill in your information in the sidebar
4. **Customize Design** - Adjust colors, fonts, and spacing
5. **Export PDF** - Download your professional CV

### Editing Sections

- Click on any section in the left sidebar to edit
- Use the "+" button to add new entries
- Click on entries to expand and edit details
- Drag entries to reorder them
- Delete unwanted entries with the trash icon

### Customization

**Color Scheme:**
- Choose from 8 professional color schemes
- Colors apply to headers, accents, and highlights

**Typography:**
- Small (12px) - Fits more content
- Medium (14px) - Standard readable size
- Large (16px) - Enhanced readability

**Spacing:**
- Compact (0.8) - Maximum content density
- Normal (1.0) - Balanced layout
- Relaxed (1.2) - Spacious and airy

### Exporting

**PDF Export:**
- Click "Export PDF" button in the top toolbar
- High-quality A4 format
- Filename: `FirstName_LastName_CV.pdf`

**Save Backup:**
- Click "Save" to download JSON backup
- Load later to restore your CV

## Project Structure

```
cv-builder/
├── app/
│   ├── page.tsx                 # Landing page
│   ├── editor/
│   │   └── page.tsx            # Main CV editor
│   ├── templates/
│   │   └── page.tsx            # Template selection
│   ├── layout.tsx              # Root layout
│   └── globals.css             # Global styles
├── components/
│   ├── editor/
│   │   ├── EditorSidebar.tsx   # Main sidebar navigation
│   │   ├── Toolbar.tsx         # Customization toolbar
│   │   └── forms/              # All form components
│   │       ├── PersonalInfoForm.tsx
│   │       ├── WorkExperienceForm.tsx
│   │       ├── EducationForm.tsx
│   │       ├── SkillsForm.tsx
│   │       ├── LanguagesForm.tsx
│   │       ├── CertificatesForm.tsx
│   │       ├── ProjectsForm.tsx
│   │       └── ReferencesForm.tsx
│   └── preview/
│       ├── CVPreview.tsx       # Preview renderer
│       └── templates/          # CV templates
│           ├── ModernTemplate.tsx
│           ├── ClassicTemplate.tsx
│           ├── CreativeTemplate.tsx
│           └── MinimalTemplate.tsx
├── store/
│   └── cvStore.ts              # Zustand state management
├── types/
│   └── cv.ts                   # TypeScript interfaces
└── lib/
    └── utils.ts                # Utility functions
```

## Technologies Used

- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS
- **Zustand** - State management
- **jsPDF** - PDF generation
- **html2canvas** - HTML to canvas conversion
- **Lucide React** - Beautiful icons

## Features Comparison with cv.se

| Feature | CV Builder Pro | cv.se |
|---------|---------------|-------|
| Personal Information | ✅ | ✅ |
| Work Experience | ✅ | ✅ |
| Education | ✅ | ✅ |
| Skills with levels | ✅ | ✅ |
| Languages | ✅ | ✅ |
| Certificates | ✅ | ✅ |
| Projects | ✅ | ✅ |
| References | ✅ | ✅ |
| Multiple Templates | ✅ (4) | ✅ |
| Color Customization | ✅ (8 colors) | ✅ |
| Font Size Control | ✅ | ✅ |
| Spacing Control | ✅ | ✅ |
| Real-time Preview | ✅ | ✅ |
| PDF Export | ✅ | ✅ |
| Auto-save | ✅ | ✅ |
| Drag & Drop | ✅ | ✅ |
| Profile Photo | ✅ | ✅ |

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Tips for Best Results

1. **Keep it concise** - Aim for 1-2 pages maximum
2. **Use bullet points** - Makes content scannable
3. **Quantify achievements** - Use numbers and metrics
4. **Tailor to job** - Customize for each application
5. **Proofread** - Check for spelling and grammar
6. **Use professional photo** - Clear, high-quality headshot
7. **Choose appropriate template** - Match your industry
8. **Consistent formatting** - Use same date format throughout

## License

MIT License - Feel free to use for personal and commercial projects.

## Support

For issues or questions, please open an issue on the repository.

---

Built with ❤️ using Next.js and React
