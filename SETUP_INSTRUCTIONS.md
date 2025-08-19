# Setup Instructions for Your Personal Blog

## 🎉 Welcome!

Your modern personal blog website has been created with all your actual resume information. The design has been optimized for proper alignment and contains all your real projects, skills, and contact details.

## 🚀 Quick Start

### Prerequisites
1. **Install Node.js** (version 18 or higher)
   - Download from [nodejs.org](https://nodejs.org/)
   - This will also install npm

### Getting Started

1. **Open Terminal/Command Prompt** in the project directory:
   ```bash
   cd "C:\Users\Mohan Prasath\personal-blog"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser** and go to:
   ```
   http://localhost:3000
   ```

## ✨ What's Been Updated

### Personal Information
- ✅ Name: Mohan Prasath S
- ✅ Location: Chennai, India
- ✅ Email: mohan1708prasath@gmail.com
- ✅ Phone: +91 8825806898
- ✅ LinkedIn: https://www.linkedin.com/in/mohanprasath17/
- ✅ Updated to reflect Computer Science Engineering student

### Projects (Real Resume Projects)
1. **Early Gastric Cancer Risk Prediction Using Machine Learning**
   - 95% accuracy with ResNet-50 and XGBoost
   - 245K+ images and clinical data from 2,029 patients

2. **Surgical Separation Simulation of Conjoined Twins**
   - Unreal Engine and Blender 3D models
   - Medical education and presurgical planning

3. **8-bit Processor Design Using Logic Gates**
   - Digital software with custom logic circuits
   - ALU, control unit, and data path design

### Skills Updated
- Programming: Python, Java, C++, SQL
- Machine Learning: ResNet-50, XGBoost, Deep Learning
- Development Tools: Git, CI/CD, Linux/Unix, MongoDB
- Specialized: Unreal Engine, Blender, 3D Modeling, CCNA

### Education & Experience
- B.Tech Computer Science at Amrita Vishwa Vidyapeetham (2022-present, CGPA 7.7)
- Higher Secondary at The Velammal International School (2020-2022, 87.4%)
- Finalist at Ingenium Pragyan Hardware Hackathon, NIT Trichy 2024

### Certifications
- CCNA: Enterprise Networking, Security, and Automation
- CCNA: Switching, Routing, and Wireless Essentials
- CCNA: Introduction to Networks
- Java Language Features (Infosys Springboard)

## 🎨 Design Improvements

### Alignment Fixed
- ✅ Proper text centering in hero section
- ✅ Responsive left/center alignment on different screen sizes
- ✅ Consistent spacing and typography
- ✅ Better mobile responsiveness

### Visual Enhancements
- ✅ Modern gradient design elements
- ✅ Smooth animations with Framer Motion
- ✅ Dark/Light mode support
- ✅ Professional color scheme
- ✅ Clean, modern layout

## 📁 Project Structure

```
src/
├── app/
│   ├── about/          # About page with your education & experience
│   ├── blog/           # Blog with tech articles
│   ├── contact/        # Contact form with your real info
│   ├── projects/       # Your actual projects showcase
│   └── page.tsx        # Home page
├── components/         # Reusable UI components
└── lib/               # Utility functions
```

## 🚀 Deployment Options

### Recommended: Vercel
1. Push code to GitHub
2. Connect repository to Vercel
3. Deploy with one click

### Alternative Platforms
- Netlify (config included)
- AWS Amplify
- Railway
- Render

## 🛠️ Development Commands

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
```

## 📝 Customization

### Adding Blog Posts
Create MDX files in `src/app/blog/` directory

### Updating Projects
Edit the projects array in `src/app/projects/page.tsx`

### Changing Colors
Modify CSS variables in `src/app/globals.css`

### Adding Social Links
Update links in `src/components/footer.tsx` and `src/app/contact/page.tsx`

## 📧 Support

If you need help with customization or deployment, feel free to reach out!

---

🎉 **Your website is ready to go live!** Just install dependencies and run `npm run dev` to see it in action.