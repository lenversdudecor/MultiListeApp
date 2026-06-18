const messages = {
  'auth/invalid-email':           'Adresse email invalide.',
  'auth/user-not-found':          'Aucun compte trouvé avec cet email.',
  'auth/wrong-password':          'Mot de passe incorrect.',
  'auth/invalid-credential':      'Email ou mot de passe incorrect.',
  'auth/email-already-in-use':    'Cet email est déjà utilisé.',
  'auth/weak-password':           'Le mot de passe doit contenir au moins 6 caractères.',
  'auth/too-many-requests':       'Trop de tentatives. Réessaie plus tard.',
  'auth/network-request-failed':  'Pas de connexion internet.',
  'auth/operation-not-allowed':   'Connexion par email/mot de passe non activée dans Firebase.',
  'auth/internal-error':          'Erreur interne Firebase. Vérifie ta connexion.',
  'auth/app-not-authorized':      'Application non autorisée. Vérifie la config Firebase.',
};

export const getErrorMessage = (code) =>
  messages[code] ?? 'Une erreur est survenue. Réessaie.';
