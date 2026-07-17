/**
 * ============================================================
 * VOCABULAIRE — termes réutilisables selon le secteur d'activité
 * ============================================================
 *
 * Ce fichier centralise tous les mots affichés à l'écran qui
 * dépendent du secteur (yoga, Pilates, fitness, danse...).
 * Pour adapter l'app à un nouveau secteur, il suffit de changer
 * les valeurs ici — aucun texte de ce type ne doit être écrit
 * en dur ailleurs dans le code (composants).
 *
 * Exemple d'usage dans un composant :
 *   import { VOCAB } from './vocabulaire';
 *   <h1>{VOCAB.posture.pluriel}</h1>  →  "Positions" ou "Postures"
 *
 * Change juste les valeurs ci-dessous pour passer d'un secteur à l'autre.
 * ============================================================
 */

export const VOCAB = {
  // Unité de base (une posture de yoga / une position de Pilates / un mouvement de fitness)
  posture: {
    singulier: 'Position',       // yoga: 'Posture', fitness: 'Exercice', danse: 'Mouvement'
    pluriel: 'Positions',        // yoga: 'Postures', fitness: 'Exercices', danse: 'Mouvements'
    verbe: 'Pratiquer',          // yoga: 'Pratiquer', fitness: 'S\'entraîner'
  },

  // Regroupement de plusieurs unités (une séance complète)
  seance: {
    singulier: 'Séance',
    pluriel: 'Séances',
  },

  // Programme sur plusieurs jours (défi, challenge...)
  programme: {
    singulier: 'Défi',           // yoga: 'Défi', fitness: 'Challenge', danse: 'Parcours'
    pluriel: 'Défis',
  },

  // Terme énergétique/corporel spécifique à certaines pratiques
  // (yoga: chakras — n'a pas de sens en Pilates/fitness, mettre null ou une alternative)
  energie: {
    actif: false,                // true pour yoga (chakras), false pour Pilates/fitness
    singulier: 'Chakra',
    pluriel: 'Chakras',
  },

  // Niveaux de difficulté (souvent communs à tous les secteurs, mais personnalisable)
  difficulte: {
    facile: 'Facile',
    moyen: 'Moyen',
    difficile: 'Difficile',
  },

  // Objectifs/bienfaits recherchés
  objectifs: {
    label: 'Objectifs',
    exemples: ['Renforcement', 'Souplesse', 'Équilibre', 'Coordination', 'Respiration'],
  },

  // Termes de navigation générale
  navigation: {
    accueil: 'Accueil',
    maSeance: 'Créer ma séance',
    monCompte: 'Mon compte',
  },
};

/**
 * ============================================================
 * PRESETS — configurations prêtes à l'emploi par secteur
 * ============================================================
 * Décommenter le bloc correspondant et le copier dans VOCAB
 * ci-dessus pour changer rapidement de secteur.
 * ============================================================
 */

export const PRESET_YOGA = {
  posture: { singulier: 'Posture', pluriel: 'Postures', verbe: 'Pratiquer' },
  programme: { singulier: 'Défi', pluriel: 'Défis' },
  energie: { actif: true, singulier: 'Chakra', pluriel: 'Chakras' },
};

export const PRESET_PILATES = {
  posture: { singulier: 'Position', pluriel: 'Positions', verbe: 'Pratiquer' },
  programme: { singulier: 'Défi', pluriel: 'Défis' },
  energie: { actif: false, singulier: '', pluriel: '' },
};

export const PRESET_FITNESS = {
  posture: { singulier: 'Exercice', pluriel: 'Exercices', verbe: 'S\'entraîner' },
  programme: { singulier: 'Challenge', pluriel: 'Challenges' },
  energie: { actif: false, singulier: '', pluriel: '' },
};

export const PRESET_DANSE = {
  posture: { singulier: 'Mouvement', pluriel: 'Mouvements', verbe: 'Danser' },
  programme: { singulier: 'Parcours', pluriel: 'Parcours' },
  energie: { actif: false, singulier: '', pluriel: '' },
};
