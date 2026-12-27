import type { SeoLocale } from '../../shared/utils/seo'
import type { ProjectId } from './projects'

// Every part is optional: the page only shows what is documented.
export interface CaseStudy {
  role?: string
  context?: string
  design?: readonly string[]
  decisions?: readonly { choice: string, reason: string }[]
  challenges?: readonly { problem: string, solution?: string }[]
  result?: string
  limits?: readonly string[]
}

// Imported by the project page only, to keep these texts out of the home bundle.
// Egide: sources are the README and docs/ of its public repository, version 0.1.
export const caseStudies: Partial<Record<ProjectId, Record<SeoLocale, CaseStudy>>> = {
  egide: {
    fr: {
      role: 'Je suis le créateur et le mainteneur d\'Egide, un projet open source sous licence MIT, publié sur npm (@egide-js) depuis décembre 2026.',
      context: 'J\'ai constaté que beaucoup de développeurs, surtout débutants, font écrire leur code par une IA. La sécurité d\'une API devient alors facile à oublier, pour eux comme pour l\'IA. Je voulais que chaque route soit protégée, ou laissée ouverte, par un choix conscient. Lire les données d\'un autre utilisateur en changeant un identifiant est le premier risque du classement OWASP API Security Top 10. Avec Egide, chaque route déclare qui peut l\'appeler et quelles données elle accepte. Si une route l\'oublie, l\'application ne démarre pas.',
      design: [
        'Trois packages : un cœur indépendant du framework, un adaptateur pour Express 5 et un plugin ESLint.',
        'Chaque route passe par guard, avec un schéma Zod pour ses entrées et une règle who pour l\'accès. Un champ non déclaré est refusé.',
        'Les limites de débit comptent par utilisateur, ou par adresse IP pour les appelants anonymes.',
        'Un mode observe note dans les logs ce que les limites auraient bloqué, sans rien bloquer. Les règles d\'accès, elles, s\'appliquent toujours.',
      ],
      decisions: [
        {
          choice: 'La règle who est obligatoire sur chaque route.',
          reason: 'Un oubli doit refuser la requête ou arrêter l\'application, jamais ouvrir l\'accès. Le code métier ne s\'exécute que si who renvoie exactement true.',
        },
        {
          choice: 'Un refus donne la même réponse 404 qu\'une route inconnue.',
          reason: 'La réponse ne dit pas si l\'enregistrement demandé existe.',
        },
        {
          choice: 'Au démarrage, Egide cherche les routes qui contournent guard. Une règle ESLint les cherche aussi.',
          reason: 'La vérification au démarrage empêche de lancer une application dont une route contourne guard. La règle ESLint montre le problème plus tôt, dans l\'éditeur.',
        },
        {
          choice: 'Si le stockage des compteurs tombe en panne, les requêtes continuent sans limite de débit.',
          reason: 'Tout refuser transformerait une panne du stockage en panne de l\'API. La validation et la règle who restent actives, et Egide attend 2 secondes avant de réessayer le stockage.',
        },
      ],
      challenges: [
        {
          problem: 'La vérification au démarrage lit des structures privées du routeur d\'Express, qui changent selon les versions. Par exemple, avant la version 2.3 du package router, le chemin de montage d\'un sous-routeur n\'est pas conservé.',
          solution: 'Un seul fichier lit ces structures et contrôle leur forme. S\'il manque un champ, il lève une erreur qui donne les versions d\'Express et du routeur. Des tests vérifient chaque hypothèse et tournent chaque nuit sur plusieurs versions.',
        },
        {
          problem: 'express.json() lit la fin d\'un corps de requête trop gros avant de signaler l\'erreur. Un envoi sans fin ne recevrait donc jamais de réponse.',
          solution: 'L\'adaptateur compte lui-même les octets et répond dès que la limite est dépassée.',
        },
      ],
      result: 'La version 0.1 est publiée, avec l\'adaptateur Express. Dans un benchmark local (petits corps JSON, stockage en mémoire, une requête à la fois), le 95e centile des temps de réponse augmente d\'environ 0,05 ms par rapport à Express seul. Le temps des fonctions identify et who de l\'application s\'y ajoute.',
      limits: [
        'Les compteurs sont gardés dans la mémoire d\'un seul processus. Avec quatre processus, une limite de 5 laisse passer jusqu\'à 20 requêtes. Un stockage Redis est prévu pour la version 0.3.',
        'Un refus et une route inconnue donnent la même 404, mais pas forcément à la même vitesse. En mesurant les temps de réponse, on peut parfois les distinguer.',
        'La réaction aux comportements suspects (ralentir l\'appelant, fausses routes pièges, alertes) est prévue pour la version 0.4. Elle n\'existe pas encore.',
        'Egide n\'authentifie pas les utilisateurs et ne protège pas contre les attaques DDoS.',
        'Avant la version 1.0, une version mineure peut modifier l\'API.',
      ],
    },
    en: {
      role: 'I am the creator and maintainer of Egide, an open source project under the MIT licence, published on npm (@egide-js) since December 2026.',
      context: 'I noticed that many developers, especially beginners, have an AI write their code. API security then becomes easy to forget, for them and for the AI. I wanted every route to be protected, or left open, by a conscious choice. Reading another user\'s data by changing an id is the first risk on the OWASP API Security Top 10. With Egide, every route declares who may call it and what input it accepts. If a route forgets, the application does not start.',
      design: [
        'Three packages: a core that does not depend on a framework, an adapter for Express 5 and an ESLint plugin.',
        'Every route goes through guard, with a Zod schema for its input and a who rule for access. An undeclared field is rejected.',
        'Rate limits count per user, or per IP address for anonymous callers.',
        'An observe mode logs what the limits would have blocked, without blocking anything. Access rules always apply.',
      ],
      decisions: [
        {
          choice: 'The who rule is mandatory on every route.',
          reason: 'Forgetting something must refuse the request or stop the application, never open access. Business code runs only when who returns exactly true.',
        },
        {
          choice: 'A refusal gets the same 404 response as an unknown route.',
          reason: 'The response does not say whether the requested record exists.',
        },
        {
          choice: 'At startup, Egide looks for routes that bypass guard. An ESLint rule looks for them too.',
          reason: 'The startup check keeps an application from running when a route bypasses guard. The ESLint rule shows the problem earlier, in the editor.',
        },
        {
          choice: 'If the store that holds the counters fails, requests go on without rate limits.',
          reason: 'Refusing everything would turn a store failure into an API failure. Validation and the who rule still apply, and Egide waits 2 seconds before trying the store again.',
        },
      ],
      challenges: [
        {
          problem: 'The startup check reads private structures of the Express router, which change between versions. For example, before version 2.3 of the router package, the mount path of a nested router is not kept.',
          solution: 'A single file reads these structures and checks their shape. When a field is missing, it throws an error that gives the Express and router versions. Tests check every assumption and run nightly against several versions.',
        },
        {
          problem: 'express.json() reads the rest of an oversized request body before it reports the error. An endless upload would therefore never get an answer.',
          solution: 'The adapter counts the bytes itself and answers as soon as the limit is passed.',
        },
      ],
      result: 'Version 0.1 is released, with the Express adapter. In a local benchmark (small JSON bodies, in-memory store, one request at a time), the 95th percentile of response times grows by about 0.05 ms compared with plain Express. The time spent in the application\'s own identify and who functions comes on top.',
      limits: [
        'Counters live in the memory of a single process. With four processes, a limit of 5 lets up to 20 requests through. A Redis store is planned for version 0.3.',
        'A refusal and an unknown route give the same 404, but not always at the same speed. Someone who measures response times may tell them apart.',
        'Reacting to suspicious behaviour (slowing the caller down, decoy routes, alerts) is planned for version 0.4. It does not exist yet.',
        'Egide does not authenticate users and does not protect against DDoS attacks.',
        'Before version 1.0, a minor version may change the API.',
      ],
    },
  },
  hurryline: {
    fr: {
      role: 'J\'étais le développeur backend d\'une équipe de trois, en mission freelance de mars à juin 2026. J\'ai travaillé sur l\'architecture, la modélisation des données, les APIs, la logique de réservation et le paiement.',
      context: 'Hurryline, d\'abord appelé Slowtime, permet de réserver un lavage auto à Montréal et de payer en ligne. Le but est de réduire l\'attente des clients dans les stations.',
      design: [
        'Le backend est écrit avec Next.js.',
        'Un créneau accepte plusieurs réservations si la station a plusieurs postes disponibles à ce moment-là.',
        'Le paiement passe par Stripe, avec une logique d\'escrow : les fonds sont libérés après le service.',
        'Pour aller à la station, le client est redirigé vers Maps.',
        'Des pénalités sont calculées en cas de retard.',
      ],
      challenges: [
        {
          problem: 'Synchroniser les agendas des stations sans dépasser leur capacité.',
          solution: 'Chaque station a ses horaires et son nombre de postes. Un créneau se ferme quand tous les postes sont pris, et la disponibilité est revérifiée au moment d\'enregistrer la réservation.',
        },
        {
          problem: 'Gérer la file d\'attente tout en réduisant le temps passé en station.',
          solution: 'L\'attente est estimée selon les voitures déjà devant, la durée du lavage et le nombre de postes. Trouver la bonne logique pour combiner la file et les réservations a été le plus difficile.',
        },
      ],
      result: 'La phase d\'essai a montré un temps d\'attente réduit. Nous en avons tiré une estimation : une dizaine de clients de plus par jour et par station.',
    },
    en: {
      role: 'I was the backend developer in a team of three, as a freelancer from March to June 2026. I worked on the architecture, data modelling, APIs, booking logic and payment.',
      context: 'Hurryline, first called Slowtime, lets people book a car wash in Montréal and pay online. The goal is to shorten the time customers wait at the stations.',
      design: [
        'The backend is written with Next.js.',
        'A slot accepts several bookings when the station has several bays available at that time.',
        'Payment goes through Stripe, with escrow logic: funds are released after the service.',
        'To get to the station, the customer is redirected to Maps.',
        'Late penalties are calculated.',
      ],
      challenges: [
        {
          problem: 'Synchronising the stations\' calendars without exceeding their capacity.',
          solution: 'Each station has its own opening hours and number of bays. A slot closes when every bay is taken, and availability is checked again when the booking is saved.',
        },
        {
          problem: 'Managing the queue while shortening the time spent at the station.',
          solution: 'The wait is estimated from the cars already ahead, the length of the wash and the number of bays. Finding the right logic to combine the queue and the bookings was the hardest part.',
        },
      ],
      result: 'The trial phase showed shorter waiting times. From it we estimated around ten more customers per day per station.',
    },
  },
  ok2gether: {
    fr: {
      role: 'J\'étais le développeur frontend d\'une équipe de deux, en mission freelance d\'octobre 2025 à mars 2026. J\'ai construit les interfaces et intégré les APIs.',
      context: 'Ok2gether aide des parents séparés à s\'organiser : accords parentaux, calendrier de garde, partage des frais et mise en relation avec des médiateurs.',
      design: [
        'Les interfaces sont construites avec React.',
        'La sécurité était essentielle : l\'accès dépend du rôle de chaque utilisateur et de ses permissions.',
      ],
      challenges: [
        {
          problem: 'La vision de l\'application changeait constamment.',
          solution: 'Nous écoutions les retours du client en continu et améliorions l\'application au fur et à mesure.',
        },
        {
          problem: 'Il n\'y avait pas de designer dans l\'équipe.',
          solution: 'Les interfaces ont évolué au fil de ces mêmes retours.',
        },
      ],
      result: 'La plateforme est en production. Ses premiers utilisateurs l\'ont adoptée dès les premières semaines.',
    },
    en: {
      role: 'I was the frontend developer in a team of two, as a freelancer from October 2025 to March 2026. I built the user interfaces and integrated the APIs.',
      context: 'Ok2gether helps separated parents get organised: parenting agreements, custody calendar, shared expenses and contact with mediators.',
      design: [
        'The user interfaces are built with React.',
        'Security was essential: access depends on each user\'s role and permissions.',
      ],
      challenges: [
        {
          problem: 'The vision for the application kept changing.',
          solution: 'We listened to client feedback continuously and improved the application as we went.',
        },
        {
          problem: 'There was no designer on the team.',
          solution: 'The interfaces evolved with that same feedback.',
        },
      ],
      result: 'The platform is in production. Its first users adopted it within the first few weeks.',
    },
  },
}
