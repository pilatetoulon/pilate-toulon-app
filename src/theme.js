/**
 * ============================================================
 * THÈME — à personnaliser pour chaque nouveau client
 * ============================================================
 *
 * Toutes les couleurs de l'app sont ici. Pour adapter cette app
 * à un nouveau client, il suffit de changer les valeurs dans ce
 * fichier — aucune couleur ne doit être écrite en dur ailleurs
 * dans le code (composants).
 *
 * Convention de nommage : par RÔLE (primary, textDark...), pas
 * par couleur littérale (dore, marron...), pour que le fichier
 * reste cohérent même si la palette change complètement.
 * ============================================================
 */

export const COLORS = {
  // Couleur de marque principale (accents, CTA, liens)
  primary: '#1B5E20',        // vert Pilates
  primaryLight: '#4CAF50',   // vert clair
  primarySoft: '#A5D6A7',    // vert très clair (fonds légers)

  // Couleur secondaire (titres, éléments structurants)
  secondary: '#F9A825',      // or/accent

  // Textes / éléments bruns
  textDark: '#3D2E1F',
  textMedium: '#5C4633',
  textAccent: '#A0522D',
  textMuted: '#999999',
  textSubtle: '#B0A18C',

  // Fonds
  backgroundCream: '#F5EFE6',
  backgroundCreamLight: '#FBF6EC',
  backgroundBeige: '#EDE4D3',
  backgroundBeigeSoft: '#E0D5C0',
  backgroundWhite: '#FFFFFF',
  backgroundGray: '#F9F9F9',
  backgroundGrayLight: '#F5F5F5',
  backgroundWarning: '#FFF8E1',
  backgroundError: '#FFE0E0',
  backgroundNeutral: '#E0E0E0',

  // Couleurs des 7 chakras (spécifique à une app de yoga —
  // à adapter/retirer si le nouveau client n'est pas dans ce secteur)
  chakraRacine: '#C0392B',
  chakraSacre: '#E67E22',
  chakraPlexusSolaire: '#F1C40F',
  chakraCoeur: '#27AE60',
  chakraGorge: '#3498DB',
  chakraTroisiemeOeil: '#6C3483',
  chakraCouronne: '#BDC3C7',
};

/**
 * Libellés + couleurs des chakras, centralisés (remplace la fonction
 * getCouleurChakra qui faisait un switch en dur dans le composant).
 */
export const CHAKRA_COLORS = {
  'Racine': COLORS.chakraRacine,
  'Sacré': COLORS.chakraSacre,
  'Plexus solaire': COLORS.chakraPlexusSolaire,
  'Cœur': COLORS.chakraCoeur,
  'Gorge': COLORS.chakraGorge,
  'Troisième œil': COLORS.chakraTroisiemeOeil,
  'Couronne': COLORS.chakraCouronne,
};

export function getCouleurChakra(nomChakra) {
  return CHAKRA_COLORS[nomChakra] || COLORS.chakraCouronne;
}
