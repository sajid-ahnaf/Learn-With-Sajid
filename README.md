# BlogForge - Modern Blogging Platform

A beautiful, modern blogging platform built with React, TypeScript, and Supabase, optimized for social media sharing with Prerender.io.

## Features

- 🎨 Modern, responsive design
- 📝 Rich text editor with image support
- 🔐 Admin authentication
- 📊 Dashboard with analytics
- 🔍 Search and filtering
- 📱 Mobile-optimized
- 🌐 SEO optimized with Prerender.io
- 📤 Social media sharing with individual post metadata

## Social Media Sharing Setup

This project is configured to work with Prerender.io for optimal social media sharing. Each blog post will display its individual image, title, and description when shared on platforms like Facebook, Twitter, LinkedIn, etc.

### Prerender.io Setup

1. **Sign up for Prerender.io:**
   - Go to [prerender.io](https://prerender.io)
   - Create an account
   - Get your API token

2. **Configure Environment Variables:**
   ```bash
   VITE_PRERENDER_TOKEN=your_prerender_io_token_here
   ```

3. **Update Netlify Configuration:**
   - Replace `YOUR_PRERENDER_TOKEN_HERE` in `netlify.toml` with your actual token
   - Replace `YOUR_PRERENDER_TOKEN_HERE` in `public/_headers` with your actual token

### How It Works

1. **Bot Detection:** When social media crawlers visit your blog posts, they're detected by Prerender.io
2. **Server-Side Rendering:** Prerender.io renders your React app server-side with the correct meta tags
3. **Social Sharing:** Crawlers see the individual post's title, description, and featured image
4. **User Experience:** Regular users still get the fast client-side React app

### Testing Social Sharing

1. **Facebook Sharing Debugger:**
   - Go to [developers.facebook.com/tools/debug](https://developers.facebook.com/tools/debug)
   - Enter your blog post URL
   - Check that it shows the correct image and metadata

2. **Twitter Card Validator:**
   - Go to [cards-dev.twitter.com/validator](https://cards-dev.twitter.com/validator)
   - Enter your blog post URL
   - Verify the card preview

3. **LinkedIn Post Inspector:**
   - Go to [linkedin.com/post-inspector](https://www.linkedin.com/post-inspector)
   - Enter your blog post URL
   - Check the preview

## Environment Variables

Create a `.env` file in the root directory:

```bash
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_PRERENDER_TOKEN=your_prerender_io_token
```

## Installation

1. Clone the repository
2. Install dependencies: `npm install`
3. Set up environment variables
4. Run development server: `npm run dev`

## Deployment

This project is optimized for Netlify deployment with Prerender.io integration:

1. Connect your repository to Netlify
2. Set environment variables in Netlify dashboard
3. Deploy - the build will automatically configure Prerender.io

## Tech Stack

- **Frontend:** React 18, TypeScript, Tailwind CSS
- **Backend:** Supabase (PostgreSQL, Authentication)
- **Editor:** React Quill
- **SEO:** React Helmet Async, Prerender.io
- **Deployment:** Netlify
- **Social Sharing:** Open Graph, Twitter Cards

## License

MIT License - feel free to use this project for your own blog!