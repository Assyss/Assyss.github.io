import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const BASE_URL = 'https://assyss.github.io/Assyss.github.io';

export const SITE_NAME = 'Bruno Assis Pereira';

export const SITE_DESCRIPTION =
  'Data Scientist, Business Intelligence Analyst e Full Stack Developer. Transformando dados em soluções inteligentes para negócios.';
