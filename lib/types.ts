export interface ExtractedColor {
  hex: string;
  name: string;
  role: 'primary' | 'secondary' | 'background' | 'accent' | 'text';
}

export interface NavAction {
  text: string;
  variant: 'primary' | 'secondary' | 'outline';
}

export interface SectionDescriptor {
  id: string;
  type: 'navbar' | 'hero' | 'features' | 'showcase' | 'stats' | 'pricing' | 'testimonials' | 'faq' | 'cta' | 'footer' | 'content';
  title?: string;
  subtitle?: string;
  description?: string;
  items?: Array<{
    title?: string;
    description?: string;
    badge?: string;
    icon?: string;
    price?: string;
    quote?: string;
    author?: string;
    role?: string;
  }>;
}

export interface WebsiteScrapedData {
  url: string;
  normalizedUrl: string;
  title: string;
  description: string;
  favicon?: string;
  ogImage?: string;
  theme: 'dark' | 'light' | 'mixed';
  detectedColors: ExtractedColor[];
  navigation: {
    brandName: string;
    brandTagline?: string;
    links: Array<{ text: string; href: string }>;
    actions: NavAction[];
  };
  hero: {
    headline: string;
    subheadline: string;
    badgeText?: string;
    ctaPrimary: string;
    ctaSecondary?: string;
    visualDescription?: string;
  };
  sections: SectionDescriptor[];
  typography: {
    headingFont?: string;
    bodyFont?: string;
    estimatedBaseSize?: string;
  };
  rawHeadings: string[];
  buttonTexts: string[];
  sourceType: 'live_scrape' | 'fallback_preset' | 'ai_synthesized';
  summary: string;
  cleanHtmlSnippet?: string;
  extractedStylesheets?: string[];
}

export interface AgentLog {
  id: string;
  stage: 'inspect' | 'extract' | 'architecture' | 'synthesis' | 'verify' | 'modify';
  message: string;
  timestamp: number;
  type: 'info' | 'success' | 'warn' | 'error';
}

export interface ProjectVersion {
  version: number;
  instruction: string;
  timestamp: number;
  explanation: string;
  html: string;
  reactJsx: string;
}

export interface ClonedProject {
  id: string;
  originalUrl: string;
  siteTitle: string;
  createdAt: number;
  currentVersion: number;
  versions: ProjectVersion[];
  scrapedData: WebsiteScrapedData;
  code: {
    html: string;
    reactJsx: string;
  };
  designTokens: {
    primaryColor: string;
    accentColor: string;
    backgroundColor: string;
    textColor: string;
    borderRadius: string;
    fontFamily: string;
    isDarkMode: boolean;
  };
  logs: AgentLog[];
}

export interface PresetWebsite {
  id: string;
  name: string;
  url: string;
  category: string;
  description: string;
  theme: 'dark' | 'light' | 'gradient';
  tagline: string;
  accentColor: string;
  badge: string;
}
