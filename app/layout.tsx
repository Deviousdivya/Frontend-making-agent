import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'Frontend Cloning Agent - AI-Powered Web Synthesizer',
  description: 'AI-powered frontend website cloning agent that analyzes public URLs, recreates modern responsive interfaces, and refines them via natural language instructions.',
  openGraph: {
    title: 'Frontend Cloning Agent - AI-Powered Web Synthesizer',
    description: 'AI-powered frontend website cloning agent that analyzes public URLs, recreates modern responsive interfaces, and refines them via natural language instructions.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Frontend Cloning Agent - AI-Powered Web Synthesizer',
    description: 'AI-powered frontend website cloning agent that analyzes public URLs, recreates modern responsive interfaces, and refines them via natural language instructions.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
