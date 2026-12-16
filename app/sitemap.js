const SITE = 'https://irtaza-portfolio.vercel.app';

export default function sitemap() {
  return [{ url: SITE, priority: 1 }, { url: `${SITE}/resume`, priority: 0.7 }];
}
