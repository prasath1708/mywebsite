# Personal Blog & Portfolio

A modern, responsive personal blog and portfolio website built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Clean, minimalist design with smooth animations
- **Responsive**: Fully responsive design that works on all devices
- **Dark/Light Mode**: Built-in theme switching with system preference detection
- **Performance Optimized**: Built with Next.js 14 for optimal performance
- **Type Safe**: Full TypeScript support for better development experience
- **Blog Ready**: MDX support for writing blog posts with rich content
- **SEO Friendly**: Optimized for search engines with proper meta tags
- **Accessible**: Built with accessibility best practices

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms**: React Hook Form with Zod validation
- **Content**: MDX for blog posts
- **Deployment**: Vercel (recommended)

## 📁 Project Structure

```
src/
├── app/                  # Next.js app router pages
│   ├── about/           # About page
│   ├── blog/            # Blog pages
│   ├── contact/         # Contact page
│   ├── projects/        # Projects showcase
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page
├── components/          # Reusable components
│   ├── hero-section.tsx
│   ├── navigation.tsx
│   ├── footer.tsx
│   └── ...
├── lib/                 # Utility functions
│   └── utils.ts
└── styles/              # Additional styles
    └── globals.css
```

## 🚦 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/personal-blog.git
   cd personal-blog
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎨 Customization

### Personal Information

Update the following files with your personal information:

- `src/app/layout.tsx` - Meta tags and site information
- `src/components/hero-section.tsx` - Hero section content
- `src/components/about-preview.tsx` - About section
- `src/components/footer.tsx` - Footer links and information

### Colors and Styling

The color scheme can be customized in:
- `src/app/globals.css` - CSS custom properties
- `tailwind.config.ts` - Tailwind configuration

### Content

- **Projects**: Update the projects array in `src/app/projects/page.tsx`
- **Blog Posts**: Add MDX files in the blog directory
- **About Page**: Customize `src/app/about/page.tsx`

## 📝 Adding Blog Posts

Create MDX files in the blog directory with the following structure:

```mdx
---
title: "Your Blog Post Title"
excerpt: "A brief description of your post"
date: "2024-01-01"
category: "Web Development"
---

Your blog post content here...
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with default settings

### Other Platforms

This project can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/yourusername/personal-blog/issues).

## 📧 Contact

If you have any questions or suggestions, feel free to reach out:

- Email: hello@mohanprasath.dev
- Twitter: [@mohanprasath](https://twitter.com/mohanprasath)
- LinkedIn: [mohanprasath](https://linkedin.com/in/mohanprasath)

---

Made with ❤️ by Mohan Prasath