import { demarrerServeur } from '../_audit/serveur.mjs';
const s = await demarrerServeur(process.cwd(), { port: 4173 });
console.log('serveur', s.url || 4173);
