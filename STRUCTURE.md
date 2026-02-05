# Green Mango Enterprises - Project Structure

This Next.js 14 project follows the **App Router** convention.

```
green-mango-enterprises/
├── app/                          # App Router directory (Next.js 14+)
│   ├── layout.tsx               # Root layout with metadata
│   ├── page.tsx                 # Homepage component
│   └── globals.css              # Global styles with Tailwind directives
│
├── public/                       # Static assets (images, fonts, etc.)
│   └── (place your images here)
│
├── .env.local.example           # Environment variables template
├── .gitignore                   # Git ignore rules
├── next.config.js               # Next.js configuration
├── package.json                 # Dependencies and scripts
├── postcss.config.js            # PostCSS configuration (for Tailwind)
├── README.md                    # Project documentation
├── tailwind.config.js           # Tailwind CSS configuration
└── tsconfig.json                # TypeScript configuration
```

## Key Directories

### `/app` Directory
The main application code lives here. Next.js 14 uses the App Router:
- **layout.tsx** - Defines the root layout and metadata for all pages
- **page.tsx** - The main homepage component
- **globals.css** - Global CSS with Tailwind directives

### `/public` Directory
Static files that are served directly:
- Images, fonts, favicon, etc.
- Accessible via `/filename` in your code

## File Purposes

| File | Purpose |
|------|---------|
| `next.config.js` | Next.js framework configuration |
| `tailwind.config.js` | Tailwind CSS customization |
| `tsconfig.json` | TypeScript compiler options |
| `postcss.config.js` | PostCSS plugins (needed for Tailwind) |
| `package.json` | Project dependencies and scripts |
| `.gitignore` | Files to exclude from version control |

## How to Add New Pages

In Next.js 14 App Router, create new routes by adding folders in `/app`:

```
app/
├── page.tsx              # Homepage (/)
├── about/
│   └── page.tsx         # About page (/about)
└── contact/
    └── page.tsx         # Contact page (/contact)
```

## How to Add Components

Create a `components/` folder at the root level:

```
green-mango-enterprises/
├── app/
├── components/          # Reusable components
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── Button.tsx
└── public/
```

## Learn More

- [Next.js App Router Documentation](https://nextjs.org/docs/app)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
