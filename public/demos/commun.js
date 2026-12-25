// Lit le tableau des horaires et dit si c'est ouvert maintenant, à l'heure de Paris.
const table = document.querySelector('[data-horaires]');
const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const enMinutes = (h) => { const [a, b] = h.split(':'); return a * 60 + +b; };
const enHeure = (h) => { const [a, b] = h.split(':'); return `${+a}\u00a0h${b === '00' ? '' : '\u00a0' + b}`; };

function etat(maintenant = new Date()) {
  const paris = new Date(maintenant.toLocaleString('en-US', { timeZone: 'Europe/Paris' }));
  const minute = paris.getHours() * 60 + paris.getMinutes();
  const fermes = table.dataset.fermes.split(' ');
  for (let i = 0; i < 8; i++) {
    const jour = new Date(paris);
    jour.setDate(paris.getDate() + i);
    if (fermes.includes(`${jour.getMonth() + 1}-${jour.getDate()}`)) continue;
    const plages = table.querySelector(`[data-j="${jour.getDay()}"]`).dataset.h.split(' ').filter(Boolean);
    for (const plage of plages) {
      const [debut, fin] = plage.split('-');
      if (i === 0 && minute >= enMinutes(fin)) continue;
      if (i === 0 && minute >= enMinutes(debut)) return { ouvert: true, texte: `Ouvert, jusqu’à ${enHeure(fin)}` };
      const quand = i === 0 ? 'aujourd’hui' : i === 1 ? 'demain' : JOURS[jour.getDay()];
      return { ouvert: false, texte: `Fermé, ouvre ${quand} à ${enHeure(debut)}` };
    }
  }
  return { ouvert: false, texte: 'Fermé cette semaine' };
}

function afficher() {
  const { ouvert, texte } = etat();
  for (const e of document.querySelectorAll('[data-etat]')) {
    e.textContent = texte;
    e.dataset.etat = ouvert ? 'ouvert' : 'ferme';
  }
  const jour = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Paris' })).getDay();
  table.querySelectorAll('tr').forEach((l) => l.classList.toggle('auj', +l.dataset.j === jour));
}
if (table) { afficher(); setInterval(afficher, 60000); }
