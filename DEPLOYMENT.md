# Deployment Guide for Forsa Jewelry Website

## Prerequisites
- Git installed on your system
- GitHub account

## Steps to Deploy to GitHub Pages

### 1. Create a GitHub Repository
1. Go to https://github.com/new
2. Name your repository (e.g., "forsa-jewelry")
3. Choose to make it public or private
4. Don't initialize with a README
5. Click "Create repository"

### 2. Get Your Repository URL
After creating the repository, you'll see a URL like:
```
https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

### 3. Update Remote Origin
Replace the placeholder URL with your actual repository URL:
```bash
cd D:\فرصه
git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

### 4. Push to GitHub
```bash
cd D:\فرصه
git push -u origin master
```

### 5. Enable GitHub Pages
1. Go to your repository on GitHub
2. Click on "Settings" tab
3. Scroll down to "Pages" section
4. Under "Source", select "master" branch
5. Click "Save"
6. Your website will be available at: https://YOUR_USERNAME.github.io/YOUR_REPOSITORY/

## Alternative Deployment Options

### Netlify
1. Go to https://netlify.com
2. Sign up or log in
3. Drag and drop your project folder to deploy
4. Or connect your GitHub repository for continuous deployment

### Vercel
1. Go to https://vercel.com
2. Sign up or log in
3. Import your GitHub repository
4. Follow the deployment steps

## Troubleshooting

### If you get authentication errors:
1. Use GitHub CLI:
   ```bash
   gh auth login
   ```
2. Or use a personal access token:
   ```bash
   git remote set-url origin https://YOUR_TOKEN@github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
   ```

### If you need to force push:
```bash
git push -u origin master --force
```

## Project Structure
```
فرصه/
├── about.html
├── cart.html
├── index.html
├── products.html
├── robots.txt
├── script.js
├── sitemap.xml
├── styles.css
├── README.md
├── DEPLOYMENT.md
├── .gitignore
└── image/
    ├── background.png
    └── logo.png
```

## Features Deployed
- Responsive design for all devices
- Shopping cart functionality with localStorage persistence
- WhatsApp order submission with customer information
- SEO-ready with sitemap and robots.txt
- Elegant black and white theme
- Icon-only social media links
- Modern animations and transitions

Your website is now ready for deployment!