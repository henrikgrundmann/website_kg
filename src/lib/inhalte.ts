import { getCollection } from 'astro:content';

/** Interner Link, der auch in einem Unterordner funktioniert (GitHub Pages: /repo-name/). */
export const link = (pfad = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${pfad}`;

/** Blogbeiträge, neueste zuerst. Entwürfe sind nur in der lokalen Vorschau sichtbar. */
export async function beitraege() {
  const alle = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.entwurf);
  return alle.sort((a, b) => b.data.datum.valueOf() - a.data.datum.valueOf());
}

/** Alle Seiten ausser der Startseite, in Menü-Reihenfolge. */
export async function unterseiten() {
  const alle = await getCollection('seiten', ({ id }) => id !== 'startseite');
  return alle.sort((a, b) => (a.data.menue ?? 99) - (b.data.menue ?? 99));
}

export const datumLang = (d: Date) =>
  d.toLocaleDateString('de-CH', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
