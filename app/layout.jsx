import './globals.css';
import { personalInfo } from '@/data/resume';

const SITE_URL = 'https://irtaza-portfolio.vercel.app';
const description =
  'Irtaza Nadeem, Senior Full-Stack Developer: .NET, Angular, React and Next.js on AWS and Azure. Live demos and source code for open-source projects. Open to freelance and remote work.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Irtaza Nadeem | Full Stack Developer',
  description,
  alternates: { canonical: '/' },
  icons: { icon: '/favicon.svg' },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    title: 'Irtaza Nadeem: Senior Full-Stack Developer',
    description,
    images: [{ url: '/og.jpg', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', images: ['/og.jpg'] },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8f7f4' },
    { media: '(prefers-color-scheme: dark)', color: '#0c0e12' },
  ],
};

const themeScript = `(function(){var d=document.documentElement;try{if(localStorage.getItem('portfolio-theme')==='dark'){d.classList.replace('light','dark')}}catch(e){}try{if(sessionStorage.getItem('intro-seen')||matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('intro-seen')}}catch(e){d.classList.add('intro-seen')}})();`;

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: personalInfo.name,
  jobTitle: personalInfo.title,
  url: SITE_URL,
  image: `${SITE_URL}/profile-enhanced.webp`,
  email: `mailto:${personalInfo.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Islamabad', addressCountry: 'PK' },
  sameAs: [personalInfo.linkedin, personalInfo.github],
  knowsAbout: ['C#', '.NET Core', 'Angular', 'React', 'Next.js', 'TypeScript', 'AWS', 'Azure'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Outfit:wght@400;500;600;700;800&display=swap"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
