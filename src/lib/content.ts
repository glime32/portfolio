import { getCollection } from 'astro:content';
import type { Locale } from '../i18n/ui';

export async function projectsFor(lang: Locale) {
  const all = await getCollection('projects', ({ id }) => id.startsWith(`${lang}/`));
  return all
    .map((project) => ({ project, slug: project.id.slice(lang.length + 1) }))
    .sort((a, b) => b.project.data.date.getTime() - a.project.data.date.getTime() || Number(Boolean(b.project.data.demo)) - Number(Boolean(a.project.data.demo)) || Number(b.project.data.caseStudy) - Number(a.project.data.caseStudy));
}

export async function services() {
  return (await getCollection('services')).sort((a, b) => a.data.order - b.data.order);
}

export function price(from: number | null, to: number | null, lang: Locale, onQuote: string) {
  if (from == null) return onQuote;
  const eur = (n: number) => (lang === 'fr' ? `${n} €` : `€${n}`);
  if (to == null) return eur(from);
  return lang === 'fr' ? `${from} à ${to} €` : `€${from} to €${to}`;
}
