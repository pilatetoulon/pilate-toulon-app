/**
 * ============================================================
 * CONFIG CLIENT — Pilate Toulon
 * ============================================================
 */

export const CLIENT = {
  nom: "Pilate Toulon",
  proprietaire: "Jordi Lambert",
  emailContact: "contact@pilate-toulon.fr",
  siteUrl: "https://pilate-toulon.fr",
  urlPresentation: "https://pilate-toulon.fr",
  urlConfidentialite: "https://pilate-toulon.fr/confidentialite",
  urlMentions: "https://pilate-toulon.fr/mentions",
  urlCGU: "https://pilate-toulon.fr/cgu",
  ville: "Toulon",
  anneeCopyright: 2026,
};

/**
 * Logo — placeholder simple en attendant un vrai logo client.
 * Remplacer par le vrai logo en base64 une fois disponible.
 */
export const LOGO_URL = 'data:image/svg+xml;base64,' + btoa(`
<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
  <circle cx="100" cy="100" r="95" fill="#1B5E20"/>
  <text x="100" y="130" font-size="100" font-family="Arial, sans-serif" font-weight="bold" fill="white" text-anchor="middle">P</text>
</svg>
`);

/**
 * ⚠️ Codes d'accès entreprise — à gérer côté backend en production
 */
export const CODES_VALIDES = {
  'PILATE-DEMO': { entreprise: 'Démonstration', logo: '✦' },
};
