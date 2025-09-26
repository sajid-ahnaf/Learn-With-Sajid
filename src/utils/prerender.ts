// Prerender.io configuration and utilities
export const PRERENDER_TOKEN = import.meta.env.VITE_PRERENDER_TOKEN;

// Check if the current request is from a bot/crawler
export const isBotRequest = (userAgent: string): boolean => {
  const botPatterns = [
    'googlebot',
    'bingbot',
    'slurp',
    'duckduckbot',
    'baiduspider',
    'yandexbot',
    'facebookexternalhit',
    'twitterbot',
    'rogerbot',
    'linkedinbot',
    'embedly',
    'quora link preview',
    'showyoubot',
    'outbrain',
    'pinterest/0.',
    'developers.google.com/+/web/snippet',
    'slackbot',
    'vkshare',
    'w3c_validator',
    'redditbot',
    'applebot',
    'whatsapp',
    'flipboard',
    'tumblr',
    'bitlybot',
    'skypeuripreview',
    'nuzzel',
    'discordbot',
    'google page speed',
    'qwantify'
  ];
  
  return botPatterns.some(pattern => 
    userAgent.toLowerCase().includes(pattern)
  );
};

// Generate prerender URL for a given path
export const getPrerenderUrl = (path: string): string => {
  const baseUrl = window.location.origin;
  return `https://service.prerender.io/${baseUrl}${path}`;
};