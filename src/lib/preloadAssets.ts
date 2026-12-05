import { projects } from '@/data/projects';
import { TECH_LOGO_URLS } from '@/data/techLogos';

// Same extension test ProjectCard uses to decide that an asset is a video.
const VIDEO_PATTERN = /\.(mov|mp4|webm|ogg)$/i;

const IDLE_TIMEOUT_MS = 2000;

/**
 * Splits every project image (cover + hover + poster) into still images and videos.
 * Duplicates across projects are removed.
 */
export function collectProjectAssets(): { images: string[]; videos: string[] } {
  const all = new Set<string>();
  for (const project of projects) {
    all.add(project.coverImage);
    // Video poster (e.g. HandApp): shown by ProjectCard, not in cover/hover.
    if (project.posterImage) all.add(project.posterImage);
    project.hoverImages?.forEach((url) => all.add(url));
  }
  const images: string[] = [];
  const videos: string[] = [];
  for (const url of all) {
    (VIDEO_PATTERN.test(url) ? videos : images).push(url);
  }
  return { images, videos };
}

/** Fetches an image into the browser cache. Load errors are ignored on purpose. */
function preloadImage(url: string): void {
  const img = new Image();
  img.decoding = 'async';
  img.src = url;
}

/**
 * Loads only the metadata of a video (duration, dimensions, first frame), never the
 * whole file. The detached element is released once the metadata arrives or fails.
 */
function preloadVideoMetadata(url: string): void {
  const video = document.createElement('video');
  const release = () => {
    video.removeAttribute('src');
    video.load();
  };
  video.preload = 'metadata';
  video.muted = true;
  video.addEventListener('loadedmetadata', release, { once: true });
  video.addEventListener('error', release, { once: true });
  video.src = url;
}

function runPreload(): void {
  const { images, videos } = collectProjectAssets();
  for (const url of [...images, ...TECH_LOGO_URLS]) {
    preloadImage(url);
  }
  for (const url of videos) {
    preloadVideoMetadata(url);
  }
}

/**
 * Schedules the preload after the browser is idle (or after IDLE_TIMEOUT_MS at most),
 * so it does not compete with the first render. Returns a cancel function for unmount.
 */
export function schedulePreloadHomeAssets(): () => void {
  let cancelled = false;
  const run = () => {
    if (!cancelled) runPreload();
  };

  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(run, { timeout: IDLE_TIMEOUT_MS });
    return () => {
      cancelled = true;
      window.cancelIdleCallback(id);
    };
  }

  const id = setTimeout(run, IDLE_TIMEOUT_MS);
  return () => {
    cancelled = true;
    clearTimeout(id);
  };
}
