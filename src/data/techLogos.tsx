import type { ReactNode } from 'react';
import type { LogoItem } from '@/components/ui/LogoLoop/LogoLoop';

export const DEVICON_BASE = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

/** A logo item that renders an <img> node (every devicon entry uses this form). */
export type TechLogo = Extract<LogoItem, { node: ReactNode }>;

interface TechLogoEntry {
  /** Path relative to DEVICON_BASE, verified to return HTTP 200. */
  file: string;
  /** Monochrome logos that would be invisible on the dark background. */
  invertOnDark?: boolean;
}

/**
 * Technology name (as written in projects.ts) -> devicon file.
 * Names without a devicon file (AI Development, Machine Learning, VR Development,
 * MCP, pyautogui, ThingSpeak, Quartz, LDAP, Power BI, MediaPipe) are intentionally absent.
 */
export const TECH_LOGO_MAP: Record<string, TechLogoEntry> = {
  'JavaScript': { file: 'javascript/javascript-original.svg' },
  'TypeScript': { file: 'typescript/typescript-original.svg' },
  'React': { file: 'react/react-original.svg' },
  'Angular': { file: 'angular/angular-original.svg' },
  'Next.js': { file: 'nextjs/nextjs-original.svg', invertOnDark: true },
  'Python': { file: 'python/python-original.svg' },
  'Java': { file: 'java/java-original.svg' },
  'C#': { file: 'csharp/csharp-original.svg' },
  'C++': { file: 'cplusplus/cplusplus-original.svg' },
  '.NET': { file: 'dot-net/dot-net-original.svg' },
  'Unity': { file: 'unity/unity-original.svg' },
  'Unreal Engine': { file: 'unrealengine/unrealengine-original.svg', invertOnDark: true },
  'Supabase': { file: 'supabase/supabase-original.svg' },
  'Git': { file: 'git/git-original.svg' },
  'GitHub': { file: 'github/github-original.svg', invertOnDark: true },
  'GitHub Actions': { file: 'githubactions/githubactions-original.svg' },
  'Tailwind CSS': { file: 'tailwindcss/tailwindcss-original.svg' },
  'HTML': { file: 'html5/html5-original.svg' },
  'CSS': { file: 'css3/css3-original.svg' },
  'FastAPI': { file: 'fastapi/fastapi-original.svg' },
  'PostgreSQL': { file: 'postgresql/postgresql-original.svg' },
  'Vercel': { file: 'vercel/vercel-original.svg', invertOnDark: true },
  'AWS': { file: 'amazonwebservices/amazonwebservices-original.svg', invertOnDark: true },
  'OpenCV': { file: 'opencv/opencv-original.svg' },
  'Arduino': { file: 'arduino/arduino-original.svg' },
};

/** Fixed stack shown in the Home Logo Loop. Not derived from developerInfo.technologies, which omits Java and Python. */
export const TECH_STACK: string[] = [
  'JavaScript',
  'TypeScript',
  'React',
  'Angular',
  'Next.js',
  'Python',
  'Java',
  'C#',
  'C++',
  'Unity',
  'Unreal Engine',
  'Supabase',
  'Git',
  'GitHub',
];

/** Returns the logo for a technology name, or undefined when devicon has no logo for it. */
export const logoForTech = (name: string): TechLogo | undefined => {
  const entry = TECH_LOGO_MAP[name];
  if (!entry) return undefined;
  const className = entry.invertOnDark ? 'h-7 w-auto dark:invert' : 'h-7 w-auto';
  return {
    node: (
      <img
        src={`${DEVICON_BASE}/${entry.file}`}
        alt={name}
        title={name}
        loading="lazy"
        className={className}
      />
    ),
    title: name,
    ariaLabel: name,
  };
};

/** Logo Loop items for the fixed Home stack. */
export const TECH_LOGOS: LogoItem[] = TECH_STACK.map((name) => logoForTech(name)).filter(
  (logo): logo is TechLogo => logo !== undefined
);

/** Absolute devicon URLs of the logos in TECH_LOGOS, in the same order (used for preloading). */
export const TECH_LOGO_URLS: string[] = TECH_STACK.flatMap((name) => {
  const entry = TECH_LOGO_MAP[name];
  return entry ? [`${DEVICON_BASE}/${entry.file}`] : [];
});
