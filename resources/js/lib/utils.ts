import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Resolve a URL by ensuring it starts with /
 */
export function resolveUrl(url: string): string {
  if (url.startsWith('/') || url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  return `/${url}`;
}

/**
 * Check if two URLs are the same
 */
export function isSameUrl(url1: string, url2: string): boolean {
  return resolveUrl(url1) === resolveUrl(url2);
}
