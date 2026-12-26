export const locales = ['en', 'fr'] as const;
export type Locale = (typeof locales)[number];

export const ui = {
  en: {
    'meta.title': 'glime32, Minecraft plugin developer',
    'meta.description':
      'I make Minecraft plugins for Paper servers: drawn in-game menus, gameplay systems, fixes. Fixed price, source code included, reply within 24 hours.',
    'skip': 'Skip to content',
    'nav.work': 'Work',
    'nav.prices': 'Prices',
    'nav.contact': 'Contact me',
    'nav.switch': 'FR',
    'nav.switchLabel': 'Version française',
    'intro.1': 'I make websites for shops and plugins for Minecraft servers. I work on the menus players open a hundred times a day, and on the bugs nobody has time to track down.',
    'intro.2': 'Got an idea for your server?',
    'intro.link': 'Describe it here',
    'intro.3': 'and I will reply with a price within 24 hours.',
    'entry.read': 'How it is made',
    'entry.video': 'Watch the video',
    'entry.source': 'Source code',
    'entry.demo': 'Open the demo',
    'status.in-progress': 'in development',
    'status.released': '',
    'status.archived': 'archived',
    'prices.title': 'Prices',
    'prices.lead': 'A fixed price, agreed before I start. You pay 40% upfront and the rest once it works on your server. You get the jar and the source code.',
    'prices.onQuote': 'on quote',
    'steps.title': 'How it goes',
    'steps.1': 'You describe what players should see and do.',
    'steps.2': 'I reply within 24 hours with questions and a price.',
    'steps.3': '40% upfront. I send test builds along the way.',
    'steps.4': 'You try it on your server, pay the rest, and get the source.',
    'quote.title': 'Contact me',
    'quote.lead': 'I reply within 24 hours.',
    'quote.kind': 'What is it about?',
    'quote.kind.new': 'A new plugin',
    'quote.kind.menu': 'A drawn menu',
    'quote.kind.fix': 'A fix or a port',
    'quote.kind.other': 'Something else',
    'quote.idea': 'Your idea',
    'quote.idea.hint': 'What should players see and do? Links to similar plugins help.',
    'quote.server': 'Server software and version',
    'quote.budget': 'Budget (optional)',
    'quote.reply': 'Email or Discord, to reply to you',
    'quote.send': 'Send',
    'quote.sending': 'Sending…',
    'quote.sent': 'Sent. I will reply within 24 hours.',
    'quote.error': 'It did not go through. Try again in a minute, or write to me on Discord.',
    'quote.discord': 'Or on Discord:',
    'case.back': 'Back to work',
    'case.cta': 'Want something like this on your server?',
    'case.ctaLink': 'Tell me about it',
    'footer.source': 'This site on GitHub',
  },
  fr: {
    'meta.title': 'glime32, développeur de plugins Minecraft',
    'meta.description':
      "Je fais des plugins Minecraft pour serveurs Paper : menus dessinés, systèmes de jeu, correctifs. Prix fixe, code source fourni, réponse sous 24 heures.",
    'skip': 'Aller au contenu',
    'nav.work': 'Travaux',
    'nav.prices': 'Tarifs',
    'nav.contact': 'Me contacter',
    'nav.switch': 'EN',
    'nav.switchLabel': 'English version',
    'intro.1': "Je fais des sites pour les commerces et des plugins pour serveurs Minecraft. Je m'occupe des menus que les joueurs ouvrent cent fois par jour, et des bugs que personne n'a le temps de chercher.",
    'intro.2': 'Vous avez une idée pour votre serveur ?',
    'intro.link': 'Décrivez-la ici',
    'intro.3': 'et je réponds avec un prix sous 24 heures.',
    'entry.read': "Comment c'est fait",
    'entry.video': 'Voir la vidéo',
    'entry.source': 'Code source',
    'entry.demo': 'Ouvrir la démonstration',
    'status.in-progress': 'en développement',
    'status.released': '',
    'status.archived': 'archivé',
    'prices.title': 'Tarifs',
    'prices.lead': "Un prix fixe, fixé avant de commencer. Vous payez 40 % d'avance et le reste quand ça marche sur votre serveur. Vous recevez le jar et le code source.",
    'prices.onQuote': 'sur devis',
    'steps.title': 'Comment ça se passe',
    'steps.1': 'Vous décrivez ce que les joueurs doivent voir et faire.',
    'steps.2': 'Je réponds sous 24 heures avec mes questions et un prix.',
    'steps.3': "40 % d'avance. Je vous envoie des versions d'essai en cours de route.",
    'steps.4': 'Vous essayez sur votre serveur, payez le reste, et recevez le code.',
    'quote.title': 'Me contacter',
    'quote.lead': 'Je réponds sous 24 h.',
    'quote.kind': "C'est pour quoi ?",
    'quote.kind.new': 'Un nouveau plugin',
    'quote.kind.menu': 'Un menu dessiné',
    'quote.kind.fix': 'Un correctif ou un portage',
    'quote.kind.other': 'Autre chose',
    'quote.idea': 'Votre idée',
    'quote.idea.hint': 'Que doivent voir et faire les joueurs ? Des liens vers des plugins proches aident.',
    'quote.server': 'Logiciel serveur et version',
    'quote.budget': 'Budget (optionnel)',
    'quote.reply': 'E-mail ou Discord, pour vous répondre',
    'quote.send': 'Envoyer',
    'quote.sending': 'Envoi…',
    'quote.sent': 'Envoyé. Je réponds sous 24 heures.',
    'quote.error': "L'envoi n'est pas passé. Réessayez dans une minute, ou écrivez-moi sur Discord.",
    'quote.discord': 'Ou sur Discord :',
    'case.back': 'Retour aux travaux',
    'case.cta': 'Envie de la même chose sur votre serveur ?',
    'case.ctaLink': 'Parlez-moi de votre projet',
    'footer.source': 'Ce site sur GitHub',
  },
} as const;

export type UiKey = keyof (typeof ui)['en'];

export function t(lang: Locale, key: UiKey): string {
  return ui[lang][key];
}

export function other(lang: Locale): Locale {
  return lang === 'en' ? 'fr' : 'en';
}

export function path(lang: Locale, rest = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${lang}/${rest}`;
}

export function asset(src: string) {
  return import.meta.env.BASE_URL.replace(/\/$/, '') + src;
}

export function formatDate(date: Date, lang: Locale) {
  return date.toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}
