import React from 'react';
import { Helmet } from 'react-helmet-async';

interface MetaTagsProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: string;
  siteName?: string;
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  tags?: string[];
}

export const MetaTags: React.FC<MetaTagsProps> = ({
  title = 'BlogForge - Learn with Sajid',
  description = 'Discover todays amazing stories, insights, and ideas from passionate writers around the world.',
  image = 'https://media.istockphoto.com/id/811268074/photo/laptop-computer-desktop-pc-human-hand-office-soft-focus-picture-vintage-concept.jpg?s=1024x1024&w=is&k=20&c=yZmQx6V5ou_sL3Ga3l8RarkGVSUG7ik9MeQhbRlw-cM=',
  url = window.location.href,
  type = 'website',
  siteName = 'BlogForge',
  author,
  publishedTime,
  modifiedTime,
  section,
  tags = []
}) => {
  const fullTitle = title.includes('BlogForge') ? title : `${title} | BlogForge`;
  
  // Ensure image URL is absolute and properly formatted for Facebook
  const absoluteImageUrl = image.startsWith('http') ? image : `${window.location.origin}${image}`;
  const facebookImageUrl = absoluteImageUrl.includes('?') 
    ? `${absoluteImageUrl}&w=1200&h=630&fit=crop&fm=jpg`
    : `${absoluteImageUrl}?w=1200&h=630&fit=crop&fm=jpg`;
  
  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="author" content={author || 'BlogForge Team'} />
      <link rel="canonical" href={url} />
      
      {/* Open Graph Meta Tags */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={facebookImageUrl} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:alt" content={title} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content="en_US" />
      
      {/* Article specific meta tags */}
      {type === 'article' && (
        <>
          {author && <meta property="article:author" content={author} />}
          {publishedTime && <meta property="article:published_time" content={publishedTime} />}
          {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
          {section && <meta property="article:section" content={section} />}
          {tags.map(tag => (
            <meta key={tag} property="article:tag" content={tag} />
          ))}
        </>
      )}
      
      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={facebookImageUrl} />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:site" content="@BlogForge" />
      <meta name="twitter:creator" content="@BlogForge" />
      
      {/* Additional SEO Meta Tags */}
      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow" />
      <meta name="bingbot" content="index, follow" />
      
      {/* Facebook App ID (optional - add your Facebook App ID if you have one) */}
      {/* <meta property="fb:app_id" content="your-facebook-app-id" /> */}
      
      {/* Prerender.io Meta Tags */}
      <meta name="prerender-status-code" content="200" />
      <meta name="prerender-header" content="Cache-Control: max-age=300" />
    </Helmet>
  );
};