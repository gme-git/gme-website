# Green Mango Enterprises Landing Page

A modern, responsive landing page built with Next.js 14, TypeScript, and Tailwind CSS, inspired by Octapay Inc.

## Features

- 🎨 Modern gradient design with smooth animations
- 📱 Fully responsive (mobile, tablet, desktop)
- ⚡ Fast performance with Next.js 14
- 🎯 Smooth scroll navigation
- 📧 Contact form with validation
- 🎭 Interactive hover effects
- 🔒 TypeScript for type safety

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
# or
yarn build
yarn start
```

## Project Structure

```
.
├── page.tsx           # Main landing page component
├── layout.tsx         # Root layout with metadata
├── globals.css        # Global styles and Tailwind directives
├── package.json       # Dependencies
├── tsconfig.json      # TypeScript configuration
├── tailwind.config.js # Tailwind CSS configuration
├── postcss.config.js  # PostCSS configuration
└── next.config.js     # Next.js configuration
```

## Customization

### Colors
The design uses a gradient color scheme with blue, purple, and pink. You can customize these in `page.tsx` by modifying the className gradients:
- `from-blue-600 to-purple-600`
- `from-purple-50 to-purple-100`
- etc.

### Content
All content is in `page.tsx`. Simply edit the text within the JSX to match your business needs.

### Contact Information
Update the contact details in the Contact section:
- Address
- Email
- Phone
- Business hours

## Technologies Used

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Icon library

## License

All Rights Reserved
