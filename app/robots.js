export default function robots() {
  return { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: 'https://irtaza-portfolio.vercel.app/sitemap.xml' };
}
